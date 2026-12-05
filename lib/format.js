export const CATEGORIES = [
  "Food & Agri", "Health", "Fintech", "Education", "Climate & Energy",
  "Consumer & Retail", "Software & Tech", "Manufacturing", "Other",
];
export const STAGES = ["Idea", "Prototype", "Early revenue", "Growing"];
export const MIN_BOOST = 100;
export const MAX_BOOST = 500000;

function trim(x) {
  return String(Math.round(x * 100) / 100);
}

// 2500000 -> "₹25 L", 12000000 -> "₹1.2 Cr", 25000 -> "₹25,000"
export function inr(n) {
  n = Math.round(Number(n) || 0);
  if (n >= 1e7) return "₹" + trim(n / 1e7) + " Cr";
  if (n >= 1e5) return "₹" + trim(n / 1e5) + " L";
  return "₹" + n.toLocaleString("en-IN");
}

export function num(v) {
  return Number(String(v ?? "").replace(/[, ₹]/g, ""));
}

export function pct(raised, goal) {
  if (!goal) return 0;
  return Math.min(100, Math.round((raised / goal) * 100));
}

// "Today" for the Top 50 always means today in India, whatever the visitor's or server's clock says.
export function istToday() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

export function isUuid(v) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v || ""));
}
