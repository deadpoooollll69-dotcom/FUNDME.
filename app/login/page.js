"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import BackLink from "@/components/BackLink";

function safeNext(v) {
  return typeof v === "string" && v.startsWith("/") && !v.startsWith("//") ? v : "/";
}

export default function LoginPage() {
  const router = useRouter();
  const { user } = useUser();
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | sent
  const [err, setErr] = useState("");
  const [next, setNext] = useState("/");

  useEffect(() => {
    setNext(safeNext(new URLSearchParams(window.location.search).get("next")));
  }, []);
  useEffect(() => {
    if (user) router.replace(next);
  }, [user, next, router]);

  async function submit(e) {
    e.preventDefault();
    const v = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(v)) {
      setErr("Enter a valid email address.");
      return;
    }
    setErr("");
    setState("sending");
    const { error } = await supabase().auth.signInWithOtp({
      email: v,
      options: { emailRedirectTo: window.location.origin + next },
    });
    if (error) {
      setState("idle");
      setErr("We could not send the link. Check the address and try again in a minute.");
    } else setState("sent");
  }

  return (
    <>
      <BackLink fallback="/" />
      <div className="page-h">
        <div>
          <h1>Log in</h1>
          <p>No password needed. We email you a link and you are in.</p>
        </div>
      </div>
      <div className="panel loginbox">
        {state === "sent" ? (
          <div className="success" role="status">
            Check your email. We sent a link to {email.trim()}. Open it on this device to finish logging in.
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="email">Your email</label>
              <input
                id="email"
                className="inp"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="err" role="alert">
              {err}
            </div>
            <button className="btn inv" type="submit" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Email me a login link"}
            </button>
          </form>
        )}
      </div>
    </>
  );
}
