import Link from "next/link";
import { inr, pct } from "@/lib/format";

export default function StartupCard({ s }) {
  const p = pct(s.raised, s.goal);
  return (
    <article className="card">
      <div className="meta">
        <span className="pill cat">{s.category}</span>
        <span className="pill">{s.city}</span>
        <span className="pill">{s.stage}</span>
      </div>
      <h3>{s.name}</h3>
      <p className="tag-line">{s.tagline}</p>
      <div>
        <div className="bar" role="img" aria-label={`${p}% of goal pledged`}>
          <i style={{ width: p + "%" }} />
        </div>
        <div className="nums" style={{ marginTop: 8 }}>
          <span>
            <b>{inr(s.raised)}</b> of {inr(s.goal)}
          </span>
          <span>
            {s.backers} backer{s.backers === 1 ? "" : "s"}
          </span>
        </div>
      </div>
      <Link className="btn inv" href={"/startup/" + s.id}>
        View and back
      </Link>
    </article>
  );
}
