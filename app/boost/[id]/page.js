import BoostClient from "@/components/BoostClient";

export const metadata = { title: "Boost your startup", robots: { index: false } };

export default async function BoostPage({ params }) {
  const { id } = await params;
  return <BoostClient id={id} />;
}
