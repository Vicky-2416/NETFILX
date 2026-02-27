export function LoadingSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 w-full rounded bg-white/10"
          style={{ width: `${90 - i * 12}%` }}
        />
      ))}
    </div>
  )
}

export function PosterSkeleton() {
  return <div className="aspect-[2/3] w-36 rounded bg-white/10 md:w-40" />
}

