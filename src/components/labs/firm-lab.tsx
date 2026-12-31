import { useState } from "react";
import { EconPlot, Legend, type Pt } from "@/components/econ-plot";
import { Eq, LabFrame, Readout, SliderField, TeachingNote } from "@/components/ui-bits";
import { num } from "@/lib/format";

type Mode = "competition" | "monopoly";

function solve(mode: Mode, intercept: number, slope: number, mc0: number, mcSlope: number, fixed: number, price: number) {
  const qMc = (p: number) => Math.max(0, (p - mc0) / mcSlope);
  let quantity = 0;
  let charge = price;
  if (mode === "competition") {
    const candidate = qMc(price);
    const avcAt = mc0 + 0.5 * mcSlope * candidate;
    quantity = price < avcAt ? 0 : candidate;
    charge = price;
  } else {
    quantity = Math.max(0, (intercept - mc0) / (2 * slope + mcSlope));
    charge = intercept - slope * quantity;
    const avcAt = mc0 + 0.5 * mcSlope * quantity;
    if (charge < avcAt) quantity = 0;
  }
  const mc = mc0 + mcSlope * quantity;
  const avc = quantity > 0 ? mc0 + 0.5 * mcSlope * quantity : mc0;
  const atc = quantity > 0 ? avc + fixed / quantity : Number.POSITIVE_INFINITY;
  const profit = quantity > 0 ? charge * quantity - (mc0 * quantity + 0.5 * mcSlope * quantity * quantity + fixed) : -fixed;
  const qEfficient = Math.max(0, (intercept - mc0) / (slope + mcSlope));
  const pEfficient = intercept - slope * qEfficient;
  const qMonopoly = Math.max(0, (intercept - mc0) / (2 * slope + mcSlope));
  const dwl =
    qEfficient > qMonopoly
      ? (intercept - mc0) * (qEfficient - qMonopoly) -
        0.5 * (slope + mcSlope) * (qEfficient * qEfficient - qMonopoly * qMonopoly)
      : 0;
  const elasticity = mode === "monopoly" && quantity > 0 ? -(charge / (slope * quantity)) : null;
  const lerner = charge > 0 ? (charge - mc) / charge : 0;
  return { quantity, charge, mc, avc, atc, profit, qEfficient, pEfficient, dwl, elasticity, lerner };
}

