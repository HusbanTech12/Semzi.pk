"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import SearchDialog from "@/components/SearchDialog";

export default function NotFoundSearch() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative mx-auto flex min-h-11 w-full max-w-sm items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-left text-sm text-foreground-muted transition-colors hover:border-accent/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Search className="h-4 w-4 shrink-0 text-accent-strong" aria-hidden />
        <span>Search products…</span>
      </button>
      <SearchDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
