"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "video-summary", label: "Video Summary" },
  { id: "why-ddd", label: "Why DDD for AI" },
  { id: "architecture", label: "Architecture" },
  { id: "workflow", label: "AI Workflow" },
  { id: "quickstart", label: "Quickstart" },
  { id: "docs", label: "Docs & Assets" },
  { id: "faq", label: "FAQ" },
];

const summaryRows = [
  ["Video Title", "AI coding without DDD becomes difficult to maintain very quickly."],
  [
    "Main Problem",
    "Same AI, opposite outcomes across teams due to differences in code architecture.",
  ],
  [
    "DDD Definition",
    "Organize code by business domain like store sections: user, payment, order, delivery.",
  ],
  [
    "Core Elements",
    "Ubiquitous language and clear boundaries for entity, repository, and domain behavior.",
  ],
  [
    "AI Benefits",
    "Pattern reuse, smaller context scope, lower hallucination rate, better consistency.",
  ],
  [
    "Practical Tip",
    "Manually craft the first domain well, then ask AI to replicate that structure.",
  ],
];

const featureCards = [
  {
    title: "Domain Isolation",
    description:
      "Each business concept has a dedicated folder, so AI and humans only load relevant context.",
    accent: "from-fuchsia-500 to-violet-500",
  },
  {
    title: "Ubiquitous Language",
    description:
      "Business terms and code names stay aligned, reducing ambiguity and mistaken edits.",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    title: "Pattern Replication",
    description:
      "Once one domain is clean, AI can generate new domains with near-identical structure.",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    title: "Scoped Prompting",
    description:
      "You can request changes in one domain folder only, improving reliability and speed.",
    accent: "from-orange-500 to-rose-500",
  },
];

