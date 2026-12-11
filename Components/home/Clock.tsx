"use client";

import { useEffect, useState } from "react";

/** Live India time, e.g. "07:45 pm". Rendered after mount so server and client markup match. */
export default function Clock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return <span suppressHydrationWarning>{time}</span>;
}
