import type { CSSProperties } from "react";
import Chip from "./chip";

const REG_MARKS: Array<[number, number]> = [
  [40, 40],
  [1160, 40],
  [40, 760],
  [1160, 760],
];

const SIDE_STUBS = [
  { x1: 60, x2: 20, y: 180 },
  { x1: 60, x2: 20, y: 260 },
  { x1: 60, x2: 20, y: 540 },
  { x1: 60, x2: 20, y: 620 },
  { x1: 1140, x2: 1180, y: 180 },
  { x1: 1140, x2: 1180, y: 260 },
  { x1: 1140, x2: 1180, y: 540 },
  { x1: 1140, x2: 1180, y: 620 },
];

const MOBILE_CHIPS = [
  { refDes: "U1", partName: "ABOUT", partNumber: "MCU-CORE" },
  { refDes: "U2", partName: "PROJECTS", partNumber: "MEM-ARRAY" },
  { refDes: "U3", partName: "SKILLS", partNumber: "LOGIC-LIB" },
  { refDes: "U4", partName: "CONTACT", partNumber: "IO-PORT" },
];

function delay(ms: number): CSSProperties {
  return { ["--d" as never]: `${ms}ms` } as CSSProperties;
}

function ChipSlot({
  children,
  style,
}: {
  children: React.ReactNode;
  style: CSSProperties;
}) {
  return (
    <div className="absolute" style={style}>
      {children}
    </div>
  );
}

