"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, Phone, MapPin, ArrowUpRight, ChevronDown } from "lucide-react";
import { useCart } from "@/components/providers/cart";
import { Logo } from "@/components/ui/logo";
import { LocaleSwitch } from "./locale-switch";
import { ButtonLink } from "@/components/ui/button";
import { InstagramIcon, FacebookIcon } from "@/components/ui/social-icons";
import { getSettings } from "@/lib/data";
import { HERO_SLIDES } from "@/lib/images";
import { loc } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function MenuToggle({ open }: { open: boolean }) {
  const bar =
    "absolute left-0 h-[1.5px] w-6 bg-current transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]";
  return (
    <span className="relative block h-4 w-6" aria-hidden="true">
      <span className={cn(bar, open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[3px]")} />
      <span
        className={cn(
          "absolute left-0 top-1/2 h-[1.5px] w-6 -translate-y-1/2 bg-current transition-opacity duration-200",
          open ? "opacity-0" : "opacity-100",
        )}
      />
      <span className={cn(bar, open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-[3px]")} />
    </span>
  );
}

export type NavTreatmentGroup = {
  category: string;
  label: string;
  treatments: { slug: string; name: string }[];
};

export function Nav({
  locale,
  dict,
  phoneHref,
  treatmentGroups,
}: {
  locale: Locale;
  dict: Dictionary;
  phoneHref: string;
  treatmentGroups: NavTreatmentGroup[];
}) {
  const { count, setOpen: setCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const settings = getSettings();
  const pathname = usePathname();
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  // Light nav over the full-bleed home film, then the ink palette on scroll.
  const onDark = isHome && !scrolled && !menuOpen && !treatmentsOpen;

  const openTreatments = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setTreatmentsOpen(true);
  };
  const scheduleTreatmentsClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setTreatmentsOpen(false), 180);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setTreatmentsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTreatmentsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    { href: `/${locale}/treatments`, label: dict.nav.treatments },
    { href: `/${locale}/memberships`, label: dict.nav.memberships },
    { href: `/${locale}/shop`, label: dict.nav.shop },
    { href: `/${locale}/maison`, label: dict.nav.maison },
  ];

  return (
    <>
      <header
        onMouseLeave={scheduleTreatmentsClose}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setTreatmentsOpen(false);
          }
        }}
        className={cn(
          "sticky top-0 z-[70] border-b transition-colors duration-300",
          (scrolled || treatmentsOpen) && !menuOpen
            ? "border-line bg-cream/85 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto grid h-20 max-w-[88rem] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 lg:px-8">
          {/* left */}
          <div className="flex items-center">
            <button
              className={cn(
                "grid h-11 w-11 place-items-center transition-colors lg:hidden",
                onDark ? "text-cream hover:text-cream/70" : "text-obsidian hover:text-gold-ink",
              )}
              onClick={() => {
                setMenuOpen((v) => !v);
                setTreatmentsOpen(false);
              }}
              aria-label={menuOpen ? dict.nav.close : dict.nav.menu}
              aria-expanded={menuOpen}
            >
              <MenuToggle open={menuOpen} />
            </button>
            <ul
              className={cn(
                "hidden items-center gap-4 text-[0.7rem] uppercase tracking-[0.16em] transition-colors lg:flex xl:gap-6",
                onDark ? "text-cream/85" : "text-stone",
              )}
            >
              {links.map((l) => {
                const isTreatments = l.href === `/${locale}/treatments`;
                return (
                  <li
                    key={l.href}
                    onMouseEnter={() => {
                      if (isTreatments) openTreatments();
                      else setTreatmentsOpen(false);
                    }}
                  >
                    <Link
                      href={l.href}
                      onFocus={isTreatments ? openTreatments : undefined}
                      aria-haspopup={isTreatments ? "true" : undefined}
                      aria-expanded={isTreatments ? treatmentsOpen : undefined}
                      aria-controls={isTreatments ? "treatments-menu" : undefined}
                      className={cn(
                        "link-underline inline-flex items-center gap-1 pb-0.5 transition-colors duration-200",
                        onDark ? "hover:text-cream" : "hover:text-obsidian",
                      )}
                    >
                      {l.label}
                      {isTreatments && (
                        <ChevronDown
                          size={12}
                          aria-hidden="true"
                          className={cn(
                            "transition-transform duration-200",
                            treatmentsOpen && "rotate-180",
                          )}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* center */}
          <div className="flex justify-center">
            <Logo locale={locale} light={onDark} />
          </div>

          {/* right */}
          <div
            className={cn(
              "flex items-center justify-end gap-3 transition-opacity duration-200 sm:gap-4",
              menuOpen && "max-lg:pointer-events-none max-lg:opacity-0",
            )}
          >
            <LocaleSwitch locale={locale} light={onDark} className="hidden sm:flex" />
            <a
              href={phoneHref}
              aria-label={`${dict.nav.book} · ${settings.phone}`}
              title={settings.phone}
              className={cn(
                "grid h-11 w-11 place-items-center transition-colors",
                onDark ? "text-cream/85 hover:text-cream" : "text-stone hover:text-gold-ink",
              )}
            >
              <Phone size={17} />
            </a>
            <button
              onClick={() => setCartOpen(true)}
              aria-label={`${dict.nav.cart} (${count})`}
              className={cn(
                "relative grid h-11 w-11 place-items-center transition-colors",
                onDark ? "text-cream hover:text-cream/70" : "text-obsidian hover:text-gold-ink",
              )}
            >
              <ShoppingBag size={18} />
              {count > 0 && (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-obsidian">
                  {count}
                </span>
              )}
            </button>
            <ButtonLink
              href={`/${locale}/book`}
              size="md"
              variant="primary"
              className="hidden lg:inline-flex"
            >
              {dict.nav.book}
            </ButtonLink>
          </div>
        </nav>

        {treatmentsOpen && (
          <div
            id="treatments-menu"
            className="absolute inset-x-0 top-full hidden border-b border-line bg-cream shadow-[0_30px_60px_-40px_rgba(44,27,16,0.45)] lg:block"
          >
            <div className="mx-auto max-h-[calc(100vh-6rem)] max-w-[88rem] overflow-y-auto px-5 pb-7 pt-5 lg:px-8">
              <div className="flex items-end justify-between gap-6 border-b border-line pb-4">
                <p className="font-display text-2xl text-obsidian">{dict.nav.treatments}</p>
                <Link
                  href={`/${locale}/treatments`}
                  onClick={() => setTreatmentsOpen(false)}
                  className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.14em] text-gold-ink transition-opacity hover:opacity-80"
                >
                  {dict.treatment.viewAll} <ArrowUpRight size={14} />
                </Link>
              </div>
              <div className="mt-5 columns-3 gap-8 xl:columns-4">
                {treatmentGroups.map((group) => (
                  <div key={group.category} className="mb-5 break-inside-avoid">
                    <Link
                      href={`/${locale}/treatments#${group.category}`}
                      onClick={() => setTreatmentsOpen(false)}
                      className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-obsidian transition-colors hover:text-gold-ink"
                    >
                      {group.label}
                    </Link>
                    <ul className="mt-2 space-y-1.5">
                      {group.treatments.map((treatment) => (
                        <li key={treatment.slug}>
                          <Link
                            href={`/${locale}/treatments/${treatment.slug}`}
                            onClick={() => setTreatmentsOpen(false)}
                            className="block text-[0.82rem] leading-snug text-stone transition-colors hover:text-gold-ink"
                          >
                            {treatment.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] overflow-y-auto bg-cream-deep lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="halo-gold pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem]" />

            <div className="relative flex min-h-full flex-col px-7 pb-10 pt-24">
              <nav className="flex flex-col">
                {links.map((l, i) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-line py-4"
                    style={{
                      animation: `reveal-up 0.5s ${0.05 * i + 0.08}s both cubic-bezier(0.23,1,0.32,1)`,
                    }}
                  >
                    <span className="font-mono text-xs text-gold-ink">
                      0{i + 1}
                    </span>
                    <span className="font-display flex-1 text-4xl text-obsidian transition-colors duration-200 group-hover:text-gold-ink">
                      {l.label}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-stone-light opacity-0 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                ))}
              </nav>

              {/* featured image (taller screens) */}
              <div
                className="relative mt-6 hidden aspect-[16/10] overflow-hidden rounded-card [@media(min-height:760px)]:block"
                style={{ animation: "reveal-up 0.5s 0.32s both cubic-bezier(0.23,1,0.32,1)" }}
              >
                <Image
                  src={HERO_SLIDES[1]}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 to-transparent" />
                <span className="font-display absolute bottom-4 left-5 text-2xl text-cream">
                  {loc(settings.tagline, locale)}
                </span>
              </div>

              {/* footer */}
              <div className="mt-auto pt-8">
                <ButtonLink
                  href={`/${locale}/book`}
                  onClick={() => setMenuOpen(false)}
                  className="w-full"
                  size="lg"
                >
                  {dict.nav.book}
                </ButtonLink>

                <div className="mt-7 space-y-3 text-sm text-stone">
                  <a
                    href={phoneHref}
                    className="flex items-center gap-3 transition-colors hover:text-gold-ink"
                  >
                    <Phone size={15} className="text-gold-ink" /> {settings.phone}
                  </a>
                  <a
                    href={settings.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 transition-colors hover:text-gold-ink"
                  >
                    <MapPin size={15} className="text-gold-ink" /> {settings.address}
                  </a>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-6">
                  <div className="flex items-center gap-3">
                    <a
                      href={settings.social.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-line text-obsidian transition-colors hover:text-gold-ink"
                    >
                      <InstagramIcon size={16} />
                    </a>
                    <a
                      href={settings.social.facebook}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-line text-obsidian transition-colors hover:text-gold-ink"
                    >
                      <FacebookIcon size={16} />
                    </a>
                  </div>
                  <LocaleSwitch locale={locale} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
