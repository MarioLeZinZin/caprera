"use client";

import { useEffect, useState } from "react";
import { hours } from "@/lib/site";
import { OpenStatus } from "./OpenStatus";

const DAY_TO_INDEX: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

function parisWeekday(): number {
  const wd = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Paris",
    weekday: "long",
  }).format(new Date());
  return DAY_TO_INDEX[wd] ?? -1;
}

export function Hours() {
  // -1 on the server + first paint (avoids hydration mismatch); the real Paris
  // weekday is resolved on the client after mount.
  const [today, setToday] = useState<number>(-1);
  useEffect(() => {
    const resolve = () => setToday(parisWeekday());
    resolve();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between gap-3 border-b border-hairline-dark pb-4">
        <h3 className="font-display text-xl font-semibold text-cream">Horaires</h3>
        <OpenStatus dark />
      </div>

      <dl className="mt-1">
        {hours.map((block) => {
          const isToday = (block.days as readonly string[]).some(
            (d) => DAY_TO_INDEX[d] === today,
          );
          return (
            <div
              key={block.label}
              className={`flex items-start justify-between gap-4 border-b border-hairline-dark/50 py-4 last:border-0 ${
                isToday ? "-mx-3 rounded-lg bg-ember/8 px-3" : ""
              }`}
            >
              <dt className="min-w-0">
                <span
                  className={`font-medium ${
                    block.closed ? "text-cream-muted" : "text-cream"
                  }`}
                >
                  {block.label}
                </span>
                {isToday && (
                  <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-ember px-2 py-0.5 align-middle text-[0.62rem] font-semibold uppercase tracking-wide text-carbone">
                    Aujourd&apos;hui
                  </span>
                )}
              </dt>
              <dd className="shrink-0 text-right">
                {block.display.map((line) => (
                  <div
                    key={line}
                    className={`font-display whitespace-nowrap text-base ${
                      block.closed ? "text-cream-muted" : "font-semibold text-cream"
                    }`}
                  >
                    {line}
                  </div>
                ))}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
