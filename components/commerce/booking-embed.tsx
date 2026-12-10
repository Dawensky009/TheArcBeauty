import { Phone, CalendarClock, ArrowUpRight, ShieldCheck, Mail } from "lucide-react";
import { getSettings } from "@/lib/data";
import { squareBookingUrl, squareServiceBookingUrl, squareServiceFor } from "@/lib/square-catalog";
import type { Dictionary } from "@/lib/i18n";

/**
 * Booking: Square Appointments, hosted by Square.
 *
 * The Square flow cannot be embedded reliably: Safari blocks the third-party
 * storage it needs, and our own iframe and official-widget tests both stayed
 * on a loading spinner. Square's guidance is to open the flow in a new tab, so
 * this panel explains the hand-off and opens the published booking site there.
 * Service choice, payment and confirmation all stay inside Square.
 *
 * Treatment pages pass their slug. When the treatment is not in the Square
 * snapshot yet, the panel offers the phone instead of sending the client to a
 * Square page where the service does not exist. The general /book page always
 * shows the full Square catalog.
 *
 * The URL comes from Square Dashboard, Appointments, Online Booking, Channels,
 * "Get URL". It lives in lib/square-catalog.ts, with an environment override.
 * Prepayment, deposits and the cancellation policy are configured in Square,
 * not here.
 */
export function BookingEmbed({
  dict,
  treatmentSlug,
}: {
  dict: Dictionary;
  treatmentSlug?: string;
}) {
  const bookingUrl = treatmentSlug
    ? squareServiceBookingUrl(treatmentSlug)
    : squareBookingUrl();
  const settings = getSettings();
  const isInSquare = treatmentSlug ? Boolean(squareServiceFor(treatmentSlug)) : true;

  if (bookingUrl && isInSquare) {
    return (
      <div className="rounded-card border border-line bg-cream p-6 sm:p-9">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md">
            <p className="eyebrow">{dict.booking.bookOnSquare}</p>
            <h3 className="font-display mt-3 text-2xl text-obsidian">
              {dict.treatment.bookTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-stone">
              {dict.booking.bookOnSquareBody}
            </p>
          </div>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-pill bg-gold px-7 py-4 text-xs font-medium uppercase tracking-[0.14em] text-obsidian transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-gold-bright active:scale-[0.97]"
          >
            {dict.booking.continueToSquare}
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
            className="inline-flex items-center gap-1.5 transition-colors hover:text-obsidian"
          >
            <Phone size={14} /> {settings.phone}
          </a>
        </div>
      </div>
    );
  }

  const phoneOnly = Boolean(treatmentSlug) && !isInSquare;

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
