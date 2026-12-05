// Ranking rule: to take the place of someone above you, your total for today must be at least
// ₹100 more than theirs. Anything less and they stay ahead.
// Boosts are replayed in the order they were made, so the person who got there first keeps the spot.
export const OVERTAKE_GAP = 100;

function build(rows) {
  const tot = {};
  const first = {};
  const sorted = (rows || [])
    .map((r) => ({ id: r.startup_id, amt: Number(r.amount) || 0, t: new Date(r.created_at).getTime() || 0 }))
    .sort((a, b) => a.t - b.t);
  const order = [];
  sorted.forEach((r) => {
    if (!(r.id in tot)) {
      tot[r.id] = 0;
      first[r.id] = r.t;
      order.push(r.id);
    }
    tot[r.id] += r.amt;
    let i = order.indexOf(r.id);
    while (i > 0 && tot[r.id] >= tot[order[i - 1]] + OVERTAKE_GAP) {
      order[i] = order[i - 1];
      order[i - 1] = r.id;
      i--;
    }
  });
  return { tot, order };
}

export function rankBoosts(rows) {
  const { tot, order } = build(rows);
  return order.slice(0, 50).map((id) => ({ startup_id: id, total: tot[id] }));
}

// Checks a new boost before it is paid for. If it would land just above someone
// (less than ₹100 over their total) it would cost money and not move the startup up.
export function checkBoost(rows, startupId, amount) {
  const { tot, order } = build(rows);
  const mine = tot[startupId] || 0;
  const t = mine + amount;
  const my = order.indexOf(startupId);
  const above = my < 0 ? order : order.slice(0, my);
  for (let k = above.length - 1; k >= 0; k--) {
    const r = tot[above[k]];
    if (t > r && t < r + OVERTAKE_GAP) {
      const need = r + OVERTAKE_GAP - mine;
      return { ok: false, need, stay: r - mine > 0 ? r - mine : 0,
        error: `To pass the startup above you, your total has to be at least ₹${OVERTAKE_GAP} more than theirs. Boost at least ₹${need.toLocaleString("en-IN")}${r - mine >= 100 ? ` (or ₹${(r - mine).toLocaleString("en-IN")} or less to stay just below)` : ""}.` };
    }
  }
  return { ok: true };
}

export function neededFor(rows, startupId, place) {
  const { tot, order } = build(rows);
  const mine = tot[startupId] || 0;
  const target = order[place];
  if (!target || target === startupId) return 0;
  return Math.max(100, tot[target] + OVERTAKE_GAP - mine);
}
