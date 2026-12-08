import { Skeleton } from "@/components/ui/skeleton";

/** Route-level skeleton — avoid a second BrandLoader competing with the hero. */
export default function Loading() {
  return (
    <div
      className="min-h-screen bg-background"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="h-[var(--announcement-offset,0px)]" aria-hidden />
      <div className="flex h-20 items-center justify-between px-5 sm:px-6 lg:px-8">
        <Skeleton className="h-10 w-28" />
        <div className="flex gap-3">
          <Skeleton className="h-10 w-20 rounded-xl" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </div>
      <div className="relative h-[70vh] min-h-96 bg-surface-muted">
        <div className="absolute inset-0 flex items-center px-5 sm:px-8 lg:px-12">
          <div className="max-w-lg space-y-4">
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-10 w-64 sm:h-12 sm:w-80" />
            <Skeleton className="h-10 w-52 sm:w-72" />
            <Skeleton className="h-4 w-full max-w-md" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-11 w-40 rounded-xl" />
              <Skeleton className="h-11 w-32 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-12 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
