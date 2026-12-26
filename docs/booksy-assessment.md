# Booksy assessment for The Arc Beauty Services

Date: 2026-12-16. Read-only research on Patricia's Booksy account (`businessId` 1923370) and public booking flow. No account settings were saved, no subscription was started, no booking or payment was submitted, and no site code was changed.

## Verdict

Booksy can be the live booking, payment and calendar system for the business, and the existing Next.js site can hand off to it with the official widget or service deep links. It cannot replace Square today without setup work on Patricia's side:

1. The account has no active paid plan yet (Billing shows `SUBSCRIBE` at $34.99/mo).
2. Payments are blocked until the account is verified (identity and bank onboarding).
3. Only 3 services exist in Booksy, versus 53 treatments on the site. Only "Diamond facial" overlaps an existing page, and its Booksy price and duration differ from the current site data.
4. Full prepayment is possible through Booksy's No-Show Protection "Deposits" feature, but it is not configured and cannot be enabled while the account is unverified.

Booksy is a booking, payments and client-management platform, not a website builder. The site stays on Next.js. There is no self-serve public API for catalog sync, so the site keeps its own catalog snapshot and hand-off links, as it does now for Square.

## What was verified

### Public profile and booking widget

- Public profile: `https://booksy.com/en-us/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton`
- Spanish profile: `https://booksy.com/es-us/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton`
- Categories shown: Wellness & Day Spa. Listing type shown: "Entrepreneur". Address: 166 W Yamato Rd, Boca Raton, 33431. No reviews yet.
- Public profile lists 3 services, all under "Other":
  - Diamond facial, $250.00, 1h 30min, staff Patricia, variant ID `22895725`
  - Body Scrub, $250.00, 2h, variant ID `22895726`
  - Couples Spa, $599.00, 3h, variant ID `22895727`
- Service deep link format confirmed from the profile JSON-LD:
  `https://booksy.com/en-us/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton?do=open-widget&variantId=22895725#ba_s=jld_1`
- The "Book" button opens the Booksy booking widget in an iframe (`booksy.com/widget-2024/...`).
- Live availability test for Diamond facial with Patricia:
  - Widget loaded in English and in Spanish (`language=es`), including dates, time slots, order summary and currency.
  - Slots were offered every 15 minutes from 10:00 AM to 5:30 PM on working days; Saturday and Sunday were closed.
  - The `booking_available` endpoint returned `business_booking_status: "available"`.
- After selecting a service, date and time and pressing Continue, the widget requires the client to log in or sign up (email, Google, Apple or Facebook). We stopped at that screen, so the payment and confirmation screens were not observed directly.
- The account's official website snippet (Online Booking > Your Website):
  `<script type="text/javascript" src="https://booksy.com/widget/code.js?id=1923370&country=us&lang=en"></script>`

### Booksy Biz account state (read-only)

| Area | State found |
| --- | --- |
| Subscription & Billing | $34.99/mo ($34.99 gross, 0% tax shown); only a `SUBSCRIBE` button is shown, so no paid plan is active. Trial end date was not displayed on the pages inspected. Public Booksy terms mention a 14-day free trial. |
| Payments & Checkout | Account is `NOT VERIFIED`: "Upload the necessary information to verify your account and start collecting payouts." Mobile Payments and No-Show Protection both ask to verify the account first. |
| Payment methods listed | Offline methods are available (cash, physical card terminal, check, American Express, PayPal, membership, gift card, package, Booksy Pay). Card reader and Tap to Pay are offered as new/add-on options. |
| Tax settings | Default service tax is `Tax Free`; default product tax is `5%`. Other rates present: 10%, 12%. |
| Platform fee setting | "You cover the fee" is selected (merchant covers the standard operational fee, no platform fee added for clients). This setting can be changed, but platform fee cannot apply to deposits or cancellation fees. |
| Services Setup | 3 services only, uncategorized ("Not categorized" in Biz, shown as "Other" in the widget): Diamond facial, Body Scrub, Couples Spa. None of the other 50 site treatments exist yet. |
| Online Booking | Search Visibility is ON. Reserve with Google is ACTIVE. Facebook is INACTIVE. Instagram partner option is available. Website snippet displayed. |
| Booking Settings | Automatically confirm bookings: ON. Booking window: no less than 30 minutes in advance. Future window: up to 3 months. Rescheduling: no less than 1 hour in advance. |
| Business hours | Mon to Fri 10:00 AM to 7:00 PM. Sat and Sun closed. |
| Staff | One member, Patricia, Owner, with the 3 services assigned. Weekly shifts match Mon to Fri 10:00 to 19:00, 45h/week. |
| Policies and safety | "Booking policies" text field is empty (0/500). The site's 24h cancellation, no-show and 10-minute tolerance terms are not in Booksy yet. |
| Profile | Profile completeness "Novice", 0 of 5; no cover or portfolio; no reviews. |

