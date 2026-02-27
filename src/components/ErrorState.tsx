export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
}: {
  title?: string
  message?: string
  onRetry?: () => void
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/40 p-4 text-white">
      <div className="text-sm font-semibold">{title}</div>
      {message ? <div className="mt-1 text-sm text-white/70">{message}</div> : null}
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded bg-white px-3 py-2 text-sm font-semibold text-black hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          Retry
        </button>
      ) : null}
    </div>
  )
}

