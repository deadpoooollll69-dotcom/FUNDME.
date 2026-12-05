import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty">
      <h3>We could not find that page</h3>
      <p>The link may be old, or the startup may have been removed by its founder.</p>
      <Link className="btn inv" href="/browse">
        Browse startups
      </Link>
    </div>
  );
}
