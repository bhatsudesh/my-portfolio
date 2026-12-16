export default function AvailabilityBadge({ label }) {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap rounded-full bg-surface px-3 py-1.5 text-sm leading-[1.3] text-muted">
      <span className="relative size-1.5">
        {/* TODO: pulse speed and size are estimates. */}
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-icon motion-reduce:animate-none" />
        <span className="absolute inset-0 rounded-full bg-white" />
      </span>
      {label}
    </div>
  );
}
