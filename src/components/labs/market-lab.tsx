import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { EconPlot, Legend } from "@/components/econ-plot";
import { Eq, LabFrame, Readout, SliderField, TeachingNote } from "@/components/ui-bits";
import { num } from "@/lib/format";

const SUPPLY_SLOPE = 1;

export function solveMarket(demand: number, slope: number, cost: number, tax: number) {
  const gap = demand - cost;
  const width = slope + SUPPLY_SLOPE;
  const qFree = gap > 0 ? gap / width : 0;
  const pFree = demand - slope * qFree;
  const q = gap > tax ? (gap - tax) / width : 0;
  const priceBuyer = q > 0 ? demand - slope * q : demand;
  const priceSeller = q > 0 ? priceBuyer - tax : cost;
  const cs = q > 0 ? 0.5 * (demand - priceBuyer) * q : 0;
  const ps = q > 0 ? 0.5 * (priceSeller - cost) * q : 0;
  const revenue = tax * q;
  const dwl = qFree > 0 ? 0.5 * (qFree - q) * (q > 0 ? tax : gap) : 0;
  const elasticity = q > 0 ? -(priceBuyer / (slope * q)) : null;
  return { qFree, pFree, q, priceBuyer, priceSeller, cs, ps, revenue, dwl, elasticity };
}

function elasticityWords(elasticity: number | null): string {
  if (elasticity == null) return "No trade";
  const magnitude = Math.abs(elasticity);
  const kind = magnitude > 1.05 ? "elastic" : magnitude < 0.95 ? "inelastic" : "unit elastic";
  return `${num(elasticity, 2)} · ${kind}`;
}

