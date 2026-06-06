export function Footer() {
  return (
    <footer className="border-t border-zinc-800/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-violet-500">
            <span className="text-[8px] font-bold text-white">R</span>
          </div>
          <span className="text-xs font-medium text-zinc-500">Relaymind</span>
        </div>
        <span className="text-xs text-zinc-700">For demo purposes only</span>
      </div>
    </footer>
  );
}
