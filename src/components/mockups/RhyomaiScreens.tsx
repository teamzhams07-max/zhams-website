import { PhoneFrame } from "./Frames";

/**
 * Two illustrative app screens on a coral plane, shown until real Rhyomai screenshots
 * are added as public/images/rhyomai.jpg.
 */
export function RhyomaiScreens() {
  return (
    <div aria-hidden="true" className="relative aspect-[4/5] w-full text-ink">
      <div className="absolute inset-0 bg-coral [clip-path:polygon(0_12%,100%_0,100%_88%,0_100%)]" />
      <div className="absolute inset-0 text-ink hatch opacity-25 [clip-path:polygon(0_12%,100%_0,100%_88%,0_100%)]" />

      <PhoneFrame className="absolute left-[6%] top-[18%] h-[58%] w-[44%] -rotate-6">
        <div className="px-3 pt-9">
          <p className="text-[0.625rem] font-semibold text-ink-soft">Good morning</p>
          <p className="heading text-base leading-tight">Your care plan</p>
          <div className="mt-3 border-2 border-ink bg-gold p-2">
            <p className="font-mono text-[0.5625rem]">Next visit</p>
            <p className="text-[0.75rem] font-bold leading-tight">Thu, 10:30 am</p>
          </div>
          <div className="mt-2 space-y-1.5">
            {["Blood pressure", "Medication", "Lab reports"].map((item) => (
              <div key={item} className="flex items-center justify-between border-2 border-ink px-2 py-1.5">
                <span className="text-[0.6875rem] font-semibold">{item}</span>
                <span className="h-2 w-2 bg-mint" />
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>

      <PhoneFrame className="absolute right-[6%] top-[28%] h-[56%] w-[42%] rotate-3">
        <div className="px-3 pt-9">
          <p className="heading text-base leading-tight">Medication</p>
          <div className="mt-3 space-y-2">
            {[
              ["08:00", "Morning dose", true],
              ["14:00", "After lunch", true],
              ["21:00", "Night dose", false],
            ].map(([time, label, done]) => (
              <div key={String(time)} className="flex items-center gap-2 border-2 border-ink p-1.5">
                <span className={done ? "h-4 w-4 border-2 border-ink bg-violet" : "h-4 w-4 border-2 border-ink"} />
                <span>
                  <span className="block font-mono text-[0.5625rem] text-ink-soft">{time}</span>
                  <span className="block text-[0.6875rem] font-semibold leading-tight">{label}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-pill border-2 border-ink bg-ink py-1 text-center text-[0.625rem] font-bold text-paper">
            Talk to your doctor
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
