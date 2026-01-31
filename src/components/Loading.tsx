export default function Loading() {
  return (
    <div className="flex min-h-[200px] items-center justify-center">
      <div className="flex items-center gap-3">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900" />
        <span className="text-md text-slate-600">Loading…</span>
      </div>
    </div>
  );
}
