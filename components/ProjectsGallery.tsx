"use client";

import { useMemo, useState } from "react";

type Project = {
  title: string;
  short: string;
  long: string;
  tags: string[];
  href: string;
};

const projects: Project[] = [
  {
    title: "NY Fed Yield Curve Recession Model",
    short:
      "Replicated the NY Fed's probit recession forecast using logistic regression on the 10Y–3M Treasury spread (FRED, 1970–2026).",
    long:
      "Replicated the NY Fed's probit recession forecast by fitting a logistic regression on the 10Y–3M Treasury spread (FRED, 1970–2026). Recovered a ~0.45 yield-spread odds ratio matching the published estimate, and flagged elevated 25–43% recession probabilities during the 2022–2024 inversion despite no NBER recession materializing.",
    tags: ["Python", "scikit-learn", "statsmodels", "FRED"],
    href: "https://github.com/annabashlakova/ECON3916-Statistical-Machine-Learning/tree/main/Lab%2017",
  },
  {
    title: "HR Economics Data Wrangling Pipeline",
    short:
      "Built a regression-ready pipeline on a messy HR dataset using MAR-aware imputation, dummy variable trap fixes, and target encoding.",
    long:
      "Built a regression-ready pipeline on a chaotic HR economics dataset. Audited missingness with missingno, applied MAR-aware imputation (instead of blind listwise deletion), resolved the dummy variable trap via drop_first, and compressed high-cardinality geography with target encoding — producing stable OLS estimates validated through statsmodels.",
    tags: ["Python", "pandas", "statsmodels", "category_encoders"],
    href: "https://github.com/annabashlakova/ECON3916-Statistical-Machine-Learning/tree/main/Lab%2011",
  },
  {
    title: "Architecture of Bias: Sampling & A/B Integrity",
    short:
      "Used the Titanic dataset to contrast simple random vs. stratified sampling and ran Chi-Square SRM audits on A/B tests.",
    long:
      "Using the Titanic dataset, contrasted simple random vs. stratified sampling to show how stratification eliminates covariate shift in finite samples, then ran Chi-Square Sample Ratio Mismatch audits on A/B tests. Demonstrated that SRM is an engineering-failure signal: any downstream causal inference is invalid until it is resolved.",
    tags: ["Python", "pandas", "scipy", "scikit-learn"],
    href: "https://github.com/annabashlakova/ECON3916-Statistical-Machine-Learning/tree/main/Lab%206",
  },
];

export function ProjectsGallery() {
  // Filter logic: `activeTag` is either "All" (show everything) or a specific tag.
  // On each render we derive `visible` by keeping projects whose `tags` array
  // includes the active tag. We use `useMemo` so the filtered list only
  // recomputes when the selection actually changes, and we render every card
  // unconditionally — cards that don't match get `hidden` toggled on, which
  // lets CSS handle the show/hide without unmounting (smoother transitions).
  const [activeTag, setActiveTag] = useState<string>("All");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const isVisible = (p: Project) =>
    activeTag === "All" || p.tags.includes(activeTag);

  return (
    <div>
      {/* Filter buttons */}
      <div className="mt-6 flex flex-wrap gap-2">
        {allTags.map((tag) => {
          const active = tag === activeTag;
          return (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={
                "rounded-full border px-3 py-1 font-mono text-xs transition " +
                (active
                  ? "border-rose-400 bg-rose-50 text-rose-600 dark:border-rose-400/60 dark:bg-rose-500/10 dark:text-rose-300"
                  : "border-neutral-200 text-neutral-600 hover:border-rose-300 hover:text-rose-500 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-rose-400/40 dark:hover:text-rose-300")
              }
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Cards grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => {
          const visible = isVisible(p);
          return (
            <div
              key={p.title}
              aria-hidden={!visible}
              className={
                "group flex h-full flex-col " +
                (visible ? "" : "pointer-events-none hidden")
              }
            >
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                tabIndex={visible ? 0 : -1}
                className={
                  "relative flex h-full flex-col rounded-2xl border border-neutral-200 bg-white/60 p-5 backdrop-blur " +
                  "transition-all duration-300 ease-out " +
                  "hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg hover:shadow-rose-200/40 " +
                  "dark:border-neutral-800 dark:bg-neutral-900/40 dark:hover:border-rose-400/60 dark:hover:shadow-rose-500/10"
                }
              >
                <h3 className="text-lg font-semibold leading-snug text-stone-700 dark:text-neutral-100">
                  {p.title}
                </h3>

                {/* Description: short + long rendered in the same grid cell so
                    the container sizes to the longer of the two. Crossfade
                    between them on hover — no absolute positioning, so nothing
                    can overflow onto the tags below. */}
                <div className="mt-2 grid flex-1">
                  <p className="col-start-1 row-start-1 text-sm leading-relaxed text-neutral-600 transition-opacity duration-300 group-hover:opacity-0 dark:text-neutral-400">
                    {p.short}
                  </p>
                  <p className="pointer-events-none col-start-1 row-start-1 text-sm leading-relaxed text-neutral-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-neutral-300">
                    {p.long}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 transition-opacity duration-300 group-hover:opacity-0">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-rose-50 px-2 py-0.5 font-mono text-[11px] text-rose-600 dark:bg-rose-500/10 dark:text-rose-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>

              {/* Lives outside the card so the long description can never overlap it */}
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                tabIndex={visible ? 0 : -1}
                className="mt-3 self-start font-mono text-xs text-rose-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-rose-300"
              >
                view repo →
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
