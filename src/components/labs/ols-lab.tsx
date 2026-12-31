import { useMemo, useState } from "react";
import { EconPlot, Legend, type Pt } from "@/components/econ-plot";
import { Eq, LabFrame, Readout, TeachingNote } from "@/components/ui-bits";
import { num, signed } from "@/lib/format";

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rng: () => number) {
  let u = 0;
  let v = 0;
  while (u === 0) u = rng();
  while (v === 0) v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function draw(seed: number, hetero: boolean): Pt[] {
  const rng = mulberry32(seed);
  const points: Pt[] = [];
  for (let i = 0; i < 30; i += 1) {
    const x = 1 + rng() * 9;
    const shock = gaussian(rng);
    const scale = hetero ? 0.3 + 0.32 * x : 1.2;
    points.push({ x, y: 2.2 + 1.35 * x + shock * scale });
  }
  return points;
}

function fit(points: Pt[]) {
  const n = points.length;
  let sx = 0;
  let sy = 0;
  let sxx = 0;
  let sxy = 0;
  for (const point of points) {
    sx += point.x;
    sy += point.y;
    sxx += point.x * point.x;
    sxy += point.x * point.y;
  }
  const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  const intercept = (sy - slope * sx) / n;
  const mean = sy / n;
  let sst = 0;
  let sse = 0;
  const residuals: Pt[] = [];
  const sq: number[] = [];
  const xs: number[] = [];
  for (const point of points) {
    const fitted = intercept + slope * point.x;
    const error = point.y - fitted;
    sst += (point.y - mean) ** 2;
    sse += error * error;
    residuals.push({ x: point.x, y: error });
    sq.push(error * error);
    xs.push(point.x);
  }
  const r2 = sst > 0 ? 1 - sse / sst : 0;
  const correlation = correlate(xs, sq);
  return { intercept, slope, r2, residuals, correlation };
}

function correlate(xs: number[], ys: number[]) {
  const n = xs.length;
  const mx = xs.reduce((sum, value) => sum + value, 0) / n;
  const my = ys.reduce((sum, value) => sum + value, 0) / n;
  let nume = 0;
  let dx = 0;
  let dy = 0;
  for (let i = 0; i < n; i += 1) {
    const vx = xs[i] - mx;
    const vy = ys[i] - my;
    nume += vx * vy;
    dx += vx * vx;
    dy += vy * vy;
  }
  if (dx === 0 || dy === 0) return 0;
  return nume / Math.sqrt(dx * dy);
}

export function OlsLab() {
  const [seed, setSeed] = useState(7);
  const [hetero, setHetero] = useState(false);
  const points = useMemo(() => draw(seed, hetero), [seed, hetero]);
  const model = useMemo(() => fit(points), [points]);

  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const xMin = Math.min(...xs) - 0.4;
  const xMax = Math.max(...xs) + 0.4;
  const yMin = Math.min(...ys, model.intercept + model.slope * xMin) - 1;
  const yMax = Math.max(...ys, model.intercept + model.slope * xMax) + 1;
  const residuals = model.residuals.map((point) => point.y);
  const rMax = Math.max(1.5, ...residuals.map((value) => Math.abs(value))) * 1.2;

  const fan = Math.abs(model.correlation) > 0.35;
  const note = hetero
    ? fan
      ? `The shocks were drawn with a spread that grows in x. Squared residuals move with x (correlation ${num(model.correlation, 2)}). The line can still be the right conditional mean, but a single residual variance is the wrong picture — classical standard errors will misstate precision.`
      : "Heteroskedastic shocks were drawn, but this particular sample does not show a strong fan. Draw again. Pattern-spotting needs more than one picture."
    : fan
      ? "Shocks were homoskedastic, yet this draw still looks a little fanned. That is sampling noise. Toggle the heteroskedastic world and the fan should become the rule, not the exception."
      : `Residuals are scattered without a clear fan (correlation of e² with x is ${num(model.correlation, 2)}). That is what a constant variance looks like. The line explains ${num(model.r2 * 100, 0)}% of the sample variance.`;

  return (
    <LabFrame
      kicker="Econometrics"
      title="The line, then the leftovers"
      lede="Thirty observations from y = 2.2 + 1.35x plus noise. Ordinary least squares does not know those numbers. It only sees the cloud. Compare a constant error spread with one that widens as x grows — the textbook picture of heteroskedasticity."
      figure={
        <div className="grid gap-4">
          <div>
            <EconPlot
              xMin={xMin}
              xMax={xMax}
              yMin={yMin}
              yMax={yMax}
              xLabel="x"
              yLabel="y"
              ariaLabel="Scatter plot with the OLS fit"
              series={[
                {
                  stroke: "forest",
                  points: [
                    { x: xMin, y: model.intercept + model.slope * xMin },
                    { x: xMax, y: model.intercept + model.slope * xMax },
                  ],
                },
              ]}
              markers={points}
            />
            <Legend items={[{ stroke: "forest", label: "OLS fit" }]} />
          </div>
          <div>
            <EconPlot
              xMin={xMin}
              xMax={xMax}
              yMin={-rMax}
              yMax={rMax}
              xLabel="x"
              yLabel="Residual"
              ariaLabel="Residuals against x"
              guides={[{ axis: "y", at: 0, stroke: "ink" }]}
              series={[]}
              markers={model.residuals}
            />
          </div>
        </div>
      }
      controls={
        <>
          <button
            type="button"
            className="h-11 bg-ink px-4 text-sm font-semibold text-paper"
            onClick={() => setSeed((value) => value + 1)}
          >
            New sample
          </button>
          <button
            type="button"
            className={`h-11 px-4 text-sm font-semibold ${
              hetero ? "bg-forest text-paper" : "border border-line text-ink"
            }`}
            aria-pressed={hetero}
            onClick={() => setHetero((value) => !value)}
          >
            {hetero ? "Heteroskedastic errors" : "Constant error variance"}
          </button>
        </>
      }
      side={
        <>
          <Eq>
            ŷ = {num(model.intercept, 2)} {signed(model.slope, 2)} x
            <br />
            True line: y = 2.20 + 1.35 x
          </Eq>
          <div className="mt-3">
            <Readout
              rows={[
                { label: "Intercept", value: num(model.intercept, 2) },
                { label: "Slope", value: num(model.slope, 2) },
                { label: "R²", value: num(model.r2, 2) },
                { label: "Corr(e², x)", value: num(model.correlation, 2) },
              ]}
            />
          </div>
          <TeachingNote>{note}</TeachingNote>
        </>
      }
    />
  );
}
