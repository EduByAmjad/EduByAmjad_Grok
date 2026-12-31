import { useEffect, useState } from "react";
import { EconPlot, Legend } from "@/components/econ-plot";
import { Eq, LabFrame, Readout, SliderField, TeachingNote } from "@/components/ui-bits";
import { num } from "@/lib/format";

function steady(saving: number, labour: number, depreciation: number, alpha: number) {
  return (saving / (labour + depreciation)) ** (1 / (1 - alpha));
}

export function SolowLab() {
  const [saving, setSaving] = useState(0.25);
  const [labour, setLabour] = useState(0.02);
  const [depreciation, setDepreciation] = useState(0.05);
  const [alpha, setAlpha] = useState(0.35);
  const [capital, setCapital] = useState(4);
  const [playing, setPlaying] = useState(true);

  const kStar = steady(saving, labour, depreciation, alpha);
  const breakEven = labour + depreciation;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setCapital((current) => {
        const safe = Math.max(current, 0.02);
        const change = saving * safe ** alpha - breakEven * safe;
        const next = Math.max(0.02, safe + 0.55 * change);
        if (Math.abs(next - kStar) < 0.01 && Math.abs(change) < 0.002) return kStar;
        return next;
      });
    }, 90);
    return () => window.clearInterval(id);
  }, [playing, saving, alpha, breakEven, kStar]);

  const kMax = Math.max(kStar * 1.8, capital * 1.2, 6);
  const samples = Array.from({ length: 80 }, (_, index) => (kMax * index) / 79);
  const invest = samples.map((k) => ({ x: k, y: saving * k ** alpha }));
  const replace = samples.map((k) => ({ x: k, y: breakEven * k }));
  const output = capital ** alpha;
  const consumption = (1 - saving) * output;
  const golden = Math.abs(saving - alpha) < 0.015;

  const note = golden
    ? `Saving is at the golden-rule rate, which for this production function equals α = ${num(alpha, 2)}. Long-run consumption per worker is as high as the model allows.`
    : saving < alpha
      ? `Saving ${num(saving, 2)} is below the golden-rule rate α = ${num(alpha, 2)}. The steady state is to the left of the consumption-maximising capital stock. A higher saving rate would raise long-run consumption, after a transition in which people consume less.`
      : `Saving ${num(saving, 2)} is above α = ${num(alpha, 2)}. The economy has accumulated past the golden rule: cutting the saving rate would raise long-run consumption.`;

  return (
    <LabFrame
      kicker="Macroeconomics"
      title="Where capital stops changing"
      lede="Output per worker is k to the power α. A fraction s is invested. Break-even investment is the ray (n + δ) k. Capital rises when the curve is above the ray and falls when it is below. The meeting point is the steady state, and the economy converges to it from wherever you start."
      figure={
        <>
          <EconPlot
            xMin={0}
            xMax={kMax}
            yMin={0}
            yMax={Math.max(saving * kMax ** alpha, breakEven * kMax) * 1.08}
            xLabel="Capital per worker"
            yLabel="Investment"
            ariaLabel="Solow diagram with saving and break-even investment"
            guides={[{ axis: "x", at: kStar, stroke: "muted" }]}
            markers={[
              { x: kStar, y: saving * kStar ** alpha },
              { x: capital, y: saving * Math.max(capital, 0) ** alpha },
            ]}
            series={[
              { stroke: "forest", points: invest },
              { stroke: "ink", points: replace },
            ]}
          />
          <Legend
            items={[
              { stroke: "forest", label: "Investment  s kᵅ" },
              { stroke: "ink", label: "Break-even  (n+δ) k" },
            ]}
          />
        </>
      }
      controls={
        <>
          <SliderField
            label="Saving rate"
            min={0.05}
            max={0.6}
            step={0.01}
            value={saving}
            display={num(saving, 2)}
            onChange={setSaving}
          />
          <SliderField
            label="Population growth"
            min={0}
            max={0.08}
            step={0.005}
            value={labour}
            display={num(labour, 3)}
            onChange={setLabour}
          />
          <SliderField
            label="Depreciation"
            min={0.02}
            max={0.12}
            step={0.005}
            value={depreciation}
            display={num(depreciation, 3)}
            onChange={setDepreciation}
          />
          <SliderField
            label="Capital share α"
            min={0.2}
            max={0.55}
            step={0.01}
            value={alpha}
            display={num(alpha, 2)}
            onChange={setAlpha}
          />
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <button
              type="button"
              className="h-11 bg-ink px-4 text-sm font-semibold text-paper"
              onClick={() => setPlaying((value) => !value)}
            >
              {playing ? "Pause convergence" : "Play convergence"}
            </button>
            <button
              type="button"
              className="h-11 border border-line px-4 text-sm font-semibold text-ink"
              onClick={() => setCapital(1)}
            >
              Restart from low capital
            </button>
          </div>
        </>
      }
      side={
        <>
          <Eq>
            y = k<sup>{num(alpha, 2)}</sup>
            <br />
            k* = ( s / (n + δ) )<sup>1/(1−α)</sup>
          </Eq>
          <div className="mt-3">
            <Readout
              rows={[
                { label: "Capital now", value: num(capital, 2) },
                { label: "Steady state k*", value: num(kStar, 2) },
                { label: "Output per worker", value: num(output, 2) },
                { label: "Consumption", value: num(consumption, 2) },
                { label: "Golden-rule s", value: num(alpha, 2) },
              ]}
            />
          </div>
          <TeachingNote>{note}</TeachingNote>
        </>
      }
    />
  );
}