### Pricing and fees (Booksy public pages and in-account values)

- Subscription: $34.99/mo plus tax (in-account total shown). Public 2026 pages quote $29.99/mo for earlier plans; the live account checkout is the authority at $34.99/mo.
- Mobile Payments and Keyed In Entry: 2.69% + $0.30.
- Booksy Card Reader: 2.49% + $0.10. Tap to Pay: 2.49% + $0.20.
- Deposits, cancellation fees and stored cards are billed at the Mobile Payments rate (2.69% + $0.30). Platform fee cannot be surcharged on those.
- Payouts: next business day free; 30-minute Fast Payouts carry a 1.5% fee.
- Prepayment: Booksy's "Deposits" setting under No-Show Protection can require a percentage or fixed amount of the service price up front, including 100%. It is deducted from the total at checkout, and requires Mobile Payments enabled and account verification. Public documentation states the minimum deposit is $5 and the rule can be set per service.
- Public API: partner-only (RSA key issuance, separate sandbox and production); no self-service signup. Not usable for this account without a Booksy partnership agreement, so no automated catalog sync.

## Fit with the website

| Requirement | Booksy status |
| --- | --- |
| Hosted booking, calendar, confirmation | Available now; widget flow works in EN and ES, with auto-confirm ON. |
| 100% prepayment | Feature exists (Deposits), but blocked until verification and Mobile Payments setup, then requires a per-service deposit rule. Not active now. |
| Service catalog mirrors the 53 site treatments | Not met: only 3 Booksy services. The 50 other site treatments are missing; 2 Booksy services (Body Scrub, Couples Spa) have no page on the site. |
| Price and duration consistency | 1 overlap: site Diamond Facial is $240 / 75 min (Square snapshot); Booksy Diamond facial is $250 / 1h 30min. Needs Patricia's decision on which is current. |
| Bilingual EN/ES | Public ES profile and widget render in Spanish. The account snippet is `lang=en`; ES integration would need `lang=es` tested in the site embed. |
| Policies shown at booking | The site displays Patricia's 24h / no-show / 10-minute terms. Booksy's booking policies field is empty, so the client would not see them inside the widget until copied there. |
| Tax | Square setup had 7% tax applied to services; Booksy currently has services as Tax Free and products at 5%. Needs Patricia/accountant confirmation before going live. |
| No custom booking or payment form on the site | Preserved: all booking and payment stay inside Booksy. |
| Direct deep link per treatment | Works for services that exist in Booksy via `?do=open-widget&variantId=...`; unmapped treatments would show the existing phone fallback until Booksy services are created. |
| Site redesign or replacement | Booksy does not host the website. The Next.js site stays. |
| Automated sync of services/prices | Not available without partner API access. Maintain a local snapshot like `lib/square-catalog.ts`, or have Patricia keep Booksy and the site aligned manually. |

## Recommended path (only if Booksy is approved)

### Patricia in Booksy Biz

1. Subscribe (or confirm trial end date) and complete account and payout verification.
2. Enable Mobile Payments, then configure Deposits under No-Show Protection (for example 100% per service, or the prepayment rule Patricia chooses).
3. Confirm the service tax treatment (Tax Free versus a Florida rate) and the tax on products.
4. Paste the cancellation and no-show policy into Business Details > Policies and safety, and mirror it in the No-Show Protection rules.
5. Expand the service catalog in Booksy to match the site:
   - Confirm the correct price and duration for Diamond facial ($240 / 75 min on the site versus $250 / 1h30 in Booksy).
   - Add the remaining site treatments with validated price and duration. The same 15 treatments that lack confirmed prices or durations for Square still need Patricia's input before they can be created anywhere.
   - Categorize services so the widget groups them properly instead of "Other".
6. Profile polish is optional (cover, portfolio photos, reviews request) but improves the public marketplace page.

### Website (after approval and catalog alignment)

1. Replace the Square hand-off in `components/commerce/booking-embed.tsx` with a Booksy hand-off:
   - `/book`: Booksy profile/widget with the full current Booksy catalog.
   - Treatment pages: direct Booksy deep link only when the treatment exists in a checked-in Booksy snapshot; otherwise keep the phone fallback.
   - Spanish pages: use `es-us` links/widget parameters.
2. Add `lib/booksy-catalog.ts` with business ID, slug, service/variant IDs, prices and durations, read from Booksy (manually, since no API).
3. Update dictionaries, tests and docs; remove or leave dormant the Square modules. Do not change site prices to match Booksy without Patricia's confirmation.
4. Keep the payment widget out of the site's own forms. Use Booksy's official script or a new-tab hand-off; test whether the official iframe embed opens reliably from the production domain before choosing between the widget button and a direct link.