function scrollToSection(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function MarketingHomePage() {
  const [activeSection, setActiveSection] = useState<string>("overview");
  const navScrollRef = useRef<HTMLDivElement | null>(null);

  const sectionIds = useMemo(() => sections.map((section) => section.id), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.5, 0.75], rootMargin: "-20% 0px -50% 0px" },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return (
    <main className="relative min-h-screen bg-[radial-gradient(circle_at_20%_0%,#22d3ee33,transparent_30%),radial-gradient(circle_at_80%_20%,#a855f733,transparent_35%),linear-gradient(to_bottom,#0b1020,#0f172a_35%,#111827)] text-zinc-100">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-8 md:px-6 lg:grid-cols-[280px,1fr] lg:py-10">
        <aside className="lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Navigation
            </p>
            <div className="mb-3 flex gap-2">
              <button
                type="button"
                onClick={() => navScrollRef.current?.scrollBy({ top: -140, behavior: "smooth" })}
                className="rounded-md border border-white/20 px-3 py-1 text-xs hover:bg-white/10"
              >
                Up
              </button>
              <button
                type="button"
                onClick={() => navScrollRef.current?.scrollBy({ top: 140, behavior: "smooth" })}
                className="rounded-md border border-white/20 px-3 py-1 text-xs hover:bg-white/10"
              >
                Down
              </button>
            </div>
            <nav
              ref={navScrollRef}
              className="max-h-[50vh] space-y-1 overflow-y-auto pr-1 lg:max-h-[calc(100vh-12rem)]"
            >
              {sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      isActive
                        ? "bg-cyan-400/25 text-cyan-200"
                        : "text-zinc-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <section className="space-y-8">
          <div
            id="overview"
            className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur md:p-8"
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              AI x DDD Landing
            </p>
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">
              Build AI-Ready Backend Systems with
              <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-emerald-300 bg-clip-text text-transparent">
                {" "}
                Domain-Driven Design
              </span>
            </h1>
            <p className="mt-4 max-w-3xl text-base text-zinc-300 md:text-lg">
              This starter turns DDD principles into a practical Next.js foundation so your AI tools
              can generate consistent, maintainable backend code with minimal hallucination.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:scale-[1.02]"
              >
                Explore Dashboard
              </Link>
              <button
                type="button"
                onClick={() => scrollToSection("quickstart")}
                className="rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:bg-white/10"
              >
                Jump to Quickstart
              </button>
            </div>
          </div>

          <div id="video-summary" className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
            <h2 className="text-2xl font-semibold">Video Summary Table</h2>
            <p className="mt-2 text-zinc-300">
              Core insight: architecture determines whether AI coding scales or collapses.
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-white/10">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-cyan-200">Section</th>
                    <th className="px-4 py-3 font-semibold text-cyan-200">Content Summary</th>
                  </tr>
                </thead>
                <tbody>
                  {summaryRows.map(([section, content]) => (
                    <tr key={section} className="border-t border-white/10 align-top">
                      <td className="px-4 py-3 font-medium text-zinc-100">{section}</td>
                      <td className="px-4 py-3 text-zinc-300">{content}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div id="why-ddd" className="grid gap-4 md:grid-cols-2">
            {featureCards.map((card) => (
              <article
                key={card.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:bg-white/10"
              >
                <div className={`h-1 w-24 rounded-full bg-gradient-to-r ${card.accent}`} />
                <h3 className="mt-4 text-xl font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm text-zinc-300">{card.description}</p>
              </article>
            ))}
          </div>

          <div
            id="architecture"
            className="rounded-3xl border border-white/10 bg-white/5 p-6 font-mono text-sm md:p-8"
          >
            <h2 className="mb-4 font-sans text-2xl font-semibold">Reference Architecture</h2>
            <pre className="overflow-x-auto rounded-xl bg-black/30 p-4 text-cyan-100">
{`src/
  app/
    (marketing)/
    (app)/
    api/
  domains/
    user/
      domain/
      application/
      infrastructure/
    payment/
    order/
  shared/
    kernel/
  lib/
  types/`}
            </pre>
          </div>

          <div id="workflow" className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
            <h2 className="text-2xl font-semibold">AI Workflow That Stays Reliable</h2>
            <ol className="mt-4 space-y-3 text-zinc-300">
              <li>1. Create one high-quality reference domain manually (`user`).</li>
              <li>2. Ask AI to replicate the exact pattern for new domains (`payment`, `delivery`).</li>
              <li>3. Scope prompts to one domain folder plus `shared/kernel` only.</li>
              <li>4. Keep business rules in `domain` layer, not in route handlers.</li>
            </ol>
          </div>

          <div id="quickstart" className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
            <h2 className="text-2xl font-semibold">Quickstart Commands</h2>
            <pre className="mt-4 overflow-x-auto rounded-xl bg-black/30 p-4 text-sm text-emerald-200">
{`npm install
npm run dev
npm run lint`}
            </pre>
          </div>

          <div id="docs" className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
            <h2 className="text-2xl font-semibold">Documentation & Assets</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {["README.md", "MANUAL.md", "TUTORIAL.md", "QUICKSTART.md", "MARKETING.md", "SKILL.md"].map(
                (file) => (
                  <div
                    key={file}
                    className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-zinc-200"
                  >
                    {file}
                  </div>
                ),
              )}
            </div>
          </div>

          <div id="faq" className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
            <h2 className="text-2xl font-semibold">FAQ</h2>
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="font-medium text-cyan-200">Can I add more domains later?</p>
                <p className="mt-1 text-sm text-zinc-300">
                  Yes. Copy the same folder pattern and keep naming in ubiquitous language.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/20 p-4">
                <p className="font-medium text-cyan-200">Will this work with other languages?</p>
                <p className="mt-1 text-sm text-zinc-300">
                  Yes. The structure translates to Java, C#, Go, and other backend stacks.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <a
        href="https://github.com/"
        target="_blank"
        rel="noreferrer"
        className="fixed right-5 bottom-5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-fuchsia-500/40 transition hover:scale-105"
      >
        Open GitHub
      </a>
    </main>
  );
}
