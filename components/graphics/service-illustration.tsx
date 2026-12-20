import type { ReactNode } from "react";

import type { ServiceId } from "@/config/services";

const C = {
  panel: "#0e2240",
  grid: "rgba(195, 202, 213, 0.09)",
  line: "#b4bfcd",
  soft: "rgba(195, 202, 213, 0.28)",
  accent: "#7fa7f5",
  white: "#eef1f5",
};

const W = 400;
const H = 300;

function Frame({ children }: { children: ReactNode }) {
  const cols = Array.from({ length: 11 }, (_, i) => 20 + i * 36);
  const rows = Array.from({ length: 8 }, (_, i) => 22 + i * 36);

  return (
    <>
      <rect width={W} height={H} fill={C.panel} />
      {cols.map((x) => (
        <line key={`c${x}`} x1={x} x2={x} y1={0} y2={H} stroke={C.grid} />
      ))}
      {rows.map((y) => (
        <line key={`r${y}`} x1={0} x2={W} y1={y} y2={y} stroke={C.grid} />
      ))}
      {children}
    </>
  );
}

function Diamond({ x, y, filled = false }: { x: number; y: number; filled?: boolean }) {
  return (
    <rect
      x={x - 5}
      y={y - 5}
      width={10}
      height={10}
      transform={`rotate(45 ${x} ${y})`}
      fill={filled ? C.accent : C.panel}
      stroke={filled ? C.accent : C.white}
      strokeWidth={1.5}
    />
  );
}

/** Strategy: a route through decision points toward a target. */
function Strategy() {
  return (
    <Frame>
      {[34, 62, 90].map((r) => (
        <circle key={r} cx={290} cy={140} r={r} fill="none" stroke={C.soft} strokeWidth={1.5} />
      ))}
      <circle cx={290} cy={140} r={10} fill={C.accent} />
      <path
        d="M 40 236 C 90 236, 100 170, 150 176 S 214 214, 250 160 S 276 146, 282 142"
        fill="none"
        stroke={C.white}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="2 7"
      />
      <Diamond x={40} y={236} />
      <Diamond x={150} y={176} />
      <Diamond x={250} y={160} />
      <path d="M 290 50 V 30 M 290 250 V 230 M 200 140 H 180 M 380 140 H 360" stroke={C.line} strokeWidth={1.5} />
    </Frame>
  );
}

/** Project management: a staggered schedule with milestones. */
function ProjectManagement() {
  const bars = [
    { x: 60, w: 110 },
    { x: 120, w: 130 },
    { x: 190, w: 100 },
    { x: 250, w: 100 },
    { x: 300, w: 70 },
  ];
  return (
    <Frame>
      {bars.map((bar, i) => {
        const y = 52 + i * 42;
        return (
          <g key={i}>
            <rect x={bar.x} y={y} width={bar.w} height={14} fill={C.soft} />
            <rect x={bar.x} y={y} width={Math.max(0, Math.min(bar.w, 250 - bar.x))} height={14} fill={C.white} />
            <Diamond x={bar.x + bar.w} y={y + 7} filled={i === bars.length - 1} />
          </g>
        );
      })}
      <line x1={250} x2={250} y1={30} y2={268} stroke={C.accent} strokeWidth={1.5} strokeDasharray="4 4" />
      <rect x={22} y={50} width={24} height={14} fill="none" stroke={C.line} />
      <rect x={22} y={92} width={24} height={14} fill="none" stroke={C.line} />
      <rect x={22} y={134} width={24} height={14} fill="none" stroke={C.line} />
      <rect x={22} y={176} width={24} height={14} fill="none" stroke={C.line} />
      <rect x={22} y={218} width={24} height={14} fill="none" stroke={C.line} />
    </Frame>
  );
}

