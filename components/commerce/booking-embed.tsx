import { Phone, CalendarClock, ArrowUpRight, ShieldCheck, Mail, Info } from "lucide-react";
import { getSettings } from "@/lib/data";
import {
  booksyBookingUrl,
  booksyServiceBookingUrl,
  booksyServiceFor,
  type BooksyLocale,
} from "@/lib/booksy-catalog";
import type { Dictionary } from "@/lib/i18n";

/**
 * Booking: Booksy, hosted by Booksy.
 *
 * Service choice, calendar, confirmation and any payment stay inside Booksy.
 * The hand-off opens in a new tab so the website stays in the background and
 * the client can return to it. Treatment pages pass their slug so the widget
 * opens with that exact Booksy service preselected. When a treatment is not
 * in Booksy yet (still awaiting Patricia's details), the panel offers the
 * phone instead of sending the client to a catalog where the service does
 * not exist. The general /book page opens the full Booksy profile/widget.
 *
 * The mapping lives in lib/booksy-catalog.ts. Prepayment, deposits,
 * cancellation rules and payment methods are configured in Booksy Biz, not
 * in this component.
 */
export function BookingEmbed({
  dict,
  locale,
  treatmentSlug,
}: {
  dict: Dictionary;
  locale: BooksyLocale;
  treatmentSlug?: string;
}) {
  const bookingUrl = treatmentSlug
    ? booksyServiceBookingUrl(treatmentSlug, locale)
    : booksyBookingUrl(locale);
  const settings = getSettings();
  const isInBooksy = treatmentSlug ? Boolean(booksyServiceFor(treatmentSlug)) : true;

  if (bookingUrl && isInBooksy) {
    return (
      <div className="rounded-card border border-line bg-cream p-6 sm:p-9">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md">
            <p className="eyebrow">{dict.booking.bookOnBooksy}</p>
            <h3 className="font-display mt-3 text-2xl text-obsidian">
              {dict.treatment.bookTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-stone">
              {dict.booking.bookOnBooksyBody}
            </p>
            <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-stone">
              <Info size={15} className="mt-0.5 shrink-0 text-gold-ink" />
              <span>{dict.booking.accountNote}</span>
            </p>
          </div>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-pill bg-gold px-7 py-4 text-xs font-medium uppercase tracking-[0.14em] text-obsidian transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-gold-bright active:scale-[0.97]"
          >
            {dict.booking.continueToBooksy}
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 text-sm text-stone sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-gold-ink" />
            {dict.booking.secureNote}
          </span>
          <a
            href={settings.phoneHref}
            className="flex flex-wrap items-center gap-x-1.5 transition-colors hover:text-obsidian"
          >
            <Phone size={14} /> {dict.booking.preferPhone}{" "}
            <span className="font-medium text-obsidian">{settings.phone}</span>
          </a>
        </div>
      </div>
    );
  }

  const phoneOnly = Boolean(treatmentSlug) && !isInBooksy;

  return (
    <div className="rounded-card border border-line bg-cream p-8 lg:p-12">
      <CalendarClock className="text-gold-ink" size={28} />
      <h3 className="font-display mt-5 text-2xl text-obsidian">
        {phoneOnly ? dict.booking.phoneOnlyTitle : dict.booking.unavailableTitle}
      </h3>
      <p className="mt-3 max-w-md text-stone">
        {phoneOnly ? dict.booking.phoneOnlyBody : dict.booking.unavailableBody}
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <a
          href={settings.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-pill bg-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-obsidian transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-gold-bright active:scale-[0.97]"
        >
          <Phone size={15} /> {settings.phone}
        </a>
        <a
          href={`mailto:${settings.email}`}
          className="inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-obsidian ring-1 ring-inset ring-line transition-colors duration-200 hover:text-gold-ink"
        >
          <Mail size={15} /> {settings.email}
        </a>
      </div>
    </div>
  );
}
