"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { navLinks, phoneHref, site } from "@/lib/site";
import { assistantsPage } from "@/lib/assistants";
import { interiorPage } from "@/lib/interior";
import { services } from "@/lib/services";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { FacetMark } from "@/components/brand/FacetMark";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [servicesOpen, setServicesOpen] = useState(false); // desktop mega-menu
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLLIElement>(null);

  // Mega-menu: close on Escape or a click outside
  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        servicesRef.current?.querySelector("button")?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [servicesOpen]);

  // Mobile menu: lock scroll, trap focus and close on Escape
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = [toggle, ...menuRef.current.querySelectorAll<HTMLElement>("a")].filter(
        Boolean,
      ) as HTMLElement[];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      toggle?.focus();
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    // Any link click navigates away, so close both menus (event delegation keeps the links plain)
    <header
      className="sticky top-0 z-40 border-b-2 border-ink bg-paper"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) {
          setOpen(false);
          setServicesOpen(false);
        }
      }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-ink focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-site flex h-16 items-center justify-between gap-3 sm:gap-8 lg:h-[4.5rem]">
        <Link
          href="/"
          className="relative z-50 flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3"
          aria-label={`${site.name} home`}
        >
          <FacetMark className="h-9 w-auto" />
          <span className="heading text-xl">{site.name}</span>
        </Link>

        <ul className="hidden flex-1 items-center gap-1 lg:flex">
          <li ref={servicesRef} className="static">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((value) => !value)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 font-semibold transition-colors hover:text-coral",
                (servicesOpen || isActive("/services")) && "text-coral",
              )}
            >
              Services
              <ChevronDown
                aria-hidden="true"
                strokeWidth={2.5}
                className={cn("h-4 w-4 transition-transform duration-200", servicesOpen && "rotate-180")}
              />
            </button>

            {/* Mega-menu: one column per registered activity */}
            <div
              id="services-menu"
              hidden={!servicesOpen}
              className="absolute inset-x-0 top-full border-b-2 border-ink bg-paper"
            >
              <div className="container-site grid grid-cols-4 gap-0 py-8">
                <div className="border-r-2 border-ink pr-8">
                  <p className="font-mono text-[0.8125rem] text-ink-soft">What we do</p>
                  <p className="heading mt-3 text-2xl">Three services, one team from start to finish.</p>
                  <Button href="/services" variant="text" className="mt-6">
                    All services
                  </Button>
                  <Link
                    href={assistantsPage.href}
                    className="group mt-6 flex items-center gap-3 border-2 border-ink bg-violet px-3 py-2.5 text-paper hover:bg-ink"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-pill bg-gold" aria-hidden="true" />
                    <span className="min-w-0 leading-tight">
                      <span className="block font-semibold">{assistantsPage.name}</span>
                      <span className="block text-[0.8125rem] text-paper/80">Meet Sana and JASS JR</span>
                    </span>
                  </Link>
                  <Link
                    href={interiorPage.href}
                    className="group mt-3 flex items-center gap-3 border-2 border-ink px-3 py-2.5 hover:bg-stone"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 bg-coral" aria-hidden="true" />
                    <span className="min-w-0 leading-tight">
                      <span className="block font-semibold group-hover:text-coral">{interiorPage.name}</span>
                      <span className="block text-[0.8125rem] text-ink-soft">Homes, offices, shops</span>
                    </span>
                  </Link>
                </div>
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={service.href}
                    className="group flex flex-col border-r-2 border-ink px-8 last:border-r-0 hover:bg-stone"
                  >
                    <span className="font-mono text-[0.8125rem] text-ink-soft">{service.code}</span>
                    <span className="heading mt-3 text-xl group-hover:text-coral">{service.name}</span>
                    <span className="mt-2 text-[0.9375rem] leading-snug text-ink-soft">{service.short}</span>
                  </Link>
                ))}
              </div>
            </div>
          </li>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "block px-3 py-2 font-semibold transition-colors hover:text-coral",
                  isActive(link.href) && "text-coral",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          {site.contact.phone ? (
            <a
              href={phoneHref}
              className="flex items-center gap-2 whitespace-nowrap font-semibold transition-colors hover:text-coral"
            >
              <Phone aria-hidden="true" strokeWidth={2.25} className="h-4 w-4 text-coral" />
              <span className="sr-only">Call us: </span>
              {site.contact.phone}
            </a>
          ) : null}
          <Button href="/contact">Start a project</Button>
        </div>

        {/* Phones: tap to call, always beside the menu button */}
        {site.contact.phone ? (
          <a
            href={phoneHref}
            className="relative z-50 ml-auto inline-flex h-12 items-center gap-1.5 whitespace-nowrap text-sm font-semibold sm:gap-2 sm:text-base lg:hidden"
            aria-label={`Call us: ${site.contact.phone}`}
          >
            <Phone aria-hidden="true" strokeWidth={2.25} className="h-4 w-4 shrink-0 text-coral sm:h-5 sm:w-5" />
            <span className="max-[22rem]:hidden">{site.contact.phone}</span>
          </a>
        ) : null}

        <button
          ref={toggleRef}
          type="button"
          className="relative z-50 -mr-2 inline-flex h-12 w-10 shrink-0 items-center justify-center sm:w-12 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X strokeWidth={2.25} className="h-7 w-7" /> : <Menu strokeWidth={2.25} className="h-7 w-7" />}
        </button>
      </nav>

      {/* Full-screen mobile menu */}
      <div
        ref={menuRef}
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-paper px-5 pb-8 pt-24 lg:hidden",
          open ? "visible" : "invisible",
        )}
        aria-hidden={!open}
        inert={!open}
      >
        <p className="font-mono text-[0.8125rem] text-ink-soft">Services</p>
        <ul className="mt-2">
          {services.map((service) => (
            <li key={service.slug} className="border-b-2 border-ink">
              <Link href={service.href} className="flex items-baseline justify-between gap-4 py-3">
                <span className="heading text-2xl">{service.name}</span>
                <span className="font-mono text-[0.75rem] text-ink-soft">{service.code}</span>
              </Link>
            </li>
          ))}
          <li className="border-b-2 border-ink">
            <Link href={assistantsPage.href} className="flex items-baseline justify-between gap-4 py-3">
              <span className="heading text-2xl">{assistantsPage.name}</span>
              <span className="font-mono text-[0.75rem] text-ink-soft">Sana · JASS JR</span>
            </Link>
          </li>
          <li className="border-b-2 border-ink">
            <Link href={interiorPage.href} className="flex items-baseline justify-between gap-4 py-3">
              <span className="heading text-2xl">{interiorPage.name}</span>
              <span className="font-mono text-[0.75rem] text-ink-soft">Homes · offices</span>
            </Link>
          </li>
        </ul>
        <ul className="mt-8">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b-2 border-ink">
              <Link href={link.href} className="display block py-3 text-4xl">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto space-y-3 pt-10">
          {site.contact.phone ? (
            <a
              href={phoneHref}
              className="flex items-center justify-center gap-2 border-2 border-ink py-3 text-lg font-semibold"
            >
              <Phone aria-hidden="true" strokeWidth={2.25} className="h-5 w-5 text-coral" />
              Call {site.contact.phone}
            </a>
          ) : null}
          <Button href="/contact" size="lg" className="w-full">
            Start a project
          </Button>
        </div>
      </div>
    </header>
  );
}