export function FirmLab() {
  const [mode, setMode] = useState<Mode>("monopoly");
  const [intercept, setIntercept] = useState(100);
  const [slope, setSlope] = useState(1.2);
  const [mc0, setMc0] = useState(10);
  const [mcSlope, setMcSlope] = useState(0.6);
  const [fixed, setFixed] = useState(180);
  const [price, setPrice] = useState(52);

  const model = solve(mode, intercept, slope, mc0, mcSlope, fixed, price);
  const qMax = Math.max(model.qEfficient, model.quantity, 8) * 1.35;
  const yTop = Math.max(intercept, price, mc0 + mcSlope * qMax) * 1.05;
  const samples = Array.from({ length: 48 }, (_, i) => (qMax * i) / 47);

  const mcLine: Pt[] = samples.map((q) => ({ x: q, y: mc0 + mcSlope * q }));
  const avcLine: Pt[] = samples.map((q) => ({ x: q, y: mc0 + 0.5 * mcSlope * q }));
  const atcLine: Pt[] = samples
    .filter((q) => q > 0.6)
    .map((q) => ({ x: q, y: mc0 + 0.5 * mcSlope * q + fixed / q }))
    .filter((p) => p.y < yTop);

  const shutdown = mode === "competition" && model.quantity === 0;
  const loss = model.quantity > 0 && model.profit < 0;

  const note = shutdown
    ? "Price is below average variable cost. The firm shuts down and produces nothing. The loss equals the fixed cost, which it would pay anyway."
    : mode === "competition"
      ? loss
        ? `The firm still produces ${num(model.quantity, 1)} because price covers variable cost, but price is below average total cost, so it makes a loss of ${num(Math.abs(model.profit), 1)}. Fixed cost is sunk in the short run.`
        : `The firm produces ${num(model.quantity, 1)} where price equals marginal cost and earns ${num(model.profit, 1)}. That point is on the supply curve only because price is at least average variable cost.`
      : `The monopolist stops at ${num(model.quantity, 1)}, where marginal revenue meets marginal cost, and charges ${num(model.charge, 1)}. Marginal cost there is only ${num(model.mc, 1)}. The efficient output on this demand curve would be ${num(model.qEfficient, 1)}. The gap is deadweight loss of ${num(model.dwl, 1)}.`;

  return (
    <LabFrame
      kicker="Microeconomics"
      title={mode === "monopoly" ? "Price above marginal cost" : "Price equals marginal cost"}
      lede="Marginal cost rises in a straight line, so average variable cost sits halfway between the intercept and marginal cost. Switch the market structure. The cost curves do not move. The rule for quantity does."
      figure={
        <>
          <div className="mb-3 flex gap-2 px-1">
            {(["monopoly", "competition"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setMode(option)}
                className={`h-11 px-3 text-sm font-semibold ${
                  mode === option ? "bg-ink text-paper" : "border border-line text-ink"
                }`}
                aria-pressed={mode === option}
              >
                {option === "monopoly" ? "Monopoly" : "Competition"}
              </button>
            ))}
          </div>
          <EconPlot
            xMin={0}
            xMax={qMax}
            yMin={0}
            yMax={yTop}
            xLabel="Quantity"
            yLabel="Price, cost"
            ariaLabel={mode === "monopoly" ? "Monopoly diagram" : "Competitive firm diagram"}
            guides={model.quantity > 0 ? [{ axis: "x", at: model.quantity }] : []}
            markers={
              model.quantity > 0
                ? [
                    { x: model.quantity, y: model.charge },
                    { x: model.quantity, y: model.mc },
                  ]
                : []
            }
            areas={
              mode === "monopoly" && model.qEfficient > model.quantity
                ? [
                    {
                      fill: "ink",
                      opacity: 0.16,
                      points: [
                        { x: model.quantity, y: model.charge },
                        { x: model.qEfficient, y: model.pEfficient },
                        {
                          x: model.quantity,
                          y: mc0 + mcSlope * model.quantity,
                        },
                      ],
                    },
                  ]
                : []
            }
            series={[
              ...(mode === "monopoly"
                ? [
                    {
                      stroke: "forest" as const,
                      points: [0, qMax].map((q) => ({ x: q, y: intercept - slope * q })),
                    },
                    {
                      stroke: "forest" as const,
                      dash: "5 4",
                      points: [0, Math.min(qMax, intercept / (2 * slope))].map((q) => ({
                        x: q,
                        y: intercept - 2 * slope * q,
                      })),
                    },
                  ]
                : [
                    {
                      stroke: "forest" as const,
                      points: [
                        { x: 0, y: price },
                        { x: qMax, y: price },
                      ],
                    },
                  ]),
              { stroke: "ink", points: mcLine },
              { stroke: "muted", dash: "3 3", points: avcLine },
              { stroke: "gold", points: atcLine },
            ]}
          />
          <Legend
            items={
              mode === "monopoly"
                ? [
                    { stroke: "forest", label: "Demand (solid) and MR (dashed)" },
                    { stroke: "ink", label: "Marginal cost" },
                    { stroke: "gold", label: "Average total cost" },
                  ]
                : [
                    { stroke: "forest", label: "Market price" },
                    { stroke: "ink", label: "Marginal cost" },
                    { stroke: "gold", label: "Average total cost" },
                  ]
            }
          />
        </>
      }
      controls={
        <>
          {mode === "competition" ? (
            <SliderField
              label="Market price"
              min={0}
              max={120}
              step={1}
              value={price}
              display={num(price, 0)}
              onChange={setPrice}
            />
          ) : (
            <SliderField
              label="Demand intercept"
              min={40}
              max={160}
              step={1}
              value={intercept}
              display={num(intercept, 0)}
              onChange={setIntercept}
            />
          )}
          <SliderField
            label="Demand slope"
            min={0.4}
            max={2.4}
            step={0.1}
            value={slope}
            display={num(slope, 1)}
            onChange={setSlope}
          />
          <SliderField
            label="MC intercept"
            min={0}
            max={40}
            step={1}
            value={mc0}
            display={num(mc0, 0)}
            onChange={setMc0}
          />
          <SliderField
            label="MC slope"
            min={0.2}
            max={1.6}
            step={0.1}
            value={mcSlope}
            display={num(mcSlope, 1)}
            onChange={setMcSlope}
          />
          <SliderField
            label="Fixed cost"
            min={0}
            max={600}
            step={10}
            value={fixed}
            display={num(fixed, 0)}
            onChange={setFixed}
          />
        </>
      }
      side={
        <>
          <Eq>
            {mode === "monopoly" ? (
              <>
                P = {num(intercept, 0)} − {num(slope, 1)} Q
                <br />
                MR = {num(intercept, 0)} − {num(2 * slope, 1)} Q
              </>
            ) : (
              <>Price taken at {num(price, 0)}</>
            )}
            <br />
            MC = {num(mc0, 0)} + {num(mcSlope, 1)} Q
          </Eq>
          <div className="mt-3">
            <Readout
              rows={[
                { label: "Quantity", value: num(model.quantity, 1) },
                { label: "Price", value: num(model.charge, 1) },
                { label: "Marginal cost", value: model.quantity > 0 ? num(model.mc, 1) : num(mc0, 1) },
                {
                  label: "Average total cost",
                  value: Number.isFinite(model.atc) ? num(model.atc, 1) : "—",
                },
                { label: "Profit", value: num(model.profit, 1) },
                ...(mode === "monopoly"
                  ? [
                      {
                        label: "Elasticity",
                        value:
                          model.elasticity == null
                            ? "—"
                            : `${num(model.elasticity, 2)} · ${Math.abs(model.elasticity) > 1 ? "elastic" : "inelastic"}`,
                      },
                      { label: "Lerner index", value: num(model.lerner, 2) },
                      { label: "Deadweight loss", value: num(model.dwl, 1) },
                    ]
                  : [{ label: "Rule", value: shutdown ? "Shut down" : "Produce" }]),
              ]}
            />
          </div>
          <TeachingNote>{note}</TeachingNote>
        </>
      }
    />
  );
}