export default function Schematic() {
  return (
    <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-10 md:py-14">
      {/* Header silkscreen */}
      <div className="font-silk mb-10 flex items-baseline justify-between gap-6 text-[0.65rem] uppercase tracking-[0.35em] text-[color:var(--silk)]/65 md:mb-14 md:text-xs">
        <span>AHMED VIRK / PORTFOLIO BOARD</span>
        <span className="hidden text-[color:var(--solder)]/55 sm:inline">
          PRINCETON CS &apos;28
        </span>
        <span>REV 1.0</span>
      </div>

      {/* Desktop schematic — 2x2 chip layout with copper traces */}
      <div className="relative hidden aspect-[3/2] w-full md:block">
        {/* Outer board outline */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-1 border border-[color:var(--copper)]/25"
          style={{ borderRadius: 4 }}
        />

        {/* Trace SVG (behind chips) */}
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <filter
              id="copperGlow"
              x="-15%"
              y="-15%"
              width="130%"
              height="130%"
            >
              <feGaussianBlur stdDeviation="1.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Central H-bus connecting U1↔U2 and U3↔U4 through a vertical spine */}
          <g
            stroke="var(--copper)"
            strokeWidth={3}
            fill="none"
            filter="url(#copperGlow)"
          >
            <line
              x1={540}
              y1={220}
              x2={660}
              y2={220}
              pathLength={1}
              className="trace"
              style={delay(280)}
            />
            <line
              x1={540}
              y1={580}
              x2={660}
              y2={580}
              pathLength={1}
              className="trace"
              style={delay(420)}
            />
            <line
              x1={600}
              y1={220}
              x2={600}
              y2={580}
              pathLength={1}
              className="trace"
              style={delay(560)}
            />
          </g>

          {/* Outer ring traces — top edge connecting U1↕U2, bottom edge U3↕U4 */}
          <g
            stroke="var(--copper)"
            strokeWidth={2}
            strokeOpacity={0.75}
            fill="none"
          >
            <path
              d="M 300 80 L 300 40 L 900 40 L 900 80"
              pathLength={1}
              className="trace"
              style={delay(820)}
            />
            <path
              d="M 300 720 L 300 760 L 900 760 L 900 720"
              pathLength={1}
              className="trace"
              style={delay(960)}
            />
          </g>

          {/* Side edge stubs */}
          <g
            stroke="var(--copper)"
            strokeWidth={1.5}
            strokeOpacity={0.55}
            fill="none"
          >
            {SIDE_STUBS.map((s, i) => (
              <line
                key={`stub-${i}`}
                x1={s.x1}
                y1={s.y}
                x2={s.x2}
                y2={s.y}
                pathLength={1}
                className="trace"
                style={delay(1080 + i * 40)}
              />
            ))}
          </g>

          {/* Vias along the spine */}
          <g>
            <circle
              cx={600}
              cy={220}
              r={5}
              fill="var(--pad)"
              stroke="var(--copper)"
              strokeWidth={1.5}
              className="via-anim"
              style={delay(720)}
            />
            <circle
              cx={600}
              cy={580}
              r={5}
              fill="var(--pad)"
              stroke="var(--copper)"
              strokeWidth={1.5}
              className="via-anim"
              style={delay(880)}
            />
          </g>

          {/* Outer-ring corner vias */}
          <g>
            {[
              [300, 40],
              [900, 40],
              [300, 760],
              [900, 760],
            ].map(([cx, cy], i) => (
              <circle
                key={`ring-via-${i}`}
                cx={cx}
                cy={cy}
                r={3.5}
                fill="var(--pad)"
                stroke="var(--copper)"
                strokeWidth={1}
                className="via-anim"
                style={delay(1100 + i * 60)}
              />
            ))}
          </g>

          {/* Center test point TP1 */}
          <g className="via-anim" style={delay(1400)}>
            <circle
              cx={600}
              cy={400}
              r={16}
              fill="none"
              stroke="var(--copper)"
              strokeWidth={1.2}
            />
            <circle
              cx={600}
              cy={400}
              r={7}
              fill="var(--pad)"
              stroke="var(--copper)"
              strokeWidth={1}
            />
          </g>

          {/* Net labels (silkscreen text on traces) */}
          <g
            fill="var(--silk)"
            fillOpacity={0.55}
            fontFamily="var(--font-share-tech-mono), ui-monospace, monospace"
            fontSize={11}
            letterSpacing={2}
          >
            <text x={600} y={210} textAnchor="middle">
              DATA
            </text>
            <text x={600} y={600} textAnchor="middle">
              CTRL
            </text>
            <text x={600} y={438} textAnchor="middle" fillOpacity={0.45}>
              TP1
            </text>
            <text x={600} y={32} textAnchor="middle" fillOpacity={0.45}>
              VBUS_TOP
            </text>
            <text x={600} y={784} textAnchor="middle" fillOpacity={0.45}>
              VBUS_BOT
            </text>
            <text x={40} y={28} fillOpacity={0.4}>
              FID-1
            </text>
            <text x={1160} y={28} textAnchor="end" fillOpacity={0.4}>
              FID-2
            </text>
            <text x={40} y={788} fillOpacity={0.4}>
              FID-3
            </text>
            <text x={1160} y={788} textAnchor="end" fillOpacity={0.4}>
              FID-4
            </text>
          </g>

          {/* Corner registration / fiducial marks */}
          <g
            stroke="var(--silk)"
            strokeOpacity={0.4}
            strokeWidth={1}
            fill="none"
          >
            {REG_MARKS.map(([cx, cy], i) => (
              <g key={`reg-${cx}-${cy}`} className="via-anim" style={delay(1500 + i * 50)}>
                <circle cx={cx} cy={cy} r={6} />
                <line x1={cx - 10} y1={cy} x2={cx + 10} y2={cy} />
                <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} />
              </g>
            ))}
          </g>
        </svg>

        {/* Chip slots — positioned in viewBox-aligned percentages */}
        <ChipSlot
          style={{ left: "5%", top: "10%", width: "40%", height: "35%" }}
        >
          <Chip refDes="U1" partName="ABOUT" partNumber="MCU-CORE" />
        </ChipSlot>
        <ChipSlot
          style={{ right: "5%", top: "10%", width: "40%", height: "35%" }}
        >
          <Chip refDes="U2" partName="PROJECTS" partNumber="MEM-ARRAY" />
        </ChipSlot>
        <ChipSlot
          style={{ left: "5%", bottom: "10%", width: "40%", height: "35%" }}
        >
          <Chip refDes="U3" partName="SKILLS" partNumber="LOGIC-LIB" />
        </ChipSlot>
        <ChipSlot
          style={{ right: "5%", bottom: "10%", width: "40%", height: "35%" }}
        >
          <Chip refDes="U4" partName="CONTACT" partNumber="IO-PORT" />
        </ChipSlot>
      </div>

      {/* Mobile schematic — vertical stack with bus traces between chips */}
      <div className="flex flex-col items-stretch md:hidden">
        {MOBILE_CHIPS.map((c, i, arr) => (
          <div key={c.refDes}>
            <div className="h-44">
              <Chip {...c} />
            </div>
            {i < arr.length - 1 && (
              <div
                className="flex justify-center py-1"
                aria-hidden
              >
                <div
                  className="h-12 w-[2px]"
                  style={{
                    background: "var(--copper)",
                    boxShadow: "0 0 6px rgba(184,115,51,0.5)",
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Title block */}
      <div className="mt-12 ml-auto w-fit max-w-full border border-[color:var(--copper)]/40 bg-[color:var(--bg-elev)]/70 px-5 py-3 backdrop-blur-[1px] md:mt-16">
        <div className="font-silk grid grid-cols-[auto_1fr] gap-x-8 gap-y-1 text-[0.6rem] uppercase tracking-[0.25em] text-[color:var(--silk)]/75 md:text-[0.65rem]">
          <span className="text-[color:var(--solder)]/55">Title</span>
          <span>Personal Portfolio</span>
          <span className="text-[color:var(--solder)]/55">Author</span>
          <span>Ahmed Virk</span>
          <span className="text-[color:var(--solder)]/55">Sheet</span>
          <span>1 / 1</span>
          <span className="text-[color:var(--solder)]/55">Date</span>
          <span>2026.04.25</span>
        </div>
      </div>
    </div>
  );
}
