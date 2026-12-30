"use client";

import { useState } from "react";

export default function Newsletter() {
  const [done, setDone] = useState(false);
  if (done) return <p role="status" className="text-sm">Thank you. (Demo form: connect an email service to store sign-ups.)</p>;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex max-w-sm"
    >
      <input type="email" required placeholder="Email address" aria-label="Email address" className="field !bg-transparent !border-ivory/30" />
      <button className="bg-gold px-5 text-xs uppercase tracking-widest">Join</button>
    </form>
  );
}
