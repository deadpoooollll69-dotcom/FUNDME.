"use client";
import { useRouter } from "next/navigation";

// Goes back to the page the person came from, or to `fallback` if they opened this page directly.
export default function BackLink({ fallback = "/" }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className="back"
      onClick={() => (window.history.length > 1 ? router.back() : router.push(fallback))}
    >
      ← Back
    </button>
  );
}
