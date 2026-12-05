"use client";
import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { inr, istToday, isUuid, MIN_BOOST, MAX_BOOST } from "@/lib/format";
import { rankBoosts, checkBoost, OVERTAKE_GAP } from "@/lib/rank";
import BackLink from "./BackLink";
import NeedLogin from "./NeedLogin";

const CHIPS = [100, 200, 500, 1000];

function loadRazorpay() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = resolve;
    s.onerror = () => reject(new Error("load"));
    document.body.appendChild(s);
  });
}

export default function BoostClient({ id }) {
  const { user, loading } = useUser();
  const [startup, setStartup] = useState(undefined); // undefined = loading, null = missing
  const [ranked, setRanked] = useState([]);
  const [rows, setRows] = useState([]);
  const [names, setNames] = useState({});
  const [amount, setAmount] = useState(MIN_BOOST);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [upi, setUpi] = useState(null); // { boostId, upiId, amount, note, link, qr }
  const [ref, setRef] = useState("");

  const refresh = useCallback(async () => {
    const sb = supabase();
    const { data: b } = await sb.from("boosts").select("startup_id, amount, created_at").eq("day", istToday()).in("status", ["paid", "demo"]);
    setRows(b || []);
    const r = rankBoosts(b || []);
    setRanked(r);
    if (r.length) {
      const { data: n } = await sb.from("startups").select("id, name").in("id", r.slice(0, 5).map((x) => x.startup_id));
      setNames(Object.fromEntries((n || []).map((x) => [x.id, x.name])));
    }
  }, []);

  useEffect(() => {
    if (!isUuid(id)) return setStartup(null);
    supabase().from("startups").select("id, name, owner_id").eq("id", id).maybeSingle().then(({ data }) => setStartup(data || null));
    refresh();
  }, [id, refresh]);

  if (loading || startup === undefined) return <p className="hint">Loading…</p>;
  if (!user) return <><BackLink fallback="/mine" /><NeedLogin next={"/boost/" + id} what="boost your startup" /></>;
  if (!startup)
    return <><BackLink fallback="/mine" /><div className="empty"><h3>We could not find that startup</h3><Link className="btn inv" href="/mine">My listings</Link></div></>;
  if (startup.owner_id !== user.id)
    return <><BackLink fallback="/top" /><div className="empty"><h3>Only the owner can boost this startup</h3><Link className="btn inv" href="/top">See the Top 50</Link></div></>;

  const i = ranked.findIndex((r) => r.startup_id === id);
  const mine = i >= 0 ? ranked[i].total : 0;
  const lead = ranked.length ? ranked[0].total : 0;
  const toLead = Math.max(MIN_BOOST, lead + OVERTAKE_GAP - mine);
  const above = i > 0 ? ranked[i - 1].total : null;
  const toPass = above === null ? 0 : Math.max(MIN_BOOST, above + OVERTAKE_GAP - mine);

  async function pay() {
    const amt = Number(amount);
    if (!(amt >= MIN_BOOST) || amt !== Math.floor(amt) || amt > MAX_BOOST) {
      setErr(`Enter a whole amount from ${inr(MIN_BOOST)} to ${inr(MAX_BOOST)}.`);
      return;
    }
    const gate = checkBoost(rows, id, amt);
    if (!gate.ok) {
      setErr(gate.error);
      return;
    }
    setErr("");
    setBusy(true);
    try {
      const { data } = await supabase().auth.getSession();
      const token = data.session?.access_token;
      const headers = { "Content-Type": "application/json", Authorization: "Bearer " + token };
      const r = await fetch("/api/boost/order", { method: "POST", headers, body: JSON.stringify({ startupId: id, amount: amt }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "order");
      if (j.mode === "upi") {
        const link = "upi://pay?pa=" + encodeURIComponent(j.upiId) + "&pn=FundMe&am=" + j.amount + "&cu=INR&tn=" + encodeURIComponent(j.note);
        let qr = "";
        try { qr = await QRCode.toDataURL(link, { margin: 1, width: 240 }); } catch (_) {}
        setUpi({ ...j, link, qr });
        setRef("");
        setBusy(false);
        return;
      }
      if (j.mode === "demo") {
        setDone({ amount: amt, demo: true });
        refresh();
        return;
      }
      await loadRazorpay();
      const rz = new window.Razorpay({
        key: j.keyId,
        amount: j.amount,
        currency: "INR",
        name: "FundMe",
        description: "Boost " + startup.name,
        order_id: j.orderId,
        prefill: { email: user.email },
        theme: { color: "#BF3F0A" },
        handler: async (resp) => {
          const v = await fetch("/api/boost/verify", {
            method: "POST",
            headers,
            body: JSON.stringify({ orderId: resp.razorpay_order_id, paymentId: resp.razorpay_payment_id, signature: resp.razorpay_signature }),
          });
          if (v.ok) {
            setDone({ amount: amt, demo: false });
            refresh();
          } else setErr("Your payment went through but we could not confirm it yet. It will show up shortly. If it does not, contact us with your payment ID " + resp.razorpay_payment_id + ".");
          setBusy(false);
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rz.open();
      return;
    } catch (e) {
      setErr(e.message === "load" ? "Could not open the payment window. Check your connection and try again." : e.message && e.message !== "order" ? e.message : "Could not start the boost. Try again.");
    }
    setBusy(false);
  }

  async function sendRef() {
    const cleaned = ref.trim();
    if (cleaned.length < 10) {
      setErr("Enter the UPI reference number (UTR) from your payment app. It is usually 12 digits.");
      return;
    }
    setErr("");
    setBusy(true);
    try {
      const { data } = await supabase().auth.getSession();
      const r = await fetch("/api/boost/upi", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + data.session?.access_token },
        body: JSON.stringify({ boostId: upi.boostId, ref: cleaned }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Could not save. Try again.");
      setDone({ amount: upi.amount, pending: true });
      setUpi(null);
    } catch (e) {
      setErr(e.message);
    }
    setBusy(false);
  }

  return (
    <>
      <BackLink fallback="/mine" />
      <div className="page-h">
        <div>
          <h1>Boost {startup.name}</h1>
          <p>The more you pay today, the higher you appear in the Top 50. To pass someone, you must be at least {inr(OVERTAKE_GAP)} above their total.</p>
        </div>
      </div>
      <div className="detail">
        <div className="panel">
          <div className="terms">
            <div><span>Your boost today</span><b>{inr(mine)}</b></div>
            <div><span>Your rank</span><b>{i >= 0 ? "#" + (i + 1) : "Not listed"}</b></div>
            <div><span>Number one has</span><b>{lead ? inr(lead) : "No one yet"}</b></div>
            {i > 0 && <div><span>To pass #{i} you need at least</span><b>{inr(toPass)} more</b></div>}
          </div>
          {i === 0 ? (
            <div className="success">You are number one today. Someone has to boost at least ₹100 more than your total to pass you.</div>
          ) : (
            <button type="button" className="btn fnd small" style={{ justifySelf: "start" }} onClick={() => setAmount(toLead)}>
              Set the amount to take #1 ({inr(toLead)})
            </button>
          )}
          {ranked.length > 0 && (
            <>
              <h2 style={{ fontSize: 18 }}>Top 5 right now</h2>
              <ul className="backers">
                {ranked.slice(0, 5).map((x, k) => (
                  <li key={x.startup_id}>
                    <span>#{k + 1} {names[x.startup_id] || ""}{x.startup_id === id ? " (you)" : ""}</span>
                    <b>{inr(x.total)}</b>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div className="panel sticky">
          {upi ? (
            <>
              <h2>Pay {inr(upi.amount)} by UPI</h2>
              <p className="hint">Step 1: pay using any UPI app. Step 2: type the reference number (UTR) it shows you.</p>
              {upi.qr && <img src={upi.qr} width={240} height={240} alt={"UPI QR code to pay " + inr(upi.amount)} style={{ justifySelf: "center", borderRadius: 12, background: "#fff" }} />}
              <a className="btn fnd" href={upi.link}>Open my UPI app</a>
              <p className="hint">Or pay to <b>{upi.upiId}</b>, amount <b>{inr(upi.amount)}</b>. Add this note: {upi.note}</p>
              <div className="field">
                <label htmlFor="utr">UPI reference number (UTR)</label>
                <input id="utr" className="inp" inputMode="text" autoComplete="off" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="12-digit number from your app" />
              </div>
              <div className="err" role="alert">{err}</div>
              <button className="btn fnd" type="button" disabled={busy} onClick={sendRef}>{busy ? "Please wait…" : "I have paid"}</button>
              <button className="btn inv small" type="button" onClick={() => { setUpi(null); setErr(""); }}>Cancel</button>
            </>
          ) : done ? (
            <>
              {done.pending ? (
                <div className="success" role="status">Thank you. We got your {inr(done.amount)} payment details. Your boost goes live once we confirm the payment, usually within a few hours.</div>
              ) : (
                <div className="success" role="status">Boost added: {inr(done.amount)}.</div>
              )}
              {done.demo && <p className="hint">Demo mode: nothing was charged.</p>}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Link className="btn inv" href="/top">See the Top 50</Link>
                <button className="btn fnd" type="button" onClick={() => { setDone(null); setBusy(false); }}>Boost more</button>
              </div>
            </>
          ) : (
            <>
              <h2>Add a boost</h2>
              <div className="lbl">Choose an amount</div>
              <div className="amts">
                {CHIPS.map((a) => (
                  <button key={a} type="button" className="chip" aria-pressed={Number(amount) === a} onClick={() => setAmount(a)}>{inr(a)}</button>
                ))}
              </div>
              <div className="field">
                <label htmlFor="bamt">Or type your own amount (₹)</label>
                <input id="bamt" className="inp" inputMode="numeric" value={amount} onChange={(e) => setAmount(Number(String(e.target.value).replace(/[^0-9]/g, "")) || 0)} />
                <span className="hint">Minimum {inr(MIN_BOOST)}. Boosts add up through the day and start again tomorrow.</span>
              </div>
              <div className="err" role="alert">{err}</div>
              <button className="btn fnd" type="button" disabled={busy} onClick={pay}>
                {busy ? "Please wait…" : `Boost for ${Number(amount) > 0 ? inr(amount) : ""}`}
              </button>
              <p className="hint">A boost is a paid advertising fee for today&apos;s Top 50 ranking.</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
