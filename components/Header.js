"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";

const ICONS = {
  home: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v9.5h13V10" />
      <path d="M10 19.5v-5h4v5" />
    </>
  ),
  browse: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  top: (
    <>
      <path d="M3 20 9.5 9l4 6.5L16 12l5 8z" />
      <path d="M9.5 9V4.5l3.5 1.5-3.5 1.5" />
    </>
  ),
  mine: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 9h6M9 13h6M9 17h4" />
    </>
  ),
};

// [address, full label (top menu), short label (phone bar), icon]
const LINKS = [
  ["/", "Home", "Home", "home"],
  ["/browse", "Browse startups", "Browse", "browse"],
  ["/top", "Top 50", "Top 50", "top"],
  ["/mine", "My listings", "My listings", "mine"],
];

export default function Header() {
  const path = usePathname() || "/";
  const { user } = useUser();
  const active = (href) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
  return (
    <>
      <header className="top">
        <Link className="brand" href="/" aria-label="FundMe home">
          <img className="logo" src="/logo.jpg" alt="" width="44" height="44" />
          FundMe
        </Link>
        <nav className="nav" aria-label="Main">
          {LINKS.map(([href, label]) => (
            <Link key={href} className="navlink" href={href} aria-current={active(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
          {user ? (
            <button type="button" className="acct" onClick={() => supabase().auth.signOut()}>
              Log out
            </button>
          ) : (
            <Link className="acct" href="/login" aria-current={path === "/login" ? "page" : undefined}>
              Log in
            </Link>
          )}
        </nav>
      </header>
      {/* On phones the main menu moves to a bar under the thumb. */}
      <nav className="tabbar" aria-label="Main menu">
        {LINKS.map(([href, , short, icon]) => (
          <Link key={href} className="tab" href={href} aria-current={active(href) ? "page" : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {ICONS[icon]}
            </svg>
            <span>{short}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
