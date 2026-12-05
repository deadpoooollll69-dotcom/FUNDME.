import Link from "next/link";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import PledgeBox from "@/components/PledgeBox";
import { getStartup } from "@/lib/data";
import { inr, pct } from "@/lib/format";

export const revalidate = 30;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const s = await getStartup(id);
  if (!s) return { title: "Startup not found" };
  return {
    title: `${s.name} in ${s.city}`,
    description: `${s.tagline}. Seeking ${inr(s.goal)} for ${s.equity}% equity. ${s.category}, ${s.stage}.`,
    alternates: { canonical: "/startup/" + s.id },
    openGraph: { title: `${s.name} on FundMe`, description: s.tagline, type: "article" },
  };
}

export default async function StartupPage({ params }) {
  const { id } = await params;
  const s = await getStartup(id);
  if (!s) notFound();
  const p = pct(s.raised, s.goal);
  return (
    <>
      <BackLink fallback="/browse" />
      <div className="detail">
        <div className="panel">
          <div className="meta">
            <span className="pill cat">{s.category}</span>
            <span className="pill">{s.city}</span>
            <span className="pill">{s.stage}</span>
          </div>
          <div>
            <h1 style={{ fontSize: "clamp(28px,5vw,42px)" }}>{s.name}</h1>
            <p style={{ color: "var(--ink-2)", marginTop: 8, fontSize: 18 }}>{s.tagline}</p>
          </div>
          <div className="terms">
            <div>
              <span>Seeking</span>
              <b>{inr(s.goal)}</b>
            </div>
            <div>
              <span>Minimum</span>
              <b>{inr(s.min_ticket)}</b>
            </div>
            <div>
              <span>Equity offered</span>
              <b>{Number(s.equity)}%</b>
            </div>
          </div>
          <a className="btn inv jump" href="#pledge">
            Pledge to this startup ↓
          </a>
          <div>
            <h2>About</h2>
            <p className="about" style={{ marginTop: 8 }}>
              {s.about}
            </p>
          </div>
          <p className="hint">
            Founder: <b>{s.founder}</b>
            {s.contact ? ` · ${s.contact}` : ""}
          </p>
          <div style={{ display: "grid", gap: 12 }}>
            <div className="bar" role="img" aria-label={`${p}% of goal pledged`}>
              <i style={{ width: p + "%" }} />
            </div>
            <div className="nums">
              <span>
                <b>{inr(s.raised)}</b> pledged of {inr(s.goal)} ({p}%)
              </span>
              <span>
                {s.backers} backer{s.backers === 1 ? "" : "s"}
              </span>
            </div>
            <h2 style={{ fontSize: 18, marginTop: 6 }}>Backers</h2>
            {s.pledges.length ? (
              <ul className="backers">
                {s.pledges.slice(0, 12).map((x, i) => (
                  <li key={i}>
                    <span>{x.investor_name}</span>
                    <b>{inr(x.amount)}</b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="hint">No pledges yet. Yours could be the first.</p>
            )}
          </div>
        </div>
        <PledgeBox startup={{ id: s.id, name: s.name, owner_id: s.owner_id, min_ticket: Number(s.min_ticket) }} />
      </div>
    </>
  );
}
