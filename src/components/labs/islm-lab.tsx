import { useState } from "react";
import { EconPlot, Legend } from "@/components/econ-plot";
import { Eq, LabFrame, Readout, SliderField, TeachingNote } from "@/components/ui-bits";
import { num, signed } from "@/lib/format";

function solve(spending: number, money: number) {
  const isIntercept = 10 + 0.02 * (spending - 200);
  const lmFloor = -2 - 0.015 * (money - 150);
  const income = (isIntercept - lmFloor) / 0.027;
  const rate = isIntercept - 0.015 * income;
  return { isIntercept, lmFloor, income, rate };
}

export function IslmLab() {
  const [spending, setSpending] = useState(260);
  const [money, setMoney] = useState(150);
  const model = solve(spending, money);
  const base = solve(200, 150);

  const yMax = 900;
  const rMax = 14;
  const rMin = -1;

  const isLine = [0, yMax].map((income) => ({
    x: income,
    y: model.isIntercept - 0.015 * income,
  }));
  const lmLine = [0, yMax].map((income) => ({
    x: income,
    y: model.lmFloor + 0.012 * income,
  }));

  const dY = model.income - base.income;
  const dR = model.rate - base.rate;

  const fiscal = spending - 200;
  const monetary = money - 150;
  const note =
    Math.abs(fiscal) < 5 && Math.abs(monetary) < 5
      ? "This is the baseline: government spending 200, real money 150. Move one instrument at a time and say which curve shifts, and which way income and the interest rate go."
      : `Against the baseline, income is ${signed(dY, 1)} and the interest rate is ${signed(dR, 2)}. ${
          fiscal > 5
            ? "Higher government spending shifts IS up: goods demand is stronger, so income and the interest rate both rise."
            : fiscal < -5
              ? "Lower government spending shifts IS down: income and the interest rate both fall."
              : "Fiscal policy is near the baseline."
        } ${
          monetary > 5
            ? "A larger money stock shifts LM down: the interest rate falls and income rises."
            : monetary < -5
              ? "A smaller money stock shifts LM up: the interest rate rises and income falls."
              : "Monetary policy is near the baseline."
        }`;

  return (
    <LabFrame
      kicker="Macroeconomics"
      title="Two markets, one pair"
      lede="IS is goods-market equilibrium: a higher interest rate means lower income. LM is money-market equilibrium: a higher income means a higher interest rate. Government spending shifts IS. The real money stock shifts LM. Neither policy moves only one axis."
      figure={
        <>
          <EconPlot
            xMin={0}
            xMax={yMax}
            yMin={rMin}
            yMax={rMax}
            xLabel="Income"
            yLabel="Interest rate"
            ariaLabel="IS-LM diagram"
            guides={[
              { axis: "x", at: model.income },
              { axis: "y", at: model.rate },
            ]}
            markers={[{ x: model.income, y: model.rate }]}
            series={[
              { stroke: "forest", points: isLine },
              { stroke: "ink", points: lmLine },
            ]}
          />
          <Legend
            items={[
              { stroke: "forest", label: "IS · goods market" },
              { stroke: "ink", label: "LM · money market" },
            ]}
          />
        </>
      }
      controls={
        <>
          <SliderField
            label="Government spending"
            min={40}
            max={400}
            step={5}
            value={spending}
            display={num(spending, 0)}
            onChange={setSpending}
          />
          <SliderField
            label="Real money stock"
            min={40}
            max={320}
            step={5}
            value={money}
            display={num(money, 0)}
            onChange={setMoney}
          />
        </>
      }
      side={
        <>
          <Eq>
            IS: r = {num(model.isIntercept, 2)} − 0.015 Y
            <br />
            LM: r = {num(model.lmFloor, 2)} + 0.012 Y
          </Eq>
          <div className="mt-3">
            <Readout
              rows={[
                { label: "Equilibrium income", value: num(model.income, 1) },
                { label: "Interest rate", value: num(model.rate, 2) },
                { label: "Income vs baseline", value: signed(dY, 1) },
                { label: "Rate vs baseline", value: signed(dR, 2) },
              ]}
            />
          </div>
          <TeachingNote>{note}</TeachingNote>
        </>
      }
    />
  );
}