/** Project controls: baseline against actual progress, plus variance gauges. */
function ProjectControls() {
  return (
    <Frame>
      <path d="M 40 250 H 360 M 40 250 V 40" stroke={C.soft} strokeWidth={1.5} fill="none" />
      <path d="M 40 248 C 140 248, 200 70, 360 56" fill="none" stroke={C.line} strokeWidth={2} strokeDasharray="5 4" />
      <path d="M 40 248 C 130 248, 180 130, 250 112" fill="none" stroke={C.accent} strokeWidth={3} strokeLinecap="round" />
      <circle cx={250} cy={112} r={6} fill={C.accent} />
      <line x1={250} x2={250} y1={36} y2={250} stroke={C.soft} strokeDasharray="3 4" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={290 + i * 24} y={190 - (i + 1) * 20} width={14} height={(i + 1) * 20} fill={i === 2 ? C.accent : C.soft} />
        </g>
      ))}
    </Frame>
  );
}

/** Corporate finance: growth bars with a trend line. */
function CorporateFinance() {
  const heights = [40, 62, 54, 90, 118, 150];
  return (
    <Frame>
      <line x1={36} x2={364} y1={250} y2={250} stroke={C.soft} strokeWidth={1.5} />
      {heights.map((h, i) => (
        <rect key={i} x={52 + i * 52} y={250 - h} width={30} height={h} fill={i === heights.length - 1 ? C.accent : C.soft} />
      ))}
      <polyline
        points={heights.map((h, i) => `${67 + i * 52},${240 - h - 22}`).join(" ")}
        fill="none"
        stroke={C.white}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      {heights.map((h, i) => (
        <circle key={i} cx={67 + i * 52} cy={240 - h - 22} r={4.5} fill={C.panel} stroke={C.white} strokeWidth={2} />
      ))}
    </Frame>
  );
}

/** Procurement: suppliers, a decision point and delivery. */
function Procurement() {
  return (
    <Frame>
      {[70, 140, 210].map((y) => (
        <g key={y}>
          <rect x={36} y={y - 18} width={64} height={36} fill="none" stroke={C.line} strokeWidth={1.5} />
          <line x1={46} x2={86} y1={y} y2={y} stroke={C.soft} strokeWidth={2} />
          <path d={`M 100 ${y} C 150 ${y}, 150 140, 196 140`} fill="none" stroke={C.soft} strokeWidth={1.5} />
        </g>
      ))}
      <Diamond x={210} y={140} filled />
      <path d="M 222 140 H 290" stroke={C.white} strokeWidth={2} />
      <path d="M 282 132 L 292 140 L 282 148" fill="none" stroke={C.white} strokeWidth={2} />
      <rect x={296} y={110} width={68} height={60} fill="none" stroke={C.white} strokeWidth={2} />
      <path d="M 296 128 H 364 M 330 110 V 128" stroke={C.white} strokeWidth={1.5} />
    </Frame>
  );
}

/** Operational improvement: a continuous improvement cycle around a gear. */
function OperationalImprovement() {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <Frame>
      <g transform="translate(200 150)">
        {teeth.map((a) => (
          <rect key={a} x={-9} y={-70} width={18} height={20} fill={C.soft} transform={`rotate(${a})`} />
        ))}
        <circle r={56} fill={C.panel} stroke={C.line} strokeWidth={2} />
        <circle r={20} fill="none" stroke={C.white} strokeWidth={2} />
        <circle r={96} fill="none" stroke={C.accent} strokeWidth={2.5} strokeDasharray="150 60" strokeLinecap="round" />
        <path d="M 74 -64 L 90 -66 L 84 -50" fill="none" stroke={C.accent} strokeWidth={2.5} strokeLinecap="round" />
      </g>
    </Frame>
  );
}

const illustrations: Record<ServiceId, () => ReactNode> = {
  strategy: Strategy,
  "project-management": ProjectManagement,
  "project-controls": ProjectControls,
  "corporate-finance": CorporateFinance,
  procurement: Procurement,
  "operational-improvement": OperationalImprovement,
};

/**
 * Decorative line drawing for each service line. Shapes only, no data.
 * Replace with project photography when the company has approved images.
 */
export function ServiceIllustration({ id, className = "" }: { id: ServiceId; className?: string }) {
  const Drawing = illustrations[id];

  return (
    <div aria-hidden="true" className={`service-art relative ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} focusable="false" className="block h-auto w-full font-mono">
        <Drawing />
      </svg>
    </div>
  );
}
