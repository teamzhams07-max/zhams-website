import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "text";
type Tone = "light" | "dark"; // the ground the button sits on
type Size = "md" | "lg";

type CommonProps = {
  variant?: Variant;
  tone?: Tone;
  size?: Size;
  /** Show the trailing arrow (on by default for text buttons) */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children">;
type AsButton = CommonProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = AsLink | AsButton;

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-sans font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

const variants: Record<Variant, Record<Tone, string>> = {
  // Coral pill with ink text (5.6:1): the single primary action on a screen
  primary: {
    light: "rounded-pill border-2 border-ink bg-coral text-ink hover:bg-ink hover:text-paper",
    dark: "rounded-pill border-2 border-coral bg-coral text-ink hover:border-paper hover:bg-paper",
  },
  outline: {
    light: "border-2 border-ink text-ink hover:bg-ink hover:text-paper",
    dark: "border-2 border-paper/70 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  },
  text: {
    light: "h-auto px-0 text-ink underline decoration-2 decoration-ink/25 underline-offset-[6px] hover:decoration-coral",
    dark: "h-auto px-0 text-paper underline decoration-2 decoration-paper/30 underline-offset-[6px] hover:decoration-coral",
  },
};

export function Button(props: ButtonProps) {
  const { variant = "primary", tone = "light", size = "md", arrow, className, children, ...rest } = props;
  const classes = cn(base, variant !== "text" && sizes[size], variant === "text" && "text-base", variants[variant][tone], className);
  const showArrow = arrow ?? variant === "text";

  const content = (
    <>
      {children}
      {showArrow ? (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={2.25}
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    // Internal routes go through next/link; mailto:, tel: and external links stay plain anchors
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
