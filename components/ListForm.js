"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { CATEGORIES, STAGES, inr, num } from "@/lib/format";
import BackLink from "./BackLink";
import NeedLogin from "./NeedLogin";

const EMPTY = {
  name: "", tagline: "", category: CATEGORIES[0], city: "", stage: STAGES[0],
  about: "", founder: "", contact: "", goal: "", minTicket: "", equity: "",
};
const LABELS = ["About", "Pitch", "Funding", "Review"];

function validate(step, d) {
  if (step === 1) {
    if (!d.name.trim()) return "Add your startup's name.";
    if (!d.tagline.trim()) return "Add a one-line description.";
    if (!d.city.trim()) return "Add your city.";
  }
  if (step === 2) {
    if (!d.founder.trim()) return "Add your name.";
    if (d.about.trim().length < 60) return `Write a little more in your pitch. At least 60 characters, you have ${d.about.trim().length}.`;
  }
  if (step === 3) {
    const g = num(d.goal), m = num(d.minTicket), e = num(d.equity);
    if (!(g >= 50000)) return "The amount to raise must be at least ₹50,000.";
    if (!(m >= 1000)) return "The smallest pledge must be at least ₹1,000.";
    if (m > g) return "The smallest pledge cannot be more than the amount you are raising.";
    if (!(e >= 0.1 && e <= 49)) return "Equity offered must be between 0.1% and 49%.";
  }
  return "";
}

export default function ListForm() {
  const router = useRouter();
  const { user, loading } = useUser();
  const [step, setStep] = useState(1);
  const [d, setD] = useState(EMPTY);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value });

  if (loading) return <p className="hint">Loading…</p>;
  if (!user) return <><BackLink fallback="/" /><NeedLogin next="/list" what="list your startup" /></>;

  async function submit(e) {
    e.preventDefault();
    const m = validate(step, d);
    if (m) return setErr(m);
    setErr("");
    if (step < 4) {
      setStep(step + 1);
      window.scrollTo(0, 0);
      return;
    }
    setBusy(true);
    const { error } = await supabase().from("startups").insert({
      owner_id: user.id,
      name: d.name.trim(), tagline: d.tagline.trim(), category: d.category, city: d.city.trim(),
      stage: d.stage, about: d.about.trim(), founder: d.founder.trim(), contact: d.contact.trim(),
      goal: num(d.goal), min_ticket: num(d.minTicket), equity: num(d.equity),
    });
    setBusy(false);
    if (error) return setErr("Could not publish. Check your connection and try again.");
    router.push("/mine");
  }

  return (
    <>
      <BackLink fallback="/" />
      <div className="page-h">
        <div>
          <h1>List your startup</h1>
          <p>Three short parts, then a quick review.</p>
        </div>
      </div>
      <div className="steps" aria-label="Progress">
        {LABELS.map((l, i) => (
          <span key={l} className={"step" + (i + 1 === step ? " on" : i + 1 < step ? " done" : "")}>
            {i + 1}. {l}
          </span>
        ))}
      </div>
      <div className="panel">
        <form className="form" onSubmit={submit} noValidate>
          {step === 1 && (
            <>
              <div className="field"><label htmlFor="f-name">Startup name</label><input id="f-name" className="inp" maxLength={60} value={d.name} onChange={set("name")} /></div>
              <div className="field"><label htmlFor="f-tag">One line about it</label><input id="f-tag" className="inp" maxLength={100} placeholder="What you make and who it is for" value={d.tagline} onChange={set("tagline")} /><span className="hint">Up to 100 characters.</span></div>
              <div className="row2">
                <div className="field"><label htmlFor="f-cat">Field</label><select id="f-cat" className="inp" value={d.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
                <div className="field"><label htmlFor="f-city">City</label><input id="f-city" className="inp" maxLength={40} value={d.city} onChange={set("city")} /></div>
              </div>
              <div className="field"><label htmlFor="f-stage">Where are you today?</label><select id="f-stage" className="inp" value={d.stage} onChange={set("stage")}>{STAGES.map((c) => <option key={c}>{c}</option>)}</select></div>
            </>
          )}
          {step === 2 && (
            <>
              <div className="field"><label htmlFor="f-about">Your pitch</label><textarea id="f-about" className="inp" maxLength={1500} placeholder="What problem do you solve? Who pays you? What have you done so far? What will you do with the money?" value={d.about} onChange={set("about")} /><span className="hint">At least 60 characters. Plain words work best.</span></div>
              <div className="row2">
                <div className="field"><label htmlFor="f-founder">Your name</label><input id="f-founder" className="inp" autoComplete="name" maxLength={60} value={d.founder} onChange={set("founder")} /></div>
                <div className="field"><label htmlFor="f-contact">Contact (optional)</label><input id="f-contact" className="inp" maxLength={80} placeholder="Email or phone" value={d.contact} onChange={set("contact")} /><span className="hint">Shown publicly on your listing.</span></div>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <div className="row2">
                <div className="field"><label htmlFor="f-goal">How much do you want to raise? (₹)</label><input id="f-goal" className="inp" inputMode="numeric" value={d.goal} onChange={set("goal")} /><span className="hint">{num(d.goal) > 0 ? "= " + inr(num(d.goal)) : "Minimum ₹50,000"}</span></div>
                <div className="field"><label htmlFor="f-min">Smallest amount an investor can pledge (₹)</label><input id="f-min" className="inp" inputMode="numeric" value={d.minTicket} onChange={set("minTicket")} /><span className="hint">{num(d.minTicket) > 0 ? "= " + inr(num(d.minTicket)) : "Minimum ₹1,000"}</span></div>
              </div>
              <div className="field"><label htmlFor="f-eq">Equity you are offering for the full amount (%)</label><input id="f-eq" className="inp" inputMode="decimal" value={d.equity} onChange={set("equity")} /><span className="hint">Between 0.1 and 49. A common range for early rounds is 5 to 20.</span></div>
            </>
          )}
          {step === 4 && (
            <>
              <div className="review panel">
                <h2>Check your listing</h2>
                <dl>
                  <dt>Name</dt><dd>{d.name}</dd>
                  <dt>One line</dt><dd>{d.tagline}</dd>
                  <dt>Field</dt><dd>{d.category} · {d.city} · {d.stage}</dd>
                  <dt>Pitch</dt><dd style={{ whiteSpace: "pre-wrap" }}>{d.about}</dd>
                  <dt>Founder</dt><dd>{d.founder}{d.contact ? ` · ${d.contact}` : ""}</dd>
                  <dt>Raising</dt><dd>{inr(num(d.goal))} (min {inr(num(d.minTicket))}) for {d.equity}% equity</dd>
                </dl>
              </div>
              <p className="hint">Your listing and pledge totals are public to everyone. Do not include anything you want to keep private.</p>
            </>
          )}
          <div className="err" role="alert">{err}</div>
          <div className="actions">
            {step > 1 ? (
              <button type="button" className="btn ghost" onClick={() => { setErr(""); setStep(step - 1); }}>Back</button>
            ) : (
              <span />
            )}
            <div className="right">
              <button type="submit" className="btn fnd" disabled={busy}>
                {step < 4 ? "Next" : busy ? "Publishing…" : "Publish my startup"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
