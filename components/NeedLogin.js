import Link from "next/link";

export default function NeedLogin({ next = "/", what = "continue" }) {
  return (
    <div className="empty">
      <h3>Log in to {what}</h3>
      <p>It takes a few seconds. We email you a link, so there is no password to remember.</p>
      <Link className="btn inv" href={"/login?next=" + encodeURIComponent(next)}>
        Log in
      </Link>
    </div>
  );
}
