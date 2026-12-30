"use client";

import { useState } from "react";

export default function ContactForm() {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <div role="status">
        <p>Thank you. This is a demo form, so your message was not sent anywhere yet.</p>
        <button onClick={() => setDone(false)} className="link mt-3 text-sm">Write another</button>
      </div>
    );
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <input required placeholder="Name" aria-label="Name" autoComplete="name" className="field" />
      <input required type="email" placeholder="Email" aria-label="Email" autoComplete="email" className="field" />
      <select aria-label="Topic" className="field">
        <option>A question about a piece</option>
        <option>My order</option>
        <option>Custom design</option>
      </select>
      <textarea required rows={5} placeholder="Message" aria-label="Message" className="field" />
      <button className="btn">Send message</button>
    </form>
  );
}