export function MarketLab({ teaser = false }: { teaser?: boolean }) {
  const [demand, setDemand] = useState(90);
  const [slope, setSlope] = useState(1.1);
  const [cost, setCost] = useState(10);
  const [tax, setTax] = useState(12);
  const model = solveMarket(demand, slope, cost, tax);

  const xMax = Math.max(demand / slope, model.qFree, 8) * 1.12;
  const yMax = demand * 1.06;
  const qLine = [0, xMax];

  const areas =
    model.q > 0
      ? [
          {
            fill: "forest" as const,
            opacity: 0.2,
            points: [
              { x: 0, y: model.priceBuyer },
              { x: 0, y: demand },
              { x: model.q, y: model.priceBuyer },
            ],
          },
          {
            fill: "ink" as const,
            opacity: 0.12,
            points: [
              { x: 0, y: cost },
              { x: model.q, y: model.priceSeller },
              { x: 0, y: model.priceSeller },
            ],
          },
          {
            fill: "gold" as const,
            opacity: 0.35,
            points: [
              { x: 0, y: model.priceSeller },
              { x: 0, y: model.priceBuyer },
              { x: model.q, y: model.priceBuyer },
              { x: model.q, y: model.priceSeller },
            ],
          },
          ...(tax > 0.2
            ? [
                {
                  fill: "ink" as const,
                  opacity: 0.28,
                  points: [
                    { x: model.q, y: model.priceBuyer },
                    { x: model.qFree, y: model.pFree },
                    { x: model.q, y: model.priceSeller },
                  ],
                },
              ]
            : []),
        ]
      : [];

  const figure = (
    <>
      <EconPlot
        xMin={0}
        xMax={xMax}
        yMin={0}
        yMax={yMax}
        xLabel="Quantity"
        yLabel="Price"
        ariaLabel="Demand, supply, and the tax wedge"
        areas={areas}
        guides={
          model.q > 0
            ? [
                { axis: "x", at: model.q },
                { axis: "y", at: model.priceBuyer, stroke: "forest" },
                { axis: "y", at: model.priceSeller, stroke: "gold" },
              ]
            : []
        }
        markers={model.q > 0 ? [{ x: model.q, y: model.priceBuyer }, { x: model.q, y: model.priceSeller }] : []}
        series={[
          {
            stroke: "forest",
            label: "Demand",
            points: qLine.map((q) => ({ x: q, y: demand - slope * q })),
          },
          {
            stroke: "ink",
            label: "Supply",
            dash: tax > 0 ? "5 4" : undefined,
            points: qLine.map((q) => ({ x: q, y: cost + SUPPLY_SLOPE * q })),
          },
          ...(tax > 0
            ? [
                {
                  stroke: "gold" as const,
                  label: "Supply + tax",
                  points: qLine.map((q) => ({ x: q, y: cost + tax + SUPPLY_SLOPE * q })),
                },
              ]
            : []),
        ]}
      />
      <Legend
        items={[
          { stroke: "forest", label: "Demand" },
          { stroke: "ink", label: tax > 0 ? "Supply before tax" : "Supply" },
          ...(tax > 0 ? [{ stroke: "gold" as const, label: "Supply with tax" }] : []),
        ]}
      />
    </>
  );

  const note =
    model.q <= 0
      ? "The tax is wider than the gap between what buyers will pay and what sellers need. Quantity falls to zero, and deadweight loss is the entire pre-tax surplus."
      : tax < 0.2
        ? `Equilibrium is ${num(model.q, 1)} units at price ${num(model.priceBuyer, 1)}. Elasticity at that point is ${elasticityWords(model.elasticity)}: on a straight demand curve, the top of the line is elastic and the bottom is inelastic.`
        : `Buyers pay ${num(model.priceBuyer, 1)} and sellers keep ${num(model.priceSeller, 1)}. The state collects ${num(model.revenue, 1)}. The ink wedge back to the old quantity is deadweight loss of ${num(model.dwl, 1)} — surplus that the tax destroys rather than transfers.`;

  if (teaser) {
    return (
      <div className="border border-line bg-cream p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-forest">Live figure</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-balance text-ink">
          Drag the tax. Watch the wedge.
        </h2>
        {figure}
        <div className="mt-2">
          <SliderField
            label="Specific tax"
            min={0}
            max={40}
            step={1}
            value={tax}
            display={num(tax, 0)}
            onChange={setTax}
          />
        </div>
        <Readout
          rows={[
            { label: "Buyers pay", value: model.q > 0 ? num(model.priceBuyer, 1) : "—" },
            { label: "Sellers receive", value: model.q > 0 ? num(model.priceSeller, 1) : "—" },
            { label: "Deadweight loss", value: num(model.dwl, 1) },
          ]}
        />
        <Link
          to="/studio"
          search={{ lab: "market" }}
          className="mt-4 inline-flex h-11 items-center font-semibold text-forest"
        >
          Open this figure in the studio
        </Link>
      </div>
    );
  }

  return (
    <LabFrame
      kicker="Microeconomics"
      title="Who pays the tax?"
      lede="A straight demand curve and a unit-slope supply curve. A specific tax drives a wedge between the price buyers pay and the price sellers keep. Consumer surplus is the forest tint, producer surplus the pale ink, tax revenue the gold band."
      figure={figure}
      controls={
        <>
          <SliderField
            label="Demand intercept"
            min={40}
            max={140}
            step={1}
            value={demand}
            display={num(demand, 0)}
            onChange={setDemand}
          />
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
            label="Supply intercept"
            min={0}
            max={40}
            step={1}
            value={cost}
            display={num(cost, 0)}
            onChange={setCost}
          />
          <SliderField
            label="Specific tax"
            min={0}
            max={50}
            step={1}
            value={tax}
            display={num(tax, 0)}
            onChange={setTax}
          />
        </>
      }
      side={
        <>
          <Eq>
            Demand: P = {num(demand, 0)} − {num(slope, 1)} Q
            <br />
            Supply: P = {num(cost, 0)} + Q{tax > 0 ? ` + ${num(tax, 0)}` : ""}
          </Eq>
          <div className="mt-3">
            <Readout
              rows={[
                { label: "Quantity", value: num(model.q, 1) },
                { label: "Buyers’ price", value: model.q > 0 ? num(model.priceBuyer, 1) : "—" },
                { label: "Sellers’ price", value: model.q > 0 ? num(model.priceSeller, 1) : "—" },
                { label: "Consumer surplus", value: num(model.cs, 1) },
                { label: "Producer surplus", value: num(model.ps, 1) },
                { label: "Tax revenue", value: num(model.revenue, 1) },
                { label: "Deadweight loss", value: num(model.dwl, 1) },
                { label: "Elasticity", value: elasticityWords(model.elasticity) },
              ]}
            />
          </div>
          <TeachingNote>{note}</TeachingNote>
        </>
      }
    />
  );
}
