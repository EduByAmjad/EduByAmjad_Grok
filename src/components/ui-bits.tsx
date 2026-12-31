import { useId, type ReactNode } from "react";

export function SliderField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  display: string;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        <span className="font-display text-xl tabular-nums text-ink">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export function Readout({
  rows,
}: {
  rows: { label: string; value: string }[];
}) {
  return (
    <dl>
      {rows.map((row) => (
        <div key={row.label} className="border-b border-line py-2.5 last:border-b-0">
          <dt className="text-sm text-muted">{row.label}</dt>
          <dd className="font-display text-2xl leading-tight tabular-nums text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LabFrame({
  kicker,
  title,
  lede,
  controls,
  figure,
  side,
}: {
  kicker: string;
  title: string;
  lede: string;
  controls: ReactNode;
  figure: ReactNode;
  side: ReactNode;
}) {
  return (
    <article>
      <p className="text-xs font-semibold uppercase tracking-widest text-forest">{kicker}</p>
      <h2 className="mt-1 font-display text-3xl font-semibold text-balance text-ink sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-3xl text-pretty leading-normal text-muted">{lede}</p>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <div className="border border-line bg-cream px-2 py-3 sm:px-3">{figure}</div>
          <div className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">{controls}</div>
        </div>
        <aside className="min-w-0 border border-line bg-cream p-4">{side}</aside>
      </div>
    </article>
  );
}

export function TeachingNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 border-l-2 border-forest pl-3 text-sm leading-normal text-ink">{children}</p>
  );
}

export function Eq({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-sm tabular-nums text-ink">{children}</p>;
}
