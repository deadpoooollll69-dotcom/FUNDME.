import Link from "next/link";
import BackLink from "@/components/BackLink";
import BrowseClient from "@/components/BrowseClient";
import { getStartups } from "@/lib/data";

export const revalidate = 30;
export const metadata = {
  title: "Browse startups",
  description: "Startups looking for backers. Read their pitch, see how much they want to raise and pledge.",
};

export default async function BrowsePage() {
  const startups = await getStartups();
  return (
    <>
      <BackLink fallback="/" />
      <div className="page-h">
        <div>
          <h1>Startups looking for backers</h1>
          <p>Pick one to read the pitch and pledge.</p>
        </div>
        <Link className="btn fnd small" href="/list">
          List yours
        </Link>
      </div>
      <BrowseClient startups={startups} />
    </>
  );
}
