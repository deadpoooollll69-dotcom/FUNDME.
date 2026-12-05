import { anonClient } from "./server";
import { istToday, isUuid } from "./format";
import { rankBoosts } from "./rank";

function withTotals(s) {
  const p = s.pledges || [];
  return { ...s, raised: p.reduce((a, x) => a + Number(x.amount), 0), backers: p.length };
}

export async function getStartups() {
  try {
    const { data, error } = await anonClient()
      .from("startups")
      .select("*, pledges(amount)")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []).map(withTotals);
  } catch (e) {
    return [];
  }
}

export async function getStartup(id) {
  if (!isUuid(id)) return null;
  try {
    const { data, error } = await anonClient()
      .from("startups")
      .select("*, pledges(amount, investor_name, created_at)")
      .eq("id", id)
      .maybeSingle();
    if (error || !data) return null;
    const s = withTotals(data);
    s.pledges = [...(data.pledges || [])].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    return s;
  } catch (e) {
    return null;
  }
}

export async function getTop() {
  try {
    const sb = anonClient();
    const { data: rows, error } = await sb
      .from("boosts")
      .select("startup_id, amount, created_at")
      .eq("day", istToday())
      .in("status", ["paid", "demo"]);
    if (error) throw error;
    const ranked = rankBoosts(rows);
    if (!ranked.length) return [];
    const { data: list } = await sb
      .from("startups")
      .select("*, pledges(amount)")
      .in("id", ranked.map((r) => r.startup_id));
    const byId = {};
    (list || []).forEach((s) => (byId[s.id] = withTotals(s)));
    return ranked.filter((r) => byId[r.startup_id]).map((r) => ({ ...byId[r.startup_id], boost: r.total }));
  } catch (e) {
    return [];
  }
}
