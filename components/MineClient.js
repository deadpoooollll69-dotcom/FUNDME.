"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { inr, pct, istToday } from "@/lib/format";
import { rankBoosts } from "@/lib/rank";
import BackLink from "./BackLink";
import NeedLogin from "./NeedLogin";

export default function MineClient() {
  const { user, loading } = useUser();
  const [rows, setRows] = useState(null);
  const [ranks, setRanks] = useState([]);
  const [armed, setArmed] = useState("");
  const [err, setErr] = useState("");

  async function load(uid) {
    const sb = supabase();
    const [a, b] = await Promise.all([
      sb.from("startups").select("*, pledges(amount)").eq("owner_id", uid).order("created_at", { ascending: false }),
      sb.from("boosts").select("startup_id, amount, created_at").eq("day", istToday()).in("status", ["paid", "demo"]),
    ]);
    if (a.error) return setErr("Could not load your listings. Refresh the page to try again.");
    setRows(a.data || []);
    setRanks(rankBoosts(b.data || []));
  }
  useEffect(() => {
    if (user) load(user.id);
  }, [user]);

  async function remove(id) {
    if (armed !== id) return setArmed(id);
    const { error } = await supabase().from("startups").delete().eq("id", id);
    if (error) return setErr("Could not remove it. Try again.");
    setArmed("");
    load(user.id);
  }

  if (loading) return <p className="hint">Loading…</p>;
  if (!user) return <><BackLink fallback="/" /><NeedLogin next="/mine" what="see your listings" /></>;

  const boostLine = (id) => {
    const i = ranks.findIndex((r) => r.startup_id === id);
    return i < 0 ? "Not boosted today" : `Today: rank #${i + 1} with ${inr(ranks[i].total)} boosted`;
  };

  return (
    <>
      <BackLink fallback="/" />
      <div className="page-h">
        <div>
          <h1>My listings</h1>
          <p>Pledges update here as they come in.</p>
        </div>
        <Link className="btn fnd small" href="/list">
          List another
        </Link>
      </div>
      <div className="err" role="alert">{err}</div>
      {rows === null ? (
        <div className="empty"><p>Loading…</p></div>
      ) : !rows.length ? (
        <div className="empty">
          <h3>You have not listed a startup yet</h3>
          <p>When you do, you will see its pledges and backers here.</p>
          <Link className="btn fnd" href="/list">List a startup</Link>
        </div>
      ) : (
        <div className="grid">
          {rows.map((s) => {
            const raised = (s.pledges || []).reduce((a, x) => a + Number(x.amount), 0);
            const n = (s.pledges || []).length;
            return (
              <article className="card mine-card" key={s.id}>
                <div className="mine-top">
                  <h3>{s.name}</h3>
                  <span className="pill cat">{s.category}</span>
                </div>
                <p className="tag-line">{s.tagline}</p>
                <div className="bar"><i style={{ width: pct(raised, s.goal) + "%" }} /></div>
                <div className="nums">
                  <span><b>{inr(raised)}</b> of {inr(s.goal)}</span>
                  <span>{n} backer{n === 1 ? "" : "s"}</span>
                </div>
                <p className="hint">{boostLine(s.id)}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Link className="btn fnd small" href={"/boost/" + s.id}>Boost to top</Link>
                  <Link className="btn inv small" href={"/startup/" + s.id}>Open page</Link>
                  <button type="button" className="btn ghost small" onClick={() => remove(s.id)}>
                    {armed === s.id ? "Click again to remove" : "Remove"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
