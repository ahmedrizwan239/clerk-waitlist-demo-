import { Sparkles } from "lucide-react";
import { Show, Waitlist } from "@clerk/nextjs";
import Link from "next/link";
import { WarpBackground } from "@/components/ui/warp-background";
import { RainbowButton } from "@/components/ui/rainbow-button";
import EnterAppButton from "./ui/enter-app-button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Ambient light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="glow absolute -left-32 -top-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[140px]" />
        <div
          className="glow absolute -right-20 top-0 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[120px]"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Globe background */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden
      >
        <div className="relative h-[600px] w-[600px] opacity-35 md:h-[700px] md:w-[700px] lg:h-[800px] lg:w-[800px]">
          <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-surface/80" />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pb-20 pt-16 sm:px-6 md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:pb-28 md:pt-24 lg:gap-20 lg:px-8">
        {/* Copy */}
        <div className="flex max-w-xl flex-col">
          <div className="fade-up mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-3 py-1">
            <Sparkles className="h-3 w-3 text-violet-400" />
            <span className="text-[11px] font-medium uppercase tracking-widest text-violet-300/90">
              Early access &middot; Q2 2026
            </span>
          </div>

          <h1
            className="fade-up text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white"
            style={{ animationDelay: "0.1s" }}
          >
            Turn messy docs
            <br />
            into{" "}
            <span className="bg-linear-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
              decisions
            </span>
          </h1>

          <p
            className="fade-up mt-5 text-base leading-relaxed text-zinc-400 sm:text-[17px] sm:leading-[1.7]"
            style={{ animationDelay: "0.2s" }}
          >
            Relaymind reads your specs, tickets, and wikis — then drafts
            updates, surfaces risks, and keeps every team aligned. Built for PMs
            and eng leads who are done with copy-paste chaos.
          </p>

          <div
            className="fade-up mt-8 flex items-center gap-3 text-[13px] text-zinc-500"
            style={{ animationDelay: "0.3s" }}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            No spam. One email when we open the beta.
          </div>
        </div>

        {/* Waitlist */}

        <Show when="signed-out">
          <Waitlist />
        </Show>

        <Show when="signed-in">
          <EnterAppButton />
        </Show>
      </div>
    </section>
  );
}
