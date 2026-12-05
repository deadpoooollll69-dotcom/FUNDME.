"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { inr } from "@/lib/format";
import NeedLogin from "./NeedLogin";

// Only the emails in ADMIN_EMAILS can load this. Everyone else sees "Not allowed".
export default function AdminClient() {
  const { user, loading } = useUser();
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");

  const call = useCallback(async (method, body) => {
    const { data } = await supabase().auth.getSession();
    const r = await fetch("/api/admin/boosts", {
      method,
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + data.session?.access_token },
      body: body ? JSON.stringify(body) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "Failed");
    return j;
  }, []);

  const load = useCallback(() => {
    setErr("");
    call("GET").then((j) => setRows(j.boosts), (e) => { setRows([]); setErr(e.message); });
  }, [call]);

  useEffect(() => { if (user) load(); }, [user, load]);

  if (loading) return <p className="hint">Loading…</p>;
  if (!user) return <NeedLogin next="/admin" what="open the admin page" />;

  async function act(id, action) {
    setBusy(id);
    try { await call("POST", { id, action }); load(); } catch (e) { setErr(e.message); }
    setBusy("");
  }

  return (
    <>
      <div className="page-h"><div><h1>UPI boosts to check</h1>
        <p>Open your UPI app or bank statement. Approve a boost only if you received that exact amount with that reference number.</p></div></div>
      {err && <div className="err" role="alert">{err}</div>}
      {rows && !rows.length && !err && <div className="empty"><h3>Nothing waiting</h3></div>}
      <ul className="backers">
        {(rows || []).map((r) => (
          <li key={r.id} style={{ display: "grid", gap: 8 }}>
            <span><b>{r.startup}</b> · {r.email}</span>
            <span>Amount: <b>{inr(r.amount)}</b> · UTR: <b>{r.upi_ref}</b> · {new Date(r.created_at).toLocaleString("en-IN")}</span>
            <span style={{ display: "flex", gap: 8 }}>
              <button className="btn inv small" disabled={busy === r.id} onClick={() => act(r.id, "approve")}>Approve</button>
              <button className="btn small" disabled={busy === r.id} onClick={() => act(r.id, "reject")}>Reject</button>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
