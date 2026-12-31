import { useEffect, useId, useRef, useState } from "react";

export type Pt = { x: number; y: number };

export type StrokeName = "forest" | "ink" | "gold" | "muted";

const STROKE: Record<StrokeName, string> = {
  forest: "var(--color-forest)",
  ink: "var(--color-ink)",
  gold: "var(--color-gold)",
  muted: "var(--color-muted)",
};

export type PlotSeries = {
  points: Pt[];
  stroke: StrokeName;
  width?: number;
  dash?: string;
  label?: string;
};

export type PlotArea = {
  points: Pt[];
  fill: StrokeName;
  opacity?: number;
};

export type PlotGuide = { axis: "x" | "y"; at: number; stroke?: StrokeName };

type Props = {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xLabel: string;
  yLabel: string;
  series: PlotSeries[];
  areas?: PlotArea[];
  guides?: PlotGuide[];
  markers?: Pt[];
  ariaLabel: string;
};

function niceTick(value: number): string {
  if (!Number.isFinite(value)) return "";
  const abs = Math.abs(value);
  if (abs >= 100) return value.toFixed(0);
  if (abs >= 10) return value.toFixed(abs >= 40 ? 0 : 1);
  return value.toFixed(1);
}

function ticks(min: number, max: number, count: number): number[] {
  if (!(max > min)) return [min];
  return Array.from({ length: count }, (_, i) => min + ((max - min) * i) / (count - 1));
}

export function EconPlot({
  xMin,
  xMax,
  yMin,
  yMax,
  xLabel,
  yLabel,
  series,
  areas = [],
  guides = [],
  markers = [],
  ariaLabel,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const rawId = useId().replace(/:/g, "");
  const clipId = `plot-${rawId}`;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const measure = () => setWidth(Math.max(280, Math.round(el.clientWidth)));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const height = Math.max(240, Math.round(width * 0.62));
  const padL = width < 420 ? 40 : 52;
  const padR = 14;
  const padT = 14;
  const padB = 36;
  const innerW = Math.max(1, width - padL - padR);
  const innerH = Math.max(1, height - padT - padB);
  const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * innerW;
  const sy = (y: number) => padT + (1 - (y - yMin) / (yMax - yMin)) * innerH;

  const dOf = (pts: Pt[]) =>
    pts
      .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
      .map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`)
      .join(" ");

  const xt = ticks(xMin, xMax, width < 420 ? 4 : 5);
  const yt = ticks(yMin, yMax, 5);

  return (
    <div ref={host} className="w-full min-w-0">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={ariaLabel}
      >
        <rect x={padL} y={padT} width={innerW} height={innerH} fill="var(--color-cream)" />
        {xt.map((tick) => (
          <line
            key={`x-${tick}`}
            x1={sx(tick)}
            x2={sx(tick)}
            y1={padT}
            y2={padT + innerH}
            stroke="var(--color-line)"
          />
        ))}
        {yt.map((tick) => (
          <line
            key={`y-${tick}`}
            y1={sy(tick)}
            y2={sy(tick)}
            x1={padL}
            x2={padL + innerW}
            stroke="var(--color-line)"
          />
        ))}
        <clipPath id={clipId}>
          <rect x={padL} y={padT} width={innerW} height={innerH} />
        </clipPath>
        <g clipPath={`url(#${clipId})`}>
          {areas.map((area, index) => (
            <path
              key={`a-${index}`}
              d={`${dOf(area.points)} Z`}
              fill={STROKE[area.fill]}
              opacity={area.opacity ?? 0.18}
            />
          ))}
          {guides.map((guide, index) =>
            guide.axis === "x" ? (
              <line
                key={`g-${index}`}
                x1={sx(guide.at)}
                x2={sx(guide.at)}
                y1={padT}
                y2={padT + innerH}
                stroke={STROKE[guide.stroke ?? "muted"]}
                strokeDasharray="4 4"
              />
            ) : (
              <line
                key={`g-${index}`}
                y1={sy(guide.at)}
                y2={sy(guide.at)}
                x1={padL}
                x2={padL + innerW}
                stroke={STROKE[guide.stroke ?? "muted"]}
                strokeDasharray="4 4"
              />
            ),
          )}
          {series.map((line, index) => (
            <path
              key={`s-${index}`}
              d={dOf(line.points)}
              fill="none"
              stroke={STROKE[line.stroke]}
              strokeWidth={line.width ?? 2.25}
              strokeDasharray={line.dash}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
          {markers.map((marker, index) => (
            <circle
              key={`m-${index}`}
              cx={sx(marker.x)}
              cy={sy(marker.y)}
              r={5}
              fill="var(--color-cream)"
              stroke="var(--color-ink)"
              strokeWidth={2}
            />
          ))}
        </g>
        <line
          x1={padL}
          x2={padL + innerW}
          y1={padT + innerH}
          y2={padT + innerH}
          stroke="var(--color-ink)"
        />
        <line x1={padL} x2={padL} y1={padT} y2={padT + innerH} stroke="var(--color-ink)" />
        {xt.map((tick) => (
          <text
            key={`xt-${tick}`}
            x={sx(tick)}
            y={height - 16}
            textAnchor="middle"
            fill="var(--color-muted)"
            fontSize={12}
            fontFamily="Source Sans 3, sans-serif"
          >
            {niceTick(tick)}
          </text>
        ))}
        {yt.map((tick) => (
          <text
            key={`yt-${tick}`}
            x={padL - 8}
            y={sy(tick) + 4}
            textAnchor="end"
            fill="var(--color-muted)"
            fontSize={12}
            fontFamily="Source Sans 3, sans-serif"
          >
            {niceTick(tick)}
          </text>
        ))}
        <text
          x={padL + innerW / 2}
          y={height - 2}
          textAnchor="middle"
          fill="var(--color-ink)"
          fontSize={12}
          fontFamily="Source Sans 3, sans-serif"
        >
          {xLabel}
        </text>
        <text
          x={14}
          y={padT + innerH / 2}
          textAnchor="middle"
          fill="var(--color-ink)"
          fontSize={12}
          fontFamily="Source Sans 3, sans-serif"
          transform={`rotate(-90 14 ${padT + innerH / 2})`}
        >
          {yLabel}
        </text>
      </svg>
    </div>
  );
}

const SWATCH: Record<StrokeName, string> = {
  forest: "bg-forest",
  ink: "bg-ink",
  gold: "bg-gold",
  muted: "bg-muted",
};

export function Legend({
  items,
}: {
  items: { stroke: StrokeName; label: string }[];
}) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2 text-sm text-ink">
          <span className={`inline-block h-0.5 w-6 ${SWATCH[item.stroke]}`} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
