"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type State = "listening" | "thinking" | "speaking";

const cycle: { state: State; ms: number; label: string }[] = [
  { state: "listening", ms: 2600, label: "Listening…" },
  { state: "thinking", ms: 1600, label: "Thinking…" },
  { state: "speaking", ms: 3800, label: "Speaking" },
];

/**
 * Sana's portrait, animated the way she behaves in the real assistant:
 * a ring that changes with her state, blinking eyes and a moving mouth while she speaks.
 * Decorative: the copy beside it describes what she does. Static under reduced motion.
 */
export function SanaAvatar({ className, showLabel = true }: { className?: string; showLabel?: boolean }) {
  const [step, setStep] = useState(2);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!motion) return;
    const timer = window.setTimeout(() => setStep((value) => (value + 1) % cycle.length), cycle[step].ms);
    return () => window.clearTimeout(timer);
  }, [motion, step]);

  const { state, label } = cycle[step];

  return (
    <div aria-hidden="true" className={cn("relative aspect-square", className)} data-sana={motion ? state : "still"}>
      <span className="sana-ring absolute -inset-2 rounded-pill border-[3px]" />
      <span className="sana-head absolute inset-0 overflow-hidden rounded-pill border-2 border-ink bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/work/sana-avatar.jpg" alt="" width={280} height={280} className="h-full w-full object-cover" />
        {/* Positions match the features in the portrait */}
        <span className="sana-lid absolute left-[48.4%] top-[35.4%] h-[6.6%] w-[9.6%]" />
        <span className="sana-mouth absolute left-[45.3%] top-[68.6%] h-[2.6%] w-[4.6%] rounded-pill" />
      </span>
      {showLabel ? (
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-pill border-2 border-ink bg-paper px-3 py-0.5 font-mono text-[0.75rem] font-medium text-ink">
          <span className="mr-1.5 inline-block h-2 w-2 rounded-pill bg-current align-middle text-coral" />
          {motion ? label : "Sana"}
        </span>
      ) : null}
    </div>
  );
}
