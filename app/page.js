import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="hero-wrap">
        <div className="snow" aria-hidden="true" />
        <div className="copy">
          <p className="eyebrow">Base camp for new startups</p>
          <h1>Back a founder. Or become one.</h1>
          <p className="lead">
            FundMe is where small startups show what they are building and where investors pick the ones they want to
            back. Choose who you are to begin.
          </p>
        </div>
      </section>
      <div className="roles">
        <Link className="role inv" href="/browse">
          <span className="ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 17l6-6 4 4 8-8" />
              <path d="M15 7h6v6" />
            </svg>
          </span>
          <h2>I am an Investor</h2>
          <p>Browse startups, read their pitch and pledge the amount you are comfortable with.</p>
          <span className="go">
            Browse startups <span aria-hidden="true">→</span>
          </span>
        </Link>
        <Link className="role fnd" href="/list">
          <span className="ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3c3 2 5 5 5 9l-2 4H9l-2-4c0-4 2-7 5-9Z" />
              <circle cx="12" cy="10" r="1.5" />
              <path d="M9 16l-2 4M15 16l2 4" />
            </svg>
          </span>
          <h2>I am a Startup Owner</h2>
          <p>Tell people what you are building, set how much you want to raise, and get backers.</p>
          <span className="go">
            List my startup <span aria-hidden="true">→</span>
          </span>
        </Link>
      </div>
      <p style={{ marginTop: 16 }}>
        <Link className="btn ghost" href="/top">
          See today&apos;s Top 50 →
        </Link>
      </p>
      <div className="how">
        <section>
          <h3>For investors</h3>
          <ul>
            <li>Filter by field, city or how close a startup is to its goal.</li>
            <li>See the founder&apos;s pitch, the amount sought and the equity offered.</li>
            <li>Pledge in a few taps. Your pledge shows on the startup&apos;s page.</li>
          </ul>
        </section>
        <section>
          <h3>For startup owners</h3>
          <ul>
            <li>Fill a short three-part form. No paperwork.</li>
            <li>Your listing goes live right away on the browse page.</li>
            <li>Watch pledges and backers add up under My listings.</li>
          </ul>
        </section>
      </div>
      <p className="risk foot">
        A pledge on FundMe is an expression of interest. No investment money moves through this site, and nothing here
        is financial advice. Investing in early-stage startups is risky and you can lose all of it. Talk to the founder
        and a qualified adviser before you transfer funds.
      </p>
    </>
  );
}
