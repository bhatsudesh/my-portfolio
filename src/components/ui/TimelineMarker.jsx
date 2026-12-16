const Line = ({ className }) => <div className={`w-0.5 bg-white ${className}`} />;

export default function TimelineMarker({ isFirst, isLast }) {
  return (
    <div className={`flex w-12 shrink-0 flex-col items-center ${isFirst ? 'pt-4' : ''}`} aria-hidden="true">
      {!isFirst && <Line className="h-[72px]" />}
      <div className="relative z-10 size-4 shrink-0 rounded-full bg-white shadow-[0_0_0_11px_rgba(255,255,255,0.1)]" />
      {!isLast && <Line className="flex-1" />}
    </div>
  );
}
