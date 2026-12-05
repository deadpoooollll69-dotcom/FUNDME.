"use client";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

// Who is logged in right now. `loading` is true until the browser has checked.
export function useUser() {
  const [state, setState] = useState({ user: null, loading: true });
  useEffect(() => {
    const sb = supabase();
    let live = true;
    sb.auth.getSession().then(({ data }) => {
      if (live) setState({ user: data.session?.user || null, loading: false });
    });
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
      if (live) setState({ user: session?.user || null, loading: false });
    });
    return () => {
      live = false;
      sub.subscription.unsubscribe();
    };
  }, []);
  return state;
}
