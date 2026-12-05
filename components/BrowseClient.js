"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import StartupCard from "./StartupCard";
import { CATEGORIES } from "@/lib/format";

export default function BrowseClient({ startups }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("new");

  const present = useMemo(() => {
    const set = new Set(startups.map((s) => s.category));
    return ["All", ...CATEGORIES.filter((c) => set.has(c))];
  }, [startups]);

  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    let r = startups.filter((s) => {
      if (cat !== "All" && s.category !== cat) return false;
      if (!t) return true;
      return `${s.name} ${s.tagline} ${s.city} ${s.category}`.toLowerCase().includes(t);
    });
    if (sort === "funded") r = [...r].sort((a, b) => b.raised - a.raised);
    if (sort === "close") r = [...r].sort((a, b) => b.raised / b.goal - a.raised / a.goal);
    return r;
  }, [startups, q, cat, sort]);

  return (
    <>
      <div className="tools">
        <div className="field search">
          <label htmlFor="q">Search</label>
          <input id="q" className="inp" type="search" placeholder="Name, city or idea" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="field sort">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" className="inp" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="new">Newest</option>
            <option value="funded">Most raised</option>
            <option value="close">Closest to goal</option>
          </select>
        </div>
      </div>
      <div className="chips" role="group" aria-label="Field">
        {present.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      {!startups.length ? (
        <div className="empty">
          <h3>No startups listed yet</h3>
          <p>Be the first. Listing takes about three minutes.</p>
          <Link className="btn fnd" href="/list">
            List a startup
          </Link>
        </div>
      ) : !rows.length ? (
        <div className="empty">
          <h3>Nothing matches</h3>
          <p>Try a different word or choose All fields.</p>
        </div>
      ) : (
        <div className="grid">
          {rows.map((s) => (
            <StartupCard key={s.id} s={s} />
          ))}
        </div>
      )}
    </>
  );
}
