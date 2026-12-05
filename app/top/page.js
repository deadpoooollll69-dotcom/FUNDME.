import Link from "next/link";
import BackLink from "@/components/BackLink";
import { getTop } from "@/lib/data";
import { inr, pct, MIN_BOOST } from "@/lib/format";

export const revalidate = 30;
export const metadata = {
  title: "Top 50 startups today",
  description: "Today's Top 50 startups on FundMe, ranked by paid boosts. The ranking starts again every day.",
};

export default async function TopPage() {
  const rows = await getTop();
  const label = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  return (
    <>
      <BackLink fallback="/" />
      <div className="page-h">
        <div>
          <h1>Top 50 today</h1>
          <p>{label}</p>
        </div>
        <Link className="btn fnd small" href="/mine">
          Boost my startup
        </Link>
      </div>
      <div className="adnote">
        <b>Paid placement.</b> Startups are ranked by how much they paid to be boosted today. A higher rank means a
        higher payment, not a better startup. To pass the startup above, a boost has to put you at least ₹100 above their total. The ranking starts again every day.
      </div>
      {!rows.length ? (
        <div className="empty">
          <h3>Nobody has boosted yet today</h3>
          <p>The first boost takes the number one spot. Boosts start at {inr(MIN_BOOST)}.</p>
          <Link className="btn fnd" href="/mine">
            Boost my startup
          </Link>
        </div>
      ) : (
        <ol className="toplist">
          {rows.map((s, i) => (
            <li className="trow" key={s.id}>
              <div className="rank" aria-label={"Rank " + (i + 1)}>
                {i + 1}
              </div>
              <div className="body">
                <div className="meta">
                  <span className="pill cat">{s.category}</span>
                  <span className="pill">{s.city}</span>
                </div>
                <h3>{s.name}</h3>
                <p className="tag-line">{s.tagline}</p>
                <div className="nums">
                  <span>
                    <b>{inr(s.raised)}</b> of {inr(s.goal)} ({pct(s.raised, s.goal)}%)
                  </span>
                </div>
              </div>
              <div className="side">
                <span className="pill boost">Paid boost {inr(s.boost)}</span>
                <Link className="btn inv small" href={"/startup/" + s.id}>
                  View and back
                </Link>
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
