import { Show, SignUpButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-zinc-800/50"
      style={{
        backgroundColor: "rgba(9,9,11,0.85)",
        backdropFilter: "blur(16px)",
      }}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-violet-500">
            <span className="text-[11px] font-bold text-white">R</span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-zinc-100">
            Relaymind
          </span>
        </Link>

        <Show when="signed-out">
          <SignUpButton mode="modal" />
        </Show>

        <Show when="signed-in">
          <UserButton />
        </Show>
      </div>
    </header>
  );
}
