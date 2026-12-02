import { Mic, Send } from "lucide-react";
import type { ReactNode } from "react";
import { PhoneFrame } from "@/components/mockups/Frames";
import { cn } from "@/lib/cn";
import { SanaAvatar } from "./SanaAvatar";

// Drawn replicas of the two assistants, in the site's flat, ink-outlined style.
// The wording in each is taken from the real assistant. Decorative: the page copy carries the meaning.

function Bubble({ from, children, className }: { from: "user" | "bot"; children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "max-w-[86%] border-2 border-ink px-3 py-2 text-[0.8125rem] leading-snug",
        from === "user" ? "self-end bg-ink text-paper" : "self-start border-l-[5px] border-l-gold bg-white",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Chip({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "gold" | "coral" }) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap rounded-pill border-2 border-ink px-2.5 py-0.5 text-[0.6875rem] font-semibold",
        tone === "gold" && "bg-gold",
        tone === "coral" && "bg-coral",
        tone === "plain" && "bg-white",
      )}
    >
      {children}
    </span>
  );
}

function Composer({ placeholder }: { placeholder: string }) {
  return (
    <div className="flex items-center gap-2 border-t-2 border-ink bg-white px-3 py-2.5">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-pill border-2 border-ink">
        <Mic strokeWidth={2.25} className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1 truncate rounded-pill border-2 border-ink/20 bg-paper px-3 py-1 text-[0.75rem] text-ink-soft">
        {placeholder}
      </span>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-pill border-2 border-ink bg-coral">
        <Send strokeWidth={2.25} className="h-4 w-4" />
      </span>
    </div>
  );
}

/** Sana's chat: a timed reminder and a drafted email, with her portrait in the corner. */
export function SanaScreen({ className }: { className?: string }) {
  return (
    <div className={cn("relative pb-10 pr-10 sm:pb-12 sm:pr-14", className)}>
      <div aria-hidden="true" className="overflow-hidden border-2 border-ink bg-paper text-ink">
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-aubergine px-3 py-2 text-paper">
          <span className="heading text-lg">
            Sana<span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-pill bg-gold align-middle" />
          </span>
          <span className="flex gap-1 font-mono text-[0.6875rem]">
            <span className="border-2 border-paper bg-paper px-2 py-0.5 text-ink">Chat</span>
            <span className="px-2 py-0.5 text-paper/75">Briefing</span>
            <span className="px-2 py-0.5 text-paper/75">Tasks</span>
          </span>
        </div>

        <div className="flex flex-col gap-2.5 p-3 sm:p-4">
          <Bubble from="user">Remind me to send the invoice at 5 pm</Bubble>
          <Bubble from="bot">
            Done. I&rsquo;ve added it to your tasks for 5:00 pm today.
            <span className="mt-2 block border-2 border-ink bg-paper p-2">
              <span className="block font-mono text-[0.625rem] text-ink-soft">Reminder · Today, 5:00 pm</span>
              <span className="mt-0.5 block font-semibold">Send the invoice</span>
              <span className="mt-1.5 flex flex-wrap gap-1">
                <Chip tone="gold">Schedule WhatsApp</Chip>
                <Chip>Google Calendar</Chip>
              </span>
            </span>
          </Bubble>
          <Bubble from="user">நாளைக்கு Priya-க்கு ஒரு follow-up email எழுது</Bubble>
          <Bubble from="bot">
            இதோ, அனுப்பத் தயார்:
            <span className="mt-2 block border-2 border-ink bg-paper p-2">
              <span className="block font-mono text-[0.625rem] text-ink-soft">Email draft to Priya</span>
              <span className="mt-0.5 block font-semibold">Following up on the proposal</span>
              <span className="mt-1.5 flex flex-wrap gap-1">
                <Chip tone="coral">Open in Gmail</Chip>
                <Chip>Copy</Chip>
              </span>
            </span>
          </Bubble>
        </div>
        <Composer placeholder="Message Sana" />
      </div>

      <SanaAvatar className="absolute bottom-0 right-0 w-24 sm:w-32" />
    </div>
  );
}

const jjrStarters = ["Book an appointment", "Help me fill a form", "Website overview", "My appointments", "About JASS", "Health tips"];

/** JASS JR on a phone: its real greeting, quick replies and emergency answer. */
export function JassJrScreen({ className }: { className?: string }) {
  return (
    <PhoneFrame className={cn("mx-auto aspect-[39/84] w-full max-w-[19rem]", className)}>
      <div aria-hidden="true" className="flex h-full flex-col bg-paper pt-8 text-ink">
        <div className="flex items-center gap-2.5 border-b-2 border-ink px-3 pb-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-pill border-2 border-ink bg-gold font-mono text-[0.6875rem] font-semibold">
            JR
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block font-semibold">JASS JR</span>
            <span className="block truncate text-[0.6875rem] text-ink-soft">Automated assistant · not a doctor</span>
          </span>
          <span className="rounded-pill border-2 border-ink bg-coral px-2 py-0.5 text-[0.625rem] font-bold">Emergency</span>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 overflow-hidden p-3">
          <Bubble from="bot">
            <span className="font-semibold">Hi, I&rsquo;m JASS JR!</span> I can tell you about JASS Hospital, show you
            around this website, fill in the booking, enquiry or job forms with you, and share everyday health tips.
          </Bubble>
          <div className="flex flex-wrap gap-1.5">
            {jjrStarters.map((label) => (
              <Chip key={label}>{label}</Chip>
            ))}
          </div>
          <Bubble from="user">Emergency</Bubble>
          <Bubble from="bot">
            This could be an emergency. Please call 108 for an ambulance now, or call JASS. JASS Kolathur is open right
            now, 24 hours.
            <span className="mt-2 flex flex-wrap gap-1">
              <Chip tone="coral">Call 108</Chip>
              <Chip>Call JASS now</Chip>
              <Chip>Directions</Chip>
            </span>
          </Bubble>
        </div>
        <Composer placeholder="Message JASS JR" />
      </div>
    </PhoneFrame>
  );
}
