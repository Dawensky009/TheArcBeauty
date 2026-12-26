"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { TreatmentCard } from "@/components/commerce/treatment-card";
import { filterTreatments } from "@/lib/treatment-search";
import { cn } from "@/lib/utils";
import type { Treatment } from "@/lib/data";
import type { Dictionary, Locale } from "@/lib/i18n";

export interface TreatmentGroup {
  key: string;
  label: string;
  intro: string | null;
  /** Optional one-line category tagline, shown above the heading. */
  tagline?: string | null;
}

/**
 * Treatments catalog with client-side search and category filters. The
 * default view stays grouped by category; filtering switches to a single
 * result grid. The toolbar sticks under the site header so the search
 * stays reachable while browsing 50+ treatments.
 */
export function TreatmentsBrowser({
  treatments,
  groups,
  locale,
  dict,
}: {
  treatments: Treatment[];
  groups: TreatmentGroup[];
  locale: Locale;
  dict: Dictionary;
}) {
  const copy = dict.catalog;
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const resultsRef = useRef<HTMLDivElement>(null);
  const chipRowRef = useRef<HTMLDivElement>(null);
  const jumpRef = useRef(false);

  const searching = query.trim().length > 0;
  const grouped = active === "all" && !searching;

  const filtered = useMemo(
    () =>
      filterTreatments(
        treatments,
        query,
        locale,
        (category) => groups.find((group) => group.key === category)?.label ?? "",
      ),
    [treatments, query, locale, groups],
  );

  const shown = useMemo(
    () =>
      active === "all"
        ? filtered
        : filtered.filter((treatment) => treatment.category === active),
    [filtered, active],
  );

  const activeGroup = groups.find((group) => group.key === active);

  const countLabel =
    shown.length === 1
      ? copy.countOne
      : copy.count.replace("{count}", String(shown.length));

  // Deep links (/treatments#advanced) open the matching category. The
  // category sections no longer carry anchor ids: they live inside this
  // client list, and the router's fragment scroll would pick the first one.
  useEffect(() => {
    const apply = () => {
      const key = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!key || !groups.some((group) => group.key === key)) return;
      jumpRef.current = true;
      setActive(key);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [groups]);

  // Align the results under the sticky toolbar after a deep link or a chip
  // choice; other filter changes only re-align when the grid moved above it.
  useEffect(() => {
    const node = resultsRef.current;
    if (!node) return;
    const jump = jumpRef.current;
    jumpRef.current = false;
    if (jump || node.getBoundingClientRect().top < 160) {
      node.scrollIntoView({ behavior: jump ? "auto" : "smooth", block: "start" });
    }
  }, [active, query]);

  // On a narrow screen the chips scroll horizontally; keep the selected
  // one visible when a deep link or a choice changes the category.
  useEffect(() => {
    const row = chipRowRef.current;
    const chip = row?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
    const rowBox = row.getBoundingClientRect();
    const chipBox = chip.getBoundingClientRect();
    row.scrollBy({
      left:
        chipBox.left -
        rowBox.left -
        (rowBox.width - chipBox.width) / 2,
      behavior: "smooth",
    });
  }, [active]);

  const onSearch = (value: string) => {
    setQuery(value);
    // A search should look across the whole catalog, not inside a chip.
    if (value && active !== "all") {
      setActive("all");
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  };

  const select = (key: string) => {
    setActive(key);
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", key === "all" ? base : `${base}#${key}`);
  };

  const reset = () => {
    setQuery("");
    setActive("all");
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  };

  return (
    <>
      <div
        role="search"
        className="sticky top-20 z-40 mb-10 rounded-card border border-line bg-cream/95 p-4 shadow-[0_20px_45px_-38px_rgba(44,27,16,0.6)] backdrop-blur-md lg:mb-14 lg:p-5"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
          <div className="relative w-full lg:w-80 lg:shrink-0">
            <Search
              size={16}
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone"
            />
            <label htmlFor="treatment-search" className="sr-only">
              {copy.searchLabel}
            </label>
            <input
              id="treatment-search"
              type="search"
              value={query}
              onChange={(event) => onSearch(event.target.value)}
              placeholder={copy.searchPlaceholder}
              autoComplete="off"
              spellCheck={false}
              className="h-11 w-full appearance-none rounded-pill border border-line bg-ivory pl-11 pr-11 text-sm text-obsidian transition-colors placeholder:text-stone-light focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={copy.clear}
                className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-stone transition-colors hover:bg-cream-deep hover:text-obsidian"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div
            ref={chipRowRef}
            role="group"
            aria-label={copy.filterLabel}
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
          >
            {[{ key: "all", label: copy.all }, ...groups].map((chip) => (
              <button
                key={chip.key}
                type="button"
                data-chip={chip.key}
                aria-pressed={active === chip.key}
                onClick={() => select(chip.key)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-pill border px-4 py-2 text-[0.68rem] uppercase tracking-[0.12em] transition-colors duration-200 active:scale-[0.97]",
                  active === chip.key
                    ? "border-gold bg-gold text-obsidian"
                    : "border-line text-stone hover:border-stone-light hover:text-obsidian",
                )}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div ref={resultsRef} className="scroll-mt-64">
        {grouped ? (
          <div className="space-y-20">
            {groups.map((group) => {
              const items = treatments.filter(
                (treatment) => treatment.category === group.key,
              );
              if (items.length === 0) return null;
              return (
                <section key={group.key} className="scroll-mt-64">
                  <div className="mb-10 border-b border-line pb-5">
                    {group.tagline && (
                      <p className="eyebrow mb-3 text-gold-ink">{group.tagline}</p>
                    )}
                    <div className="flex items-end justify-between">
                      <h2 className="font-display text-3xl md:text-4xl">
                        {group.label}
                      </h2>
                      <span className="eyebrow text-stone">
                        {String(items.length).padStart(2, "0")}
                      </span>
                    </div>
                    {group.intro && (
                      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone">
                        {group.intro}
                      </p>
                    )}
                  </div>
                  <Grid
                    items={items}
                    locale={locale}
                    dict={dict}
                  />
                </section>
              );
            })}
          </div>
        ) : (
          <>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <p aria-live="polite" className="eyebrow text-stone">
                {countLabel}
              </p>
              <button
                type="button"
                onClick={reset}
                className="cursor-pointer text-[0.7rem] uppercase tracking-[0.14em] text-gold-ink underline-offset-4 transition-colors hover:underline"
              >
                {copy.reset}
              </button>
            </div>

            {activeGroup && !searching && (
              <div className="mb-8">
                {activeGroup.tagline && (
                  <p className="eyebrow mb-3 text-gold-ink">{activeGroup.tagline}</p>
                )}
                <h2 className="font-display text-3xl md:text-4xl">
                  {activeGroup.label}
                </h2>
                {activeGroup.intro && (
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone">
                    {activeGroup.intro}
                  </p>
                )}
              </div>
            )}

            {shown.length === 0 ? (
              <div className="rounded-card border border-line bg-ivory/60 px-6 py-16 text-center">
                <p className="font-display text-2xl">{copy.noResultsTitle}</p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone">
                  {copy.noResultsBody}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-7 cursor-pointer rounded-pill bg-gold px-6 py-3 text-[0.7rem] uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-gold-bright active:scale-[0.98]"
                >
                  {copy.reset}
                </button>
              </div>
            ) : (
              <Grid items={shown} locale={locale} dict={dict} />
            )}
          </>
        )}
      </div>
    </>
  );
}

function Grid({
  items,
  locale,
  dict,
}: {
  items: Treatment[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
      {items.map((treatment, index) => (
        <Reveal key={treatment.slug} delay={(index % 4) * 0.05}>
          <TreatmentCard
            treatment={treatment}
            locale={locale}
            dict={dict}
            shape="tile"
          />
        </Reveal>
      ))}
    </div>
  );
}
