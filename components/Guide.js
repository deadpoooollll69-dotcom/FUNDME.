"use client";
import { useEffect } from "react";

// Loads Fund Me the penguin and the opening door scene (public/fundme-guide.js).
export default function Guide() {
  useEffect(() => {
    if (document.getElementById("fm-guide-js")) return;
    const s = document.createElement("script");
    s.id = "fm-guide-js";
    s.src = "/fundme-guide.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);
  return null;
}