## Addendum: site hand-off implemented (2026-12-16)

- 39 services were added to the Booksy account and verified in Booksy Biz and on the public profile; the full report is in `docs/booksy-catalog-import.md`. The 13 blocked treatments (packages / missing durations) remain phone-only on the site.
- `lib/booksy-catalog.ts` now maps 40 site treatments (39 imported services plus the pre-existing `Diamond facial`) to their Booksy variant IDs, with EN (`en-us`) and ES (`es-us`) deep links. `components/commerce/booking-embed.tsx`, `/book` and treatment pages use the Booksy links and new tab hand-off; the hero treatment button uses the same deep link.
- `Diamond facial` is linked to the existing Booksy service, but the mismatch remains open: site $240 / 75 min vs Booksy $250 / 1h30. Neither side was changed.
- Site copy no longer mentions Square for booking and does not promise prepayment or a deposit: the Booksy account is not yet verified/paid, so Mobile Payments and Deposits are not enabled. Product and gift-card checkout remain on Square.
- Testing stopped before creating a Booksy client account, booking, or paying; availability and the final widget review are bounded by Booksy's login wall. The roll-out still needs Patricia's verification, payment/deposit setup, policy copy inside Booksy, and a decision on the Diamond Facial price/duration.

## Open questions for Patricia

1. Does she want to pay $34.99/mo for Booksy now, and is the account still in a trial?
2. Can she complete identity and bank verification so Mobile Payments and Deposits can be enabled?
3. Is Diamond Facial $240 / 75 min or $250 / 1h30?
4. What are the validated prices and durations for the 15 treatments still missing them, and can the other site treatments be added to Booksy?
5. Are services taxable in Florida? Booksy currently has them as Tax Free while the old Square setup applied 7%.
6. Is she comfortable that clients must create or sign in to a Booksy account before booking?

## Addendum: subscription paid, account requirement and embed test (2026-12-19 to 2026-12-23)

- Subscription verified 2026-12-19: Booksy Biz shows `Active`; invoice `1923370/2026/12` PAID $34.99 by credit card, issued Dec 19, 2026 for Dec 19 to Jan 19; next payment Jan 19, 2027; no overdue payments. Card on file `**** 9290` expires 12/2026, so it needs updating before the January renewal.
- Payments & Checkout still shows `Not Verified`: Stripe onboarding (identity and bank) has not been started; Mobile Payments, No-Show Protection/Deposits and Card Reader remain unavailable.
- Live booking test (2026-12-22) from the Gold Facial deep link in a fresh signed-out browser: selected 12:15 PM, clicked Continue, and reached "Get started - Create an account or log in to book and manage your appointments" with email, Google, Facebook and Apple options. No guest or skip option appeared. Stopped before entering an email or confirming; no account, booking or payment was created.
- Official Booksy widget script test (2026-12-23): `mode=dialog` only renders a "BOOK NOW" badge that redirects to the public profile; `mode=inline` embeds the older `widget-2021` iframe. Inline works in EN/ES and on mobile with CSS overrides, but needs an undocumented `variantId` append for service preselection, shows the old "Powered by Booksy" bar, keeps the same account wall and is not the maintained widget. Decision: keep the official deep-link hand-off in a new tab.
- Site copy now states that booking opens on Booksy in a new tab and requires a free Booksy account (email, Google, Apple or Facebook) to confirm, with a "Prefer to book by phone?" link next to the phone number. It still makes no prepayment or deposit promise.

## Evidence and limits

- All Booksy Biz observations come from pages rendered in Patricia's logged-in session on 2026-12-16. Settings were not modified.
- The widget test stopped at the account login wall; no client account was created and no appointment was booked. Deposit and prepayment behavior inside the client checkout is therefore based on Booksy documentation plus the account's unverified payments state, not on a completed booking.
- Fees and plan prices come from Booksy public pages and the in-account checkout; final amounts may vary with tax or plan changes.
- No credentials are stored in this repository.

## Addendum: new foot, package and men's services (2026-12-25)

- Eight new services from Patricia's new catalog were added to Booksy (two Botanical Foot Wellness & Revitalization treatments, three Packages & Programs, three Men's Services), each mapped on the website. The full table, Booksy service/variant IDs and settings are in `docs/booksy-catalog-import.md`.
- Each new service uses the `$50` fixed no-show deposit rule chosen for this batch; the No-Show Protection page now lists `Deposit · 50 USD — 37 Services`.
- The Booksy account is now verified for payments: Mobile Payments, the `$50` / `$100` / `100%` deposit rules and the aligned cancellation policy are active. The earlier "not verified" notes above describe the account state on 2026-12-16 to 2026-12-23 and are kept as history.
