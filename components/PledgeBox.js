"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { inr, num } from "@/lib/format";

const CHIPS = [10000, 25000, 50000, 100000];

export default function PledgeBox({ startup }) {
  const router = useRouter();
  const { user, loading } = useUser();
  const chips = CHIPS.filter((a) => a >= startup.min_ticket).slice(0, 4);
  if (!chips.length) chips.push(startup.min_ticket);
  const [amount, setAmount] = useState(chips[0]);
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  if (loading) return <div className="panel sticky" id="pledge"><p className="hint">Loading…</p></div>;

  if (!user)
    return (
      <div className="panel sticky" id="pledge">
        <h2>Back this startup</h2>
        <p className="hint">Log in to pledge. It takes a few seconds and needs no password.</p>
        <Link className="btn inv" href={"/login?next=" + encodeURIComponent("/startup/" + startup.id)}>
          Log in to pledge
        </Link>
      </div>
    );

  if (user.id === startup.owner_id)
    return (
      <div className="panel sticky" id="pledge">
        <h2>This is your listing</h2>
        <p className="hint">Founders cannot pledge to their own startup. Pledges from others appear on the left.</p>
        <Link className="btn fnd" href={"/boost/" + startup.id}>
          Boost to the top
        </Link>
      </div>
    );

  if (done)
    return (
      <div className="panel sticky" id="pledge">
        <div className="success" role="status">
          Pledge saved: {inr(done.amount)} from {done.name}. It now shows on {startup.name}&apos;s page.
        </div>
        <p className="hint">No money has moved. Contact the founder to agree the terms before you transfer anything.</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="btn inv" type="button" onClick={() => setDone(null)}>
            Pledge again
          </button>
          <Link className="btn ghost" href="/browse">
            Browse more startups
          </Link>
        </div>
      </div>
    );

  async function pledge() {
    const amt = Number(amount);
    const nm = name.trim();
    if (!(amt >= startup.min_ticket) || amt !== Math.floor(amt)) {
      setErr(`The minimum pledge for this startup is ${inr(startup.min_ticket)}.`);
      return;
    }
    if (!nm) {
      setErr("Add your name so the founder knows who you are.");
      return;
    }
    setErr("");
    setBusy(true);
    const { error } = await supabase()
      .from("pledges")
      .insert({ startup_id: startup.id, investor_id: user.id, investor_name: nm, amount: amt });
    setBusy(false);
    if (error) {
      setErr("Could not save your pledge. Check your connection and try again.");
      return;
    }
    setDone({ amount: amt, name: nm });
    router.refresh();
  }

  return (
    <div className="panel sticky" id="pledge">
      <h2>Back this startup</h2>
      <div className="lbl">Choose an amount</div>
      <div className="amts">
        {chips.map((a) => (
          <button key={a} type="button" className="chip" aria-pressed={Number(amount) === a} onClick={() => setAmount(a)}>
            {inr(a)}
          </button>
        ))}
      </div>
      <div className="field">
        <label htmlFor="amt">Or type your own amount (₹)</label>
        <input id="amt" className="inp" inputMode="numeric" value={amount} onChange={(e) => setAmount(num(e.target.value) || 0)} />
        <span className="hint">Minimum {inr(startup.min_ticket)}</span>
      </div>
      <div className="field">
        <label htmlFor="pname">Your name</label>
        <input id="pname" className="inp" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
        <span className="hint">Your name and amount are shown on this page.</span>
      </div>
      <div className="err" role="alert">
        {err}
      </div>
      <button className="btn inv" type="button" disabled={busy} onClick={pledge}>
        {busy ? "Saving…" : `Pledge ${Number(amount) > 0 ? inr(amount) : ""}`}
      </button>
      <p className="hint">A pledge is a statement of interest. No money moves here. Agree terms with the founder directly.</p>
    </div>
  );
}
