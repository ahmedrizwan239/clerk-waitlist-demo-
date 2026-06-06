import { FileText, Radar, FileCheck2 } from "lucide-react";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";

const features = [
  {
    Icon: FileText,
    name: "Living briefs",
    description:
      "Syncs with Jira, Notion, and GitHub. One narrative, always current — nobody works off yesterday's doc again.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute inset-0 flex items-center justify-center opacity-30 transition-opacity duration-300 group-hover:opacity-50">
        <div className="grid w-full max-w-sm gap-2 px-8 pt-8">
          {[
            { label: "PRD v2.4", w: "w-full" },
            { label: "Sprint goals", w: "w-4/5" },
            { label: "API spec", w: "w-3/5" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="h-4 w-4 shrink-0 rounded border border-violet-500/30 bg-violet-500/10" />
              <div className={`h-3 ${item.w} rounded-full bg-violet-500/20`} />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    Icon: Radar,
    name: "Risk radar",
    description:
      "Surfaces scope creep, missing owners, and contradictions across threads before they derail your sprint.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 flex items-center justify-center opacity-30 transition-opacity duration-300 group-hover:opacity-50">
        <div className="relative h-32 w-32">
          <div className="absolute inset-0 rounded-full border border-violet-500/20" />
          <div className="absolute inset-4 rounded-full border border-violet-500/30" />
          <div className="absolute inset-8 rounded-full border border-violet-500/40" />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400" />
          <div className="absolute left-[60%] top-[30%] h-1.5 w-1.5 rounded-full bg-amber-400" />
          <div className="absolute left-[35%] top-[65%] h-1.5 w-1.5 rounded-full bg-rose-400" />
        </div>
      </div>
    ),
  },
  {
    Icon: FileCheck2,
    name: "Review-ready drafts",
    description:
      "One-click RFCs, release notes, and stakeholder updates — toned for your org, cited from source.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-3",
    background: (
      <div className="absolute inset-0 flex items-center justify-center opacity-20 transition-opacity duration-300 group-hover:opacity-40">
        <div className="flex w-full max-w-2xl gap-4 px-8 pt-6">
          {["RFC", "Release notes", "Stakeholder update"].map((label) => (
            <div
              key={label}
              className="flex-1 rounded-lg border border-violet-500/20 bg-violet-500/5 p-4"
            >
              <div className="mb-3 h-2.5 w-16 rounded-full bg-violet-500/30" />
              <div className="space-y-2">
                <div className="h-2 w-full rounded-full bg-violet-500/15" />
                <div className="h-2 w-4/5 rounded-full bg-violet-500/10" />
                <div className="h-2 w-3/5 rounded-full bg-violet-500/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export function Features() {
  return (
    <section
      className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32 lg:px-8"
      id="features"
    >
      <div className="mx-auto mb-14 max-w-lg text-center sm:mb-20">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
          Everything you need to
          <br className="hidden sm:block" /> ship with clarity
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-500 sm:text-base">
          Three tools. Zero context-switching.
        </p>
      </div>

      <BentoGrid className="auto-rows-[18rem] lg:grid-cols-3">
        {features.map((feature) => (
          <BentoCard key={feature.name} {...feature} />
        ))}
      </BentoGrid>
    </section>
  );
}
