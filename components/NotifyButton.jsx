"use client";
import { useEffect, useState } from "react";

// Web notifications with no server: the browser remembers the choice, and when a
// newer model version is listed on the site than the one this browser last saw,
// it shows a local notification on the next visit. Real push needs a push server later.
const KEY = "anulm-notify";
const SEEN = "anulm-seen-version";

export default function NotifyButton({ version }) {
  const [state, setState] = useState("idle");

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) !== "on") return;
      setState("on");
      const seen = localStorage.getItem(SEEN);
      if (seen && seen !== version && Notification.permission === "granted") {
        show(`AnuLM ${version} आ गया`, "नया मॉडल और सुधार, देखने के लिए खोलिए।");
      }
      localStorage.setItem(SEEN, version);
    } catch {}
  }, [version]);

  async function turnOn() {
    try {
      if (!("Notification" in window)) return setState("none");
      const p = await Notification.requestPermission();
      if (p !== "granted") return setState("denied");
      localStorage.setItem(KEY, "on");
      localStorage.setItem(SEEN, version);
      await show("AnuLM updates चालू", "नया version आने पर इसी browser में बताएँगे।");
      setState("on");
    } catch {
      setState("none");
    }
  }

  const msg = {
    on: "Updates चालू हैं, इसी browser में।",
    denied: "Browser ने अनुमति नहीं दी। Settings में notifications चालू कर सकते हैं।",
    none: "यह browser notifications नहीं दिखाता।",
  }[state];

  return (
    <div className="notify">
      <button type="button" className="btn ghost" onClick={turnOn} disabled={state === "on"}>
        {state === "on" ? "Updates on" : "Notify me of new versions"}
      </button>
      {msg && <p role="status">{msg}</p>}
    </div>
  );
}

async function show(title, body) {
  const opts = { body, icon: "/icon.svg", badge: "/icon.svg" };
  if ("serviceWorker" in navigator) {
    const reg = await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
    return reg.showNotification(title, opts);
  }
  new Notification(title, opts);
}
