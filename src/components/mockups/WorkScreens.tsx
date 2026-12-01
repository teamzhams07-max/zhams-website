import { cn } from "@/lib/cn";
import { BrowserFrame, PhoneFrame } from "./Frames";

// Real project screenshots (public/images/work) placed in the site's device frames.

function Screen({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("block h-full w-full object-cover object-top", className)} />
  );
}

/** Healthcare app: two dark screens on a coral plane. Chosen to show no product name or core idea. */
export function HealthAppScreens({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[4/5] w-full", className)}>
      <div aria-hidden="true" className="absolute inset-0 bg-coral [clip-path:polygon(0_12%,100%_0,100%_88%,0_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 text-ink hatch opacity-25 [clip-path:polygon(0_12%,100%_0,100%_88%,0_100%)]" />
      <PhoneFrame className="absolute left-[7%] top-[12%] aspect-[48/100] w-[42%] -rotate-6">
        <Screen src="/images/work/health-app-onboarding.jpg" alt="Onboarding screen: appointments, prescriptions and lab reports in one place" />
      </PhoneFrame>
      <PhoneFrame className="absolute right-[7%] top-[20%] aspect-[48/100] w-[42%] rotate-3">
        <Screen src="/images/work/health-app-sign-in.jpg" alt="Sign-in screen with a six-digit SMS code" />
      </PhoneFrame>
    </div>
  );
}

/** Hospital website: desktop in a browser frame, the phone layout overlapping it. */
export function HospitalSiteScreens({ className }: { className?: string }) {
  return (
    <div className={cn("relative pb-[12%] pr-[10%]", className)}>
      <BrowserFrame url="jasshospital.in">
        <div className="aspect-[16/10]">
          <Screen src="/images/work/jass-hospital-home.jpg" alt="JASS Hospital home page on desktop" />
        </div>
      </BrowserFrame>
      <PhoneFrame className="absolute bottom-0 right-0 aspect-[39/84] w-[28%]">
        <Screen src="/images/work/jass-hospital-mobile.jpg" alt="JASS Hospital home page on a phone" />
      </PhoneFrame>
    </div>
  );
}

/** Car detailing studio website: desktop in a browser frame, the phone layout overlapping it. */
export function BlacklineSiteScreens({ className }: { className?: string }) {
  return (
    <div className={cn("relative pb-[12%] pr-[10%]", className)}>
      <BrowserFrame url="blacklinedetailingstudio.netlify.app">
        <div className="aspect-[16/10]">
          <Screen src="/images/work/blackline-home.jpg" alt="Blackline Detailing Studio home page on desktop" />
        </div>
      </BrowserFrame>
      <PhoneFrame className="absolute bottom-0 right-0 aspect-[39/84] w-[28%]">
        <Screen src="/images/work/blackline-mobile.jpg" alt="Blackline Detailing Studio home page on a phone" />
      </PhoneFrame>
    </div>
  );
}
