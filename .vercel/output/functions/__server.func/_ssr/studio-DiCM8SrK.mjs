import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, b as useNavigate, qt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as MarketLab, c as TeachingNote, i as Legend, l as num, n as Eq, o as Readout, r as LabFrame, s as SliderField, t as EconPlot, u as signed } from "./market-lab-D4FTQjmp.mjs";
import { t as Shell } from "./shell-U0HnH078.mjs";
import { i as labs, n as Route$1 } from "./router-_Z5PlQ6M.mjs";
// node_modules/.nitro/vite/services/ssr/assets/studio-DiCM8SrK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function solve$1(mode, intercept, slope, mc0, mcSlope, fixed, price) {
	const qMc = (p) => Math.max(0, (p - mc0) / mcSlope);
	let quantity = 0;
	let charge = price;
	if (mode === "competition") {
		const candidate = qMc(price);
		quantity = price < mc0 + .5 * mcSlope * candidate ? 0 : candidate;
		charge = price;
	} else {
		quantity = Math.max(0, (intercept - mc0) / (2 * slope + mcSlope));
		charge = intercept - slope * quantity;
		const avcAt = mc0 + .5 * mcSlope * quantity;
		if (charge < avcAt) quantity = 0;
	}
	const mc = mc0 + mcSlope * quantity;
	const avc = quantity > 0 ? mc0 + .5 * mcSlope * quantity : mc0;
	const atc = quantity > 0 ? avc + fixed / quantity : Number.POSITIVE_INFINITY;
	const profit = quantity > 0 ? charge * quantity - (mc0 * quantity + .5 * mcSlope * quantity * quantity + fixed) : -fixed;
	const qEfficient = Math.max(0, (intercept - mc0) / (slope + mcSlope));
	const pEfficient = intercept - slope * qEfficient;
	const qMonopoly = Math.max(0, (intercept - mc0) / (2 * slope + mcSlope));
	const dwl = qEfficient > qMonopoly ? (intercept - mc0) * (qEfficient - qMonopoly) - .5 * (slope + mcSlope) * (qEfficient * qEfficient - qMonopoly * qMonopoly) : 0;
	const elasticity = mode === "monopoly" && quantity > 0 ? -(charge / (slope * quantity)) : null;
	const lerner = charge > 0 ? (charge - mc) / charge : 0;
	return {
		quantity,
		charge,
		mc,
		avc,
		atc,
		profit,
		qEfficient,
		pEfficient,
		dwl,
		elasticity,
		lerner
	};
}
function FirmLab() {
	const [mode, setMode] = (0, import_react.useState)("monopoly");
	const [intercept, setIntercept] = (0, import_react.useState)(100);
	const [slope, setSlope] = (0, import_react.useState)(1.2);
	const [mc0, setMc0] = (0, import_react.useState)(10);
	const [mcSlope, setMcSlope] = (0, import_react.useState)(.6);
	const [fixed, setFixed] = (0, import_react.useState)(180);
	const [price, setPrice] = (0, import_react.useState)(52);
	const model = solve$1(mode, intercept, slope, mc0, mcSlope, fixed, price);
	const qMax = Math.max(model.qEfficient, model.quantity, 8) * 1.35;
	const yTop = Math.max(intercept, price, mc0 + mcSlope * qMax) * 1.05;
	const samples = Array.from({ length: 48 }, (_, i) => qMax * i / 47);
	const mcLine = samples.map((q) => ({
		x: q,
		y: mc0 + mcSlope * q
	}));
	const avcLine = samples.map((q) => ({
		x: q,
		y: mc0 + .5 * mcSlope * q
	}));
	const atcLine = samples.filter((q) => q > .6).map((q) => ({
		x: q,
		y: mc0 + .5 * mcSlope * q + fixed / q
	})).filter((p) => p.y < yTop);
	const shutdown = mode === "competition" && model.quantity === 0;
	const loss = model.quantity > 0 && model.profit < 0;
	const note = shutdown ? "Price is below average variable cost. The firm shuts down and produces nothing. The loss equals the fixed cost, which it would pay anyway." : mode === "competition" ? loss ? `The firm still produces ${num(model.quantity, 1)} because price covers variable cost, but price is below average total cost, so it makes a loss of ${num(Math.abs(model.profit), 1)}. Fixed cost is sunk in the short run.` : `The firm produces ${num(model.quantity, 1)} where price equals marginal cost and earns ${num(model.profit, 1)}. That point is on the supply curve only because price is at least average variable cost.` : `The monopolist stops at ${num(model.quantity, 1)}, where marginal revenue meets marginal cost, and charges ${num(model.charge, 1)}. Marginal cost there is only ${num(model.mc, 1)}. The efficient output on this demand curve would be ${num(model.qEfficient, 1)}. The gap is deadweight loss of ${num(model.dwl, 1)}.`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabFrame, {
		kicker: "Microeconomics",
		title: mode === "monopoly" ? "Price above marginal cost" : "Price equals marginal cost",
		lede: "Marginal cost rises in a straight line, so average variable cost sits halfway between the intercept and marginal cost. Switch the market structure. The cost curves do not move. The rule for quantity does.",
		figure: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex gap-2 px-1",
				children: ["monopoly", "competition"].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setMode(option),
					className: `h-11 px-3 text-sm font-semibold ${mode === option ? "bg-ink text-paper" : "border border-line text-ink"}`,
					"aria-pressed": mode === option,
					children: option === "monopoly" ? "Monopoly" : "Competition"
				}, option))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EconPlot, {
				xMin: 0,
				xMax: qMax,
				yMin: 0,
				yMax: yTop,
				xLabel: "Quantity",
				yLabel: "Price, cost",
				ariaLabel: mode === "monopoly" ? "Monopoly diagram" : "Competitive firm diagram",
				guides: model.quantity > 0 ? [{
					axis: "x",
					at: model.quantity
				}] : [],
				markers: model.quantity > 0 ? [{
					x: model.quantity,
					y: model.charge
				}, {
					x: model.quantity,
					y: model.mc
				}] : [],
				areas: mode === "monopoly" && model.qEfficient > model.quantity ? [{
					fill: "ink",
					opacity: .16,
					points: [
						{
							x: model.quantity,
							y: model.charge
						},
						{
							x: model.qEfficient,
							y: model.pEfficient
						},
						{
							x: model.quantity,
							y: mc0 + mcSlope * model.quantity
						}
					]
				}] : [],
				series: [
					...mode === "monopoly" ? [{
						stroke: "forest",
						points: [0, qMax].map((q) => ({
							x: q,
							y: intercept - slope * q
						}))
					}, {
						stroke: "forest",
						dash: "5 4",
						points: [0, Math.min(qMax, intercept / (2 * slope))].map((q) => ({
							x: q,
							y: intercept - 2 * slope * q
						}))
					}] : [{
						stroke: "forest",
						points: [{
							x: 0,
							y: price
						}, {
							x: qMax,
							y: price
						}]
					}],
					{
						stroke: "ink",
						points: mcLine
					},
					{
						stroke: "muted",
						dash: "3 3",
						points: avcLine
					},
					{
						stroke: "gold",
						points: atcLine
					}
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { items: mode === "monopoly" ? [
				{
					stroke: "forest",
					label: "Demand (solid) and MR (dashed)"
				},
				{
					stroke: "ink",
					label: "Marginal cost"
				},
				{
					stroke: "gold",
					label: "Average total cost"
				}
			] : [
				{
					stroke: "forest",
					label: "Market price"
				},
				{
					stroke: "ink",
					label: "Marginal cost"
				},
				{
					stroke: "gold",
					label: "Average total cost"
				}
			] })
		] }),
		controls: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			mode === "competition" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Market price",
				min: 0,
				max: 120,
				step: 1,
				value: price,
				display: num(price, 0),
				onChange: setPrice
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Demand intercept",
				min: 40,
				max: 160,
				step: 1,
				value: intercept,
				display: num(intercept, 0),
				onChange: setIntercept
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Demand slope",
				min: .4,
				max: 2.4,
				step: .1,
				value: slope,
				display: num(slope, 1),
				onChange: setSlope
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "MC intercept",
				min: 0,
				max: 40,
				step: 1,
				value: mc0,
				display: num(mc0, 0),
				onChange: setMc0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "MC slope",
				min: .2,
				max: 1.6,
				step: .1,
				value: mcSlope,
				display: num(mcSlope, 1),
				onChange: setMcSlope
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Fixed cost",
				min: 0,
				max: 600,
				step: 10,
				value: fixed,
				display: num(fixed, 0),
				onChange: setFixed
			})
		] }),
		side: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Eq, { children: [
				mode === "monopoly" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"P = ",
					num(intercept, 0),
					" − ",
					num(slope, 1),
					" Q",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"MR = ",
					num(intercept, 0),
					" − ",
					num(2 * slope, 1),
					" Q"
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Price taken at ", num(price, 0)] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"MC = ",
				num(mc0, 0),
				" + ",
				num(mcSlope, 1),
				" Q"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readout, { rows: [
					{
						label: "Quantity",
						value: num(model.quantity, 1)
					},
					{
						label: "Price",
						value: num(model.charge, 1)
					},
					{
						label: "Marginal cost",
						value: model.quantity > 0 ? num(model.mc, 1) : num(mc0, 1)
					},
					{
						label: "Average total cost",
						value: Number.isFinite(model.atc) ? num(model.atc, 1) : "—"
					},
					{
						label: "Profit",
						value: num(model.profit, 1)
					},
					...mode === "monopoly" ? [
						{
							label: "Elasticity",
							value: model.elasticity == null ? "—" : `${num(model.elasticity, 2)} · ${Math.abs(model.elasticity) > 1 ? "elastic" : "inelastic"}`
						},
						{
							label: "Lerner index",
							value: num(model.lerner, 2)
						},
						{
							label: "Deadweight loss",
							value: num(model.dwl, 1)
						}
					] : [{
						label: "Rule",
						value: shutdown ? "Shut down" : "Produce"
					}]
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeachingNote, { children: note })
		] })
	});
}
function solve(spending, money) {
	const isIntercept = 10 + .02 * (spending - 200);
	const lmFloor = -2 - .015 * (money - 150);
	const income = (isIntercept - lmFloor) / .027;
	return {
		isIntercept,
		lmFloor,
		income,
		rate: isIntercept - .015 * income
	};
}
function IslmLab() {
	const [spending, setSpending] = (0, import_react.useState)(260);
	const [money, setMoney] = (0, import_react.useState)(150);
	const model = solve(spending, money);
	const base = solve(200, 150);
	const yMax = 900;
	const rMax = 14;
	const rMin = -1;
	const isLine = [0, yMax].map((income) => ({
		x: income,
		y: model.isIntercept - .015 * income
	}));
	const lmLine = [0, yMax].map((income) => ({
		x: income,
		y: model.lmFloor + .012 * income
	}));
	const dY = model.income - base.income;
	const dR = model.rate - base.rate;
	const fiscal = spending - 200;
	const monetary = money - 150;
	const note = Math.abs(fiscal) < 5 && Math.abs(monetary) < 5 ? "This is the baseline: government spending 200, real money 150. Move one instrument at a time and say which curve shifts, and which way income and the interest rate go." : `Against the baseline, income is ${signed(dY, 1)} and the interest rate is ${signed(dR, 2)}. ${fiscal > 5 ? "Higher government spending shifts IS up: goods demand is stronger, so income and the interest rate both rise." : fiscal < -5 ? "Lower government spending shifts IS down: income and the interest rate both fall." : "Fiscal policy is near the baseline."} ${monetary > 5 ? "A larger money stock shifts LM down: the interest rate falls and income rises." : monetary < -5 ? "A smaller money stock shifts LM up: the interest rate rises and income falls." : "Monetary policy is near the baseline."}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabFrame, {
		kicker: "Macroeconomics",
		title: "Two markets, one pair",
		lede: "IS is goods-market equilibrium: a higher interest rate means lower income. LM is money-market equilibrium: a higher income means a higher interest rate. Government spending shifts IS. The real money stock shifts LM. Neither policy moves only one axis.",
		figure: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EconPlot, {
			xMin: 0,
			xMax: yMax,
			yMin: rMin,
			yMax: rMax,
			xLabel: "Income",
			yLabel: "Interest rate",
			ariaLabel: "IS-LM diagram",
			guides: [{
				axis: "x",
				at: model.income
			}, {
				axis: "y",
				at: model.rate
			}],
			markers: [{
				x: model.income,
				y: model.rate
			}],
			series: [{
				stroke: "forest",
				points: isLine
			}, {
				stroke: "ink",
				points: lmLine
			}]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { items: [{
			stroke: "forest",
			label: "IS · goods market"
		}, {
			stroke: "ink",
			label: "LM · money market"
		}] })] }),
		controls: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
			label: "Government spending",
			min: 40,
			max: 400,
			step: 5,
			value: spending,
			display: num(spending, 0),
			onChange: setSpending
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
			label: "Real money stock",
			min: 40,
			max: 320,
			step: 5,
			value: money,
			display: num(money, 0),
			onChange: setMoney
		})] }),
		side: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Eq, { children: [
				"IS: r = ",
				num(model.isIntercept, 2),
				" − 0.015 Y",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"LM: r = ",
				num(model.lmFloor, 2),
				" + 0.012 Y"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readout, { rows: [
					{
						label: "Equilibrium income",
						value: num(model.income, 1)
					},
					{
						label: "Interest rate",
						value: num(model.rate, 2)
					},
					{
						label: "Income vs baseline",
						value: signed(dY, 1)
					},
					{
						label: "Rate vs baseline",
						value: signed(dR, 2)
					}
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeachingNote, { children: note })
		] })
	});
}
function mulberry32(seed) {
	let state = seed >>> 0;
	return () => {
		state = state + 0x6d2b79f5 >>> 0;
		let t = state;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function gaussian(rng) {
	let u = 0;
	let v = 0;
	while (u === 0) u = rng();
	while (v === 0) v = rng();
	return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function draw(seed, hetero) {
	const rng = mulberry32(seed);
	const points = [];
	for (let i = 0; i < 30; i += 1) {
		const x = 1 + rng() * 9;
		const shock = gaussian(rng);
		const scale = hetero ? .3 + .32 * x : 1.2;
		points.push({
			x,
			y: 2.2 + 1.35 * x + shock * scale
		});
	}
	return points;
}
function fit(points) {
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
	const residuals = [];
	const sq = [];
	const xs = [];
	for (const point of points) {
		const fitted = intercept + slope * point.x;
		const error = point.y - fitted;
		sst += (point.y - mean) ** 2;
		sse += error * error;
		residuals.push({
			x: point.x,
			y: error
		});
		sq.push(error * error);
		xs.push(point.x);
	}
	return {
		intercept,
		slope,
		r2: sst > 0 ? 1 - sse / sst : 0,
		residuals,
		correlation: correlate(xs, sq)
	};
}
function correlate(xs, ys) {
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
function OlsLab() {
	const [seed, setSeed] = (0, import_react.useState)(7);
	const [hetero, setHetero] = (0, import_react.useState)(false);
	const points = (0, import_react.useMemo)(() => draw(seed, hetero), [seed, hetero]);
	const model = (0, import_react.useMemo)(() => fit(points), [points]);
	const xs = points.map((point) => point.x);
	const ys = points.map((point) => point.y);
	const xMin = Math.min(...xs) - .4;
	const xMax = Math.max(...xs) + .4;
	const yMin = Math.min(...ys, model.intercept + model.slope * xMin) - 1;
	const yMax = Math.max(...ys, model.intercept + model.slope * xMax) + 1;
	const residuals = model.residuals.map((point) => point.y);
	const rMax = Math.max(1.5, ...residuals.map((value) => Math.abs(value))) * 1.2;
	const fan = Math.abs(model.correlation) > .35;
	const note = hetero ? fan ? `The shocks were drawn with a spread that grows in x. Squared residuals move with x (correlation ${num(model.correlation, 2)}). The line can still be the right conditional mean, but a single residual variance is the wrong picture — classical standard errors will misstate precision.` : "Heteroskedastic shocks were drawn, but this particular sample does not show a strong fan. Draw again. Pattern-spotting needs more than one picture." : fan ? "Shocks were homoskedastic, yet this draw still looks a little fanned. That is sampling noise. Toggle the heteroskedastic world and the fan should become the rule, not the exception." : `Residuals are scattered without a clear fan (correlation of e² with x is ${num(model.correlation, 2)}). That is what a constant variance looks like. The line explains ${num(model.r2 * 100, 0)}% of the sample variance.`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabFrame, {
		kicker: "Econometrics",
		title: "The line, then the leftovers",
		lede: "Thirty observations from y = 2.2 + 1.35x plus noise. Ordinary least squares does not know those numbers. It only sees the cloud. Compare a constant error spread with one that widens as x grows — the textbook picture of heteroskedasticity.",
		figure: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EconPlot, {
				xMin,
				xMax,
				yMin,
				yMax,
				xLabel: "x",
				yLabel: "y",
				ariaLabel: "Scatter plot with the OLS fit",
				series: [{
					stroke: "forest",
					points: [{
						x: xMin,
						y: model.intercept + model.slope * xMin
					}, {
						x: xMax,
						y: model.intercept + model.slope * xMax
					}]
				}],
				markers: points
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { items: [{
				stroke: "forest",
				label: "OLS fit"
			}] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EconPlot, {
				xMin,
				xMax,
				yMin: -rMax,
				yMax: rMax,
				xLabel: "x",
				yLabel: "Residual",
				ariaLabel: "Residuals against x",
				guides: [{
					axis: "y",
					at: 0,
					stroke: "ink"
				}],
				series: [],
				markers: model.residuals
			}) })]
		}),
		controls: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "h-11 bg-ink px-4 text-sm font-semibold text-paper",
			onClick: () => setSeed((value) => value + 1),
			children: "New sample"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: `h-11 px-4 text-sm font-semibold ${hetero ? "bg-forest text-paper" : "border border-line text-ink"}`,
			"aria-pressed": hetero,
			onClick: () => setHetero((value) => !value),
			children: hetero ? "Heteroskedastic errors" : "Constant error variance"
		})] }),
		side: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Eq, { children: [
				"ŷ = ",
				num(model.intercept, 2),
				" ",
				signed(model.slope, 2),
				" x",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"True line: y = 2.20 + 1.35 x"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readout, { rows: [
					{
						label: "Intercept",
						value: num(model.intercept, 2)
					},
					{
						label: "Slope",
						value: num(model.slope, 2)
					},
					{
						label: "R²",
						value: num(model.r2, 2)
					},
					{
						label: "Corr(e², x)",
						value: num(model.correlation, 2)
					}
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeachingNote, { children: note })
		] })
	});
}
var PRESETS = [
	{
		id: "saddle",
		label: "Saddle",
		coeff: {
			a: .6,
			b: .4,
			c: .2,
			d: -.7
		}
	},
	{
		id: "node",
		label: "Stable node",
		coeff: {
			a: -1.1,
			b: .25,
			c: .15,
			d: -.7
		}
	},
	{
		id: "spiral",
		label: "Stable spiral",
		coeff: {
			a: -.25,
			b: -1.1,
			c: 1,
			d: -.15
		}
	}
];
function classify(a, b, c, d) {
	const trace = a + d;
	const det = a * d - b * c;
	const disc = trace * trace - 4 * det;
	let label = "Degenerate";
	if (det < -.02) label = "Saddle · unstable";
	else if (det > .02 && Math.abs(trace) < .05) label = "Centre";
	else if (det > .02 && trace < 0 && disc >= 0) label = "Stable node";
	else if (det > .02 && trace < 0 && disc < 0) label = "Stable spiral";
	else if (det > .02 && trace > 0 && disc >= 0) label = "Unstable node";
	else if (det > .02 && trace > 0 && disc < 0) label = "Unstable spiral";
	const lambda = disc >= 0 ? `${num((trace + Math.sqrt(disc)) / 2, 2)} , ${num((trace - Math.sqrt(disc)) / 2, 2)}` : `${num(trace / 2, 2)} ± ${num(Math.sqrt(-disc) / 2, 2)} i`;
	return {
		trace,
		det,
		disc,
		label,
		lambda
	};
}
function path(start, coeff, dt, steps) {
	const points = [];
	let x = start.x;
	let y = start.y;
	for (let i = 0; i < steps; i += 1) {
		points.push({
			x,
			y
		});
		const dx = coeff.a * x + coeff.b * y;
		const dy = coeff.c * x + coeff.d * y;
		x += dt * dx;
		y += dt * dy;
		if (!Number.isFinite(x) || Math.hypot(x, y) > 8) break;
	}
	return points;
}
var STARTS = [
	{
		x: 2.2,
		y: 1.4
	},
	{
		x: -2,
		y: 1.6
	},
	{
		x: 1.6,
		y: -1.8
	},
	{
		x: -1.5,
		y: -1.2
	},
	{
		x: .4,
		y: 2.2
	}
];
var STROKES = [
	"forest",
	"ink",
	"gold",
	"forest",
	"ink"
];
function PhaseLab() {
	const [coeff, setCoeff] = (0, import_react.useState)(PRESETS[0].coeff);
	const facts = classify(coeff.a, coeff.b, coeff.c, coeff.d);
	const paths = (0, import_react.useMemo)(() => STARTS.map((start) => path(start, coeff, .06, 70)), [coeff]);
	const set = (key, value) => setCoeff((current) => ({
		...current,
		[key]: value
	}));
	const note = facts.det < 0 ? "The eigenvalues have opposite signs, so the origin is a saddle. One direction comes home and the other leaves. A steady state you can solve for is not the same thing as a steady state the economy will sit on." : facts.trace < 0 && facts.det > 0 && facts.disc < 0 ? "Eigenvalues are complex with a negative real part. Paths spiral into the origin. A displaced price and quantity can overshoot on the way back, and still be stable." : facts.trace < 0 && facts.det > 0 ? "Both eigenvalues are real and negative. Every nearby path walks into the origin without rotating. The steady state is attracting." : facts.trace > 0 && facts.det > 0 ? "The trace is positive and the determinant is positive, so the origin pushes paths away. Local comparative statics around this point are not a resting place." : "The classification is on the boundary — trace near zero or determinant near zero. Nudge a coefficient and the qualitative picture changes.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabFrame, {
		kicker: "Mathematical economics",
		title: "Does the steady state hold?",
		lede: "A linear system in two states. The only equilibrium is the origin. Trace and determinant — which are the sum and product of the eigenvalues — tell you whether nearby points return, spin back, or run away. The same test sits under phase diagrams for dynamic markets.",
		figure: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex flex-wrap gap-2 px-1",
				children: PRESETS.map((preset) => {
					const active = preset.coeff.a === coeff.a && preset.coeff.b === coeff.b && preset.coeff.c === coeff.c && preset.coeff.d === coeff.d;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `h-11 px-3 text-sm font-semibold ${active ? "bg-ink text-paper" : "border border-line text-ink"}`,
						onClick: () => setCoeff(preset.coeff),
						children: preset.label
					}, preset.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EconPlot, {
				xMin: -3,
				xMax: 3,
				yMin: -3,
				yMax: 3,
				xLabel: "State x",
				yLabel: "State y",
				ariaLabel: "Phase portrait of a linear system",
				guides: [{
					axis: "x",
					at: 0,
					stroke: "muted"
				}, {
					axis: "y",
					at: 0,
					stroke: "muted"
				}],
				markers: [{
					x: 0,
					y: 0
				}],
				series: paths.map((points, index) => ({
					points,
					stroke: STROKES[index] ?? "ink",
					width: 1.75
				}))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { items: [{
				stroke: "forest",
				label: "Solution paths into or out of the origin"
			}] })
		] }),
		controls: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "a  (ẋ on x)",
				min: -1.5,
				max: 1.5,
				step: .05,
				value: coeff.a,
				display: num(coeff.a, 2),
				onChange: (value) => set("a", value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "b  (ẋ on y)",
				min: -1.5,
				max: 1.5,
				step: .05,
				value: coeff.b,
				display: num(coeff.b, 2),
				onChange: (value) => set("b", value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "c  (ẏ on x)",
				min: -1.5,
				max: 1.5,
				step: .05,
				value: coeff.c,
				display: num(coeff.c, 2),
				onChange: (value) => set("c", value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "d  (ẏ on y)",
				min: -1.5,
				max: 1.5,
				step: .05,
				value: coeff.d,
				display: num(coeff.d, 2),
				onChange: (value) => set("d", value)
			})
		] }),
		side: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Eq, { children: [
				"ẋ = ",
				num(coeff.a, 2),
				" x + ",
				num(coeff.b, 2),
				" y",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"ẏ = ",
				num(coeff.c, 2),
				" x + ",
				num(coeff.d, 2),
				" y"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readout, { rows: [
					{
						label: "Trace",
						value: num(facts.trace, 2)
					},
					{
						label: "Determinant",
						value: num(facts.det, 2)
					},
					{
						label: "Eigenvalues",
						value: facts.lambda
					},
					{
						label: "Type",
						value: facts.label
					}
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeachingNote, { children: note })
		] })
	});
}
function steady(saving, labour, depreciation, alpha) {
	return (saving / (labour + depreciation)) ** (1 / (1 - alpha));
}
function SolowLab() {
	const [saving, setSaving] = (0, import_react.useState)(.25);
	const [labour, setLabour] = (0, import_react.useState)(.02);
	const [depreciation, setDepreciation] = (0, import_react.useState)(.05);
	const [alpha, setAlpha] = (0, import_react.useState)(.35);
	const [capital, setCapital] = (0, import_react.useState)(4);
	const [playing, setPlaying] = (0, import_react.useState)(true);
	const kStar = steady(saving, labour, depreciation, alpha);
	const breakEven = labour + depreciation;
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		const id = window.setInterval(() => {
			setCapital((current) => {
				const safe = Math.max(current, .02);
				const change = saving * safe ** alpha - breakEven * safe;
				const next = Math.max(.02, safe + .55 * change);
				if (Math.abs(next - kStar) < .01 && Math.abs(change) < .002) return kStar;
				return next;
			});
		}, 90);
		return () => window.clearInterval(id);
	}, [
		playing,
		saving,
		alpha,
		breakEven,
		kStar
	]);
	const kMax = Math.max(kStar * 1.8, capital * 1.2, 6);
	const samples = Array.from({ length: 80 }, (_, index) => kMax * index / 79);
	const invest = samples.map((k) => ({
		x: k,
		y: saving * k ** alpha
	}));
	const replace = samples.map((k) => ({
		x: k,
		y: breakEven * k
	}));
	const output = capital ** alpha;
	const consumption = (1 - saving) * output;
	const note = Math.abs(saving - alpha) < .015 ? `Saving is at the golden-rule rate, which for this production function equals α = ${num(alpha, 2)}. Long-run consumption per worker is as high as the model allows.` : saving < alpha ? `Saving ${num(saving, 2)} is below the golden-rule rate α = ${num(alpha, 2)}. The steady state is to the left of the consumption-maximising capital stock. A higher saving rate would raise long-run consumption, after a transition in which people consume less.` : `Saving ${num(saving, 2)} is above α = ${num(alpha, 2)}. The economy has accumulated past the golden rule: cutting the saving rate would raise long-run consumption.`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabFrame, {
		kicker: "Macroeconomics",
		title: "Where capital stops changing",
		lede: "Output per worker is k to the power α. A fraction s is invested. Break-even investment is the ray (n + δ) k. Capital rises when the curve is above the ray and falls when it is below. The meeting point is the steady state, and the economy converges to it from wherever you start.",
		figure: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EconPlot, {
			xMin: 0,
			xMax: kMax,
			yMin: 0,
			yMax: Math.max(saving * kMax ** alpha, breakEven * kMax) * 1.08,
			xLabel: "Capital per worker",
			yLabel: "Investment",
			ariaLabel: "Solow diagram with saving and break-even investment",
			guides: [{
				axis: "x",
				at: kStar,
				stroke: "muted"
			}],
			markers: [{
				x: kStar,
				y: saving * kStar ** alpha
			}, {
				x: capital,
				y: saving * Math.max(capital, 0) ** alpha
			}],
			series: [{
				stroke: "forest",
				points: invest
			}, {
				stroke: "ink",
				points: replace
			}]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { items: [{
			stroke: "forest",
			label: "Investment  s kᵅ"
		}, {
			stroke: "ink",
			label: "Break-even  (n+δ) k"
		}] })] }),
		controls: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Saving rate",
				min: .05,
				max: .6,
				step: .01,
				value: saving,
				display: num(saving, 2),
				onChange: setSaving
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Population growth",
				min: 0,
				max: .08,
				step: .005,
				value: labour,
				display: num(labour, 3),
				onChange: setLabour
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Depreciation",
				min: .02,
				max: .12,
				step: .005,
				value: depreciation,
				display: num(depreciation, 3),
				onChange: setDepreciation
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Capital share α",
				min: .2,
				max: .55,
				step: .01,
				value: alpha,
				display: num(alpha, 2),
				onChange: setAlpha
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2 sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 bg-ink px-4 text-sm font-semibold text-paper",
					onClick: () => setPlaying((value) => !value),
					children: playing ? "Pause convergence" : "Play convergence"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 border border-line px-4 text-sm font-semibold text-ink",
					onClick: () => setCapital(1),
					children: "Restart from low capital"
				})]
			})
		] }),
		side: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Eq, { children: [
				"y = k",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", { children: num(alpha, 2) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"k* = ( s / (n + δ) )",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", { children: "1/(1−α)" })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readout, { rows: [
					{
						label: "Capital now",
						value: num(capital, 2)
					},
					{
						label: "Steady state k*",
						value: num(kStar, 2)
					},
					{
						label: "Output per worker",
						value: num(output, 2)
					},
					{
						label: "Consumption",
						value: num(consumption, 2)
					},
					{
						label: "Golden-rule s",
						value: num(alpha, 2)
					}
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeachingNote, { children: note })
		] })
	});
}
function StudioPage() {
	const { lab } = Route$1.useSearch();
	const navigate = useNavigate({ from: "/studio" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			"aria-label": "Figures",
			className: "flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible",
			children: labs.map((item) => {
				const active = item.id === lab;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => navigate({ search: { lab: item.id } }),
					className: `h-11 shrink-0 px-3 text-left text-sm font-semibold lg:h-auto lg:px-3 lg:py-3 ${active ? "bg-ink text-paper" : "border border-line bg-cream text-ink"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs font-semibold uppercase tracking-widest opacity-70",
						children: item.kicker
					}), item.name]
				}, item.id);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				lab === "market" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketLab, {}) : null,
				lab === "firm" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FirmLab, {}) : null,
				lab === "islm" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslmLab, {}) : null,
				lab === "solow" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SolowLab, {}) : null,
				lab === "ols" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OlsLab, {}) : null,
				lab === "phase" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhaseLab, {}) : null
			]
		})]
	}) });
}
export { StudioPage as component };
