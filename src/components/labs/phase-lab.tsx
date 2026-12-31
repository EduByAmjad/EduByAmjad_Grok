import { useMemo, useState } from "react";
import { EconPlot, Legend, type Pt, type StrokeName } from "@/components/econ-plot";
import { Eq, LabFrame, Readout, SliderField, TeachingNote } from "@/components/ui-bits";
import { num } from "@/lib/format";

type Coeff = { a: number; b: number; c: number; d: number };

const PRESETS: { id: string; label: string; coeff: Coeff }[] = [
  { id: "saddle", label: "Saddle", coeff: { a: 0.6, b: 0.4, c: 0.2, d: -0.7 } },
  { id: "node", label: "Stable node", coeff: { a: -1.1, b: 0.25, c: 0.15, d: -0.7 } },
  { id: "spiral", label: "Stable spiral", coeff: { a: -0.25, b: -1.1, c: 1, d: -0.15 } },
];

function classify(a: number, b: number, c: number, d: number) {
  const trace = a + d;
  const det = a * d - b * c;
  const disc = trace * trace - 4 * det;
  let label = "Degenerate";
  if (det < -0.02) label = "Saddle · unstable";
  else if (det > 0.02 && Math.abs(trace) < 0.05) label = "Centre";
  else if (det > 0.02 && trace < 0 && disc >= 0) label = "Stable node";
  else if (det > 0.02 && trace < 0 && disc < 0) label = "Stable spiral";
  else if (det > 0.02 && trace > 0 && disc >= 0) label = "Unstable node";
  else if (det > 0.02 && trace > 0 && disc < 0) label = "Unstable spiral";
  const lambda =
    disc >= 0
      ? `${num((trace + Math.sqrt(disc)) / 2, 2)} , ${num((trace - Math.sqrt(disc)) / 2, 2)}`
      : `${num(trace / 2, 2)} ± ${num(Math.sqrt(-disc) / 2, 2)} i`;
  return { trace, det, disc, label, lambda };
}

function path(start: Pt, coeff: Coeff, dt: number, steps: number): Pt[] {
  const points: Pt[] = [];
  let x = start.x;
  let y = start.y;
  for (let i = 0; i < steps; i += 1) {
    points.push({ x, y });
    const dx = coeff.a * x + coeff.b * y;
    const dy = coeff.c * x + coeff.d * y;
    x += dt * dx;
    y += dt * dy;
    if (!Number.isFinite(x) || Math.hypot(x, y) > 8) break;
  }
  return points;
}

const STARTS: Pt[] = [
  { x: 2.2, y: 1.4 },
  { x: -2, y: 1.6 },
  { x: 1.6, y: -1.8 },
  { x: -1.5, y: -1.2 },
  { x: 0.4, y: 2.2 },
];

const STROKES: StrokeName[] = ["forest", "ink", "gold", "forest", "ink"];

export function PhaseLab() {
  const [coeff, setCoeff] = useState<Coeff>(PRESETS[0].coeff);
  const facts = classify(coeff.a, coeff.b, coeff.c, coeff.d);
  const paths = useMemo(
    () => STARTS.map((start) => path(start, coeff, 0.06, 70)),
    [coeff],
  );

  const set = (key: keyof Coeff, value: number) => setCoeff((current) => ({ ...current, [key]: value }));

  const note =
    facts.det < 0
      ? "The eigenvalues have opposite signs, so the origin is a saddle. One direction comes home and the other leaves. A steady state you can solve for is not the same thing as a steady state the economy will sit on."
      : facts.trace < 0 && facts.det > 0 && facts.disc < 0
        ? "Eigenvalues are complex with a negative real part. Paths spiral into the origin. A displaced price and quantity can overshoot on the way back, and still be stable."
        : facts.trace < 0 && facts.det > 0
          ? "Both eigenvalues are real and negative. Every nearby path walks into the origin without rotating. The steady state is attracting."
          : facts.trace > 0 && facts.det > 0
            ? "The trace is positive and the determinant is positive, so the origin pushes paths away. Local comparative statics around this point are not a resting place."
            : "The classification is on the boundary — trace near zero or determinant near zero. Nudge a coefficient and the qualitative picture changes.";

  return (
    <LabFrame
      kicker="Mathematical economics"
      title="Does the steady state hold?"
      lede="A linear system in two states. The only equilibrium is the origin. Trace and determinant — which are the sum and product of the eigenvalues — tell you whether nearby points return, spin back, or run away. The same test sits under phase diagrams for dynamic markets."
      figure={
        <>
          <div className="mb-3 flex flex-wrap gap-2 px-1">
            {PRESETS.map((preset) => {
              const active =
                preset.coeff.a === coeff.a &&
                preset.coeff.b === coeff.b &&
                preset.coeff.c === coeff.c &&
                preset.coeff.d === coeff.d;
              return (
                <button
                  key={preset.id}
                  type="button"
                  className={`h-11 px-3 text-sm font-semibold ${
                    active ? "bg-ink text-paper" : "border border-line text-ink"
                  }`}
                  onClick={() => setCoeff(preset.coeff)}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <EconPlot
            xMin={-3}
            xMax={3}
            yMin={-3}
            yMax={3}
            xLabel="State x"
            yLabel="State y"
            ariaLabel="Phase portrait of a linear system"
            guides={[
              { axis: "x", at: 0, stroke: "muted" },
              { axis: "y", at: 0, stroke: "muted" },
            ]}
            markers={[{ x: 0, y: 0 }]}
            series={paths.map((points, index) => ({
              points,
              stroke: STROKES[index] ?? "ink",
              width: 1.75,
            }))}
          />
          <Legend items={[{ stroke: "forest", label: "Solution paths into or out of the origin" }]} />
        </>
      }
      controls={
        <>
          <SliderField label="a  (ẋ on x)" min={-1.5} max={1.5} step={0.05} value={coeff.a} display={num(coeff.a, 2)} onChange={(value) => set("a", value)} />
          <SliderField label="b  (ẋ on y)" min={-1.5} max={1.5} step={0.05} value={coeff.b} display={num(coeff.b, 2)} onChange={(value) => set("b", value)} />
          <SliderField label="c  (ẏ on x)" min={-1.5} max={1.5} step={0.05} value={coeff.c} display={num(coeff.c, 2)} onChange={(value) => set("c", value)} />
          <SliderField label="d  (ẏ on y)" min={-1.5} max={1.5} step={0.05} value={coeff.d} display={num(coeff.d, 2)} onChange={(value) => set("d", value)} />
        </>
      }
      side={
        <>
          <Eq>
            ẋ = {num(coeff.a, 2)} x + {num(coeff.b, 2)} y
            <br />
            ẏ = {num(coeff.c, 2)} x + {num(coeff.d, 2)} y
          </Eq>
          <div className="mt-3">
            <Readout
              rows={[
                { label: "Trace", value: num(facts.trace, 2) },
                { label: "Determinant", value: num(facts.det, 2) },
                { label: "Eigenvalues", value: facts.lambda },
                { label: "Type", value: facts.label },
              ]}
            />
          </div>
          <TeachingNote>{note}</TeachingNote>
        </>
      }
    />
  );
}
