"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Lusaka",
});

// Time is an external, ever-changing value: read it through
// useSyncExternalStore. The server renders nothing time-dependent (null), and
// the browser fills it in, so server and client HTML always match.
function everyFifteenSeconds(onChange: () => void) {
  const timer = setInterval(onChange, 15_000);
  return () => clearInterval(timer);
}

const never = () => () => {};
const onServer = () => null;

/** The time in Lusaka, ticking. */
export function LusakaClock() {
  const time = useSyncExternalStore(everyFifteenSeconds, () => format.format(new Date()), onServer);
  return <time>{time ? `${time} in Lusaka` : "Lusaka"}</time>;
}

/** The current year, filled in by the browser. */
export function CurrentYear() {
  const year = useSyncExternalStore(never, () => new Date().getFullYear(), onServer);
  return <span>{year ?? ""}</span>;
}
