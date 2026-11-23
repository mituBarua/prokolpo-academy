"use client";

import { useState } from "react";
import { PHONE_DISPLAY, waLink } from "@/lib/site";
import { ChatIcon } from "./icons";

const MODES = ["Offline batch — December 2026", "Online batch — notify me", "Book an appointment"];

export default function EnrollForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState(MODES[0]);
  const [msg, setMsg] = useState("");

  const text =
    "Hello Prokolpo Academy!\n" +
    `Name: ${name || "-"}\n` +
    `Phone: ${phone || "-"}\n` +
    `Interested in: ${mode}` +
    (msg ? `\nMessage: ${msg}` : "");

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(waLink(text), "_blank", "noopener");
      }}
    >
      <div className="form-row">
        <div className="field">
          <label htmlFor="pk-name">Full name</label>
          <input id="pk-name" type="text" placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="pk-phone">Phone</label>
          <input id="pk-phone" type="tel" placeholder="01XXXXXXXXX" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="pk-mode">I&apos;m interested in</label>
        <select id="pk-mode" value={mode} onChange={(e) => setMode(e.target.value)}>
          {MODES.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="pk-msg">Message (optional)</label>
        <textarea id="pk-msg" rows={3} placeholder="Any questions?" value={msg} onChange={(e) => setMsg(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-wa">
        <ChatIcon />
        Send on WhatsApp
      </button>
      <p className="form-note">Opens WhatsApp with your details filled in, sent to {PHONE_DISPLAY}.</p>
    </form>
  );
}
