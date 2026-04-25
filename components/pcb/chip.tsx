import { cn } from "@/lib/utils";

type ChipProps = {
  refDes: string;
  partName: string;
  partNumber?: string;
  pinCount?: number;
  className?: string;
};

export default function Chip({
  refDes,
  partName,
  partNumber,
  pinCount = 8,
  className,
}: ChipProps) {
  const pads = Array.from({ length: pinCount });

  return (
    <div
      className={cn(
        "group relative h-full w-full select-none",
        "border border-[color:var(--copper)]/55",
        "bg-[color:var(--bg-chip)]",
        className,
      )}
      style={{
        boxShadow:
          "inset 0 0 0 1px rgba(184, 115, 51, 0.12)," +
          " inset 0 1px 0 rgba(232, 244, 232, 0.04)," +
          " 0 0 0 1px rgba(0, 0, 0, 0.6)," +
          " 0 12px 32px -16px rgba(0, 0, 0, 0.9)",
      }}
    >
      {/* Top orientation notch */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[10px] w-8 -translate-x-1/2"
        style={{
          background: "var(--bg)",
          borderLeft: "1px solid rgba(184, 115, 51, 0.6)",
          borderRight: "1px solid rgba(184, 115, 51, 0.6)",
          borderBottom: "1px solid rgba(184, 115, 51, 0.6)",
          borderRadius: "0 0 10px 10px",
        }}
      />

      {/* Pin-1 indicator dot */}
      <div
        aria-hidden
        className="absolute left-3 top-3 h-1.5 w-1.5 rounded-full"
        style={{
          background: "var(--silk)",
          boxShadow: "0 0 6px rgba(232, 244, 232, 0.4)",
        }}
      />

      {/* Reference designator */}
      <div className="font-silk absolute left-5 top-3 text-[0.65rem] uppercase tracking-[0.25em] text-[color:var(--silk)]/80">
        {refDes}
      </div>

      {/* Part-number tag */}
      {partNumber && (
        <div className="font-silk absolute right-3 top-3 text-[0.55rem] uppercase tracking-[0.25em] text-[color:var(--solder)]/55">
          {partNumber}
        </div>
      )}

      {/* Pads — left edge */}
      <div className="pointer-events-none absolute -left-[6px] top-1/2 flex -translate-y-1/2 flex-col gap-[10px]">
        {pads.map((_, i) => (
          <div
            key={`l-${i}`}
            className="h-[6px] w-3"
            style={{
              background:
                "linear-gradient(180deg, var(--pad-bright) 0%, var(--pad) 60%, #8a7224 100%)",
              boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.5)",
            }}
          />
        ))}
      </div>

      {/* Pads — right edge */}
      <div className="pointer-events-none absolute -right-[6px] top-1/2 flex -translate-y-1/2 flex-col gap-[10px]">
        {pads.map((_, i) => (
          <div
            key={`r-${i}`}
            className="h-[6px] w-3"
            style={{
              background:
                "linear-gradient(180deg, var(--pad-bright) 0%, var(--pad) 60%, #8a7224 100%)",
              boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.5)",
            }}
          />
        ))}
      </div>

      {/* Centered silkscreen part name */}
      <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
        <span className="font-silk text-2xl uppercase tracking-[0.42em] text-[color:var(--silk)] sm:text-3xl md:text-[2.25rem]">
          {partName}
        </span>
      </div>

      {/* Bottom silkscreen specs */}
      <div className="font-silk absolute inset-x-3 bottom-2 flex items-center justify-between text-[0.55rem] uppercase tracking-[0.3em] text-[color:var(--solder)]/45">
        <span>REV 1.0</span>
        <span>— • —</span>
        <span>{refDes}-A</span>
      </div>
    </div>
  );
}
