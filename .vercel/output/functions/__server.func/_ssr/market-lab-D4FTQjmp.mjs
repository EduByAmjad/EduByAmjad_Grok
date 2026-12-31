import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, qt as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/market-lab-D4FTQjmp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STROKE = {
	forest: "var(--color-forest)",
	ink: "var(--color-ink)",
	gold: "var(--color-gold)",
	muted: "var(--color-muted)"
};
function niceTick(value) {
	if (!Number.isFinite(value)) return "";
	const abs = Math.abs(value);
	if (abs >= 100) return value.toFixed(0);
	if (abs >= 10) return value.toFixed(abs >= 40 ? 0 : 1);
	return value.toFixed(1);
}
function ticks(min, max, count) {
	if (!(max > min)) return [min];
	return Array.from({ length: count }, (_, i) => min + (max - min) * i / (count - 1));
}
function EconPlot({ xMin, xMax, yMin, yMax, xLabel, yLabel, series, areas = [], guides = [], markers = [], ariaLabel }) {
	const host = (0, import_react.useRef)(null);
	const [width, setWidth] = (0, import_react.useState)(640);
	const clipId = `plot-${(0, import_react.useId)().replace(/:/g, "")}`;
	(0, import_react.useEffect)(() => {
		const el = host.current;
		if (!el) return;
		const measure = () => setWidth(Math.max(280, Math.round(el.clientWidth)));
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	const height = Math.max(240, Math.round(width * .62));
	const padL = width < 420 ? 40 : 52;
	const padR = 14;
	const padT = 14;
	const padB = 36;
	const innerW = Math.max(1, width - padL - padR);
	const innerH = Math.max(1, height - padT - padB);
	const sx = (x) => padL + (x - xMin) / (xMax - xMin) * innerW;
	const sy = (y) => padT + (1 - (y - yMin) / (yMax - yMin)) * innerH;
	const dOf = (pts) => pts.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y)).map((p, i) => `${i === 0 ? "M" : "L"}${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
	const xt = ticks(xMin, xMax, width < 420 ? 4 : 5);
	const yt = ticks(yMin, yMax, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: host,
		className: "w-full min-w-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: `0 0 ${width} ${height}`,
			className: "h-auto w-full",
			role: "img",
			"aria-label": ariaLabel,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: padL,
					y: padT,
					width: innerW,
					height: innerH,
					fill: "var(--color-cream)"
				}),
				xt.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: sx(tick),
					x2: sx(tick),
					y1: padT,
					y2: padT + innerH,
					stroke: "var(--color-line)"
				}, `x-${tick}`)),
				yt.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					y1: sy(tick),
					y2: sy(tick),
					x1: padL,
					x2: padL + innerW,
					stroke: "var(--color-line)"
				}, `y-${tick}`)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("clipPath", {
					id: clipId,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: padL,
						y: padT,
						width: innerW,
						height: innerH
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					clipPath: `url(#${clipId})`,
					children: [
						areas.map((area, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: `${dOf(area.points)} Z`,
							fill: STROKE[area.fill],
							opacity: area.opacity ?? .18
						}, `a-${index}`)),
						guides.map((guide, index) => guide.axis === "x" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: sx(guide.at),
							x2: sx(guide.at),
							y1: padT,
							y2: padT + innerH,
							stroke: STROKE[guide.stroke ?? "muted"],
							strokeDasharray: "4 4"
						}, `g-${index}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							y1: sy(guide.at),
							y2: sy(guide.at),
							x1: padL,
							x2: padL + innerW,
							stroke: STROKE[guide.stroke ?? "muted"],
							strokeDasharray: "4 4"
						}, `g-${index}`)),
						series.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: dOf(line.points),
							fill: "none",
							stroke: STROKE[line.stroke],
							strokeWidth: line.width ?? 2.25,
							strokeDasharray: line.dash,
							strokeLinejoin: "round",
							strokeLinecap: "round"
						}, `s-${index}`)),
						markers.map((marker, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: sx(marker.x),
							cy: sy(marker.y),
							r: 5,
							fill: "var(--color-cream)",
							stroke: "var(--color-ink)",
							strokeWidth: 2
						}, `m-${index}`))
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: padL,
					x2: padL + innerW,
					y1: padT + innerH,
					y2: padT + innerH,
					stroke: "var(--color-ink)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: padL,
					x2: padL,
					y1: padT,
					y2: padT + innerH,
					stroke: "var(--color-ink)"
				}),
				xt.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: sx(tick),
					y: height - 16,
					textAnchor: "middle",
					fill: "var(--color-muted)",
					fontSize: 12,
					fontFamily: "Source Sans 3, sans-serif",
					children: niceTick(tick)
				}, `xt-${tick}`)),
				yt.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: padL - 8,
					y: sy(tick) + 4,
					textAnchor: "end",
					fill: "var(--color-muted)",
					fontSize: 12,
					fontFamily: "Source Sans 3, sans-serif",
					children: niceTick(tick)
				}, `yt-${tick}`)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: padL + innerW / 2,
					y: height - 2,
					textAnchor: "middle",
					fill: "var(--color-ink)",
					fontSize: 12,
					fontFamily: "Source Sans 3, sans-serif",
					children: xLabel
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: 14,
					y: padT + innerH / 2,
					textAnchor: "middle",
					fill: "var(--color-ink)",
					fontSize: 12,
					fontFamily: "Source Sans 3, sans-serif",
					transform: `rotate(-90 14 ${padT + innerH / 2})`,
					children: yLabel
				})
			]
		})
	});
}
var SWATCH = {
	forest: "bg-forest",
	ink: "bg-ink",
	gold: "bg-gold",
	muted: "bg-muted"
};
function Legend({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-3 flex flex-wrap gap-x-4 gap-y-2",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-center gap-2 text-sm text-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-0.5 w-6 ${SWATCH[item.stroke]}` }), item.label]
		}, item.label))
	});
}
function SliderField({ label, value, min, max, step, onChange, display }) {
	const id = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-baseline justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: id,
			className: "text-sm font-semibold text-ink",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-xl tabular-nums text-ink",
			children: display
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		id,
		type: "range",
		min,
		max,
		step,
		value,
		onChange: (event) => onChange(Number(event.target.value))
	})] });
}
function Readout({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-b border-line py-2.5 last:border-b-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-sm text-muted",
			children: row.label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-display text-2xl leading-tight tabular-nums text-ink",
			children: row.value
		})]
	}, row.label)) });
}
function LabFrame({ kicker, title, lede, controls, figure, side }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold uppercase tracking-widest text-forest",
			children: kicker
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-1 font-display text-3xl font-semibold text-balance text-ink sm:text-4xl",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 max-w-3xl text-pretty leading-normal text-muted",
			children: lede
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid items-start gap-6 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border border-line bg-cream px-2 py-3 sm:px-3",
					children: figure
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2",
					children: controls
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "min-w-0 border border-line bg-cream p-4",
				children: side
			})]
		})
	] });
}
function TeachingNote({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-4 border-l-2 border-forest pl-3 text-sm leading-normal text-ink",
		children
	});
}
function Eq({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-sm tabular-nums text-ink",
		children
	});
}
function num(value, digits = 2) {
	if (!Number.isFinite(value)) return "—";
	return value.toLocaleString("en-US", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
}
function signed(value, digits = 2) {
	if (!Number.isFinite(value)) return "—";
	const body = num(Math.abs(value), digits);
	if (value > 5e-4) return `+${body}`;
	if (value < -5e-4) return `−${body}`;
	return num(0, digits);
}
var SUPPLY_SLOPE = 1;
function solveMarket(demand, slope, cost, tax) {
	const gap = demand - cost;
	const width = slope + SUPPLY_SLOPE;
	const qFree = gap > 0 ? gap / width : 0;
	const pFree = demand - slope * qFree;
	const q = gap > tax ? (gap - tax) / width : 0;
	const priceBuyer = q > 0 ? demand - slope * q : demand;
	const priceSeller = q > 0 ? priceBuyer - tax : cost;
	return {
		qFree,
		pFree,
		q,
		priceBuyer,
		priceSeller,
		cs: q > 0 ? .5 * (demand - priceBuyer) * q : 0,
		ps: q > 0 ? .5 * (priceSeller - cost) * q : 0,
		revenue: tax * q,
		dwl: qFree > 0 ? .5 * (qFree - q) * (q > 0 ? tax : gap) : 0,
		elasticity: q > 0 ? -(priceBuyer / (slope * q)) : null
	};
}
function elasticityWords(elasticity) {
	if (elasticity == null) return "No trade";
	const magnitude = Math.abs(elasticity);
	const kind = magnitude > 1.05 ? "elastic" : magnitude < .95 ? "inelastic" : "unit elastic";
	return `${num(elasticity, 2)} · ${kind}`;
}
function MarketLab({ teaser = false }) {
	const [demand, setDemand] = (0, import_react.useState)(90);
	const [slope, setSlope] = (0, import_react.useState)(1.1);
	const [cost, setCost] = (0, import_react.useState)(10);
	const [tax, setTax] = (0, import_react.useState)(12);
	const model = solveMarket(demand, slope, cost, tax);
	const xMax = Math.max(demand / slope, model.qFree, 8) * 1.12;
	const yMax = demand * 1.06;
	const qLine = [0, xMax];
	const areas = model.q > 0 ? [
		{
			fill: "forest",
			opacity: .2,
			points: [
				{
					x: 0,
					y: model.priceBuyer
				},
				{
					x: 0,
					y: demand
				},
				{
					x: model.q,
					y: model.priceBuyer
				}
			]
		},
		{
			fill: "ink",
			opacity: .12,
			points: [
				{
					x: 0,
					y: cost
				},
				{
					x: model.q,
					y: model.priceSeller
				},
				{
					x: 0,
					y: model.priceSeller
				}
			]
		},
		{
			fill: "gold",
			opacity: .35,
			points: [
				{
					x: 0,
					y: model.priceSeller
				},
				{
					x: 0,
					y: model.priceBuyer
				},
				{
					x: model.q,
					y: model.priceBuyer
				},
				{
					x: model.q,
					y: model.priceSeller
				}
			]
		},
		...tax > .2 ? [{
			fill: "ink",
			opacity: .28,
			points: [
				{
					x: model.q,
					y: model.priceBuyer
				},
				{
					x: model.qFree,
					y: model.pFree
				},
				{
					x: model.q,
					y: model.priceSeller
				}
			]
		}] : []
	] : [];
	const figure = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EconPlot, {
		xMin: 0,
		xMax,
		yMin: 0,
		yMax,
		xLabel: "Quantity",
		yLabel: "Price",
		ariaLabel: "Demand, supply, and the tax wedge",
		areas,
		guides: model.q > 0 ? [
			{
				axis: "x",
				at: model.q
			},
			{
				axis: "y",
				at: model.priceBuyer,
				stroke: "forest"
			},
			{
				axis: "y",
				at: model.priceSeller,
				stroke: "gold"
			}
		] : [],
		markers: model.q > 0 ? [{
			x: model.q,
			y: model.priceBuyer
		}, {
			x: model.q,
			y: model.priceSeller
		}] : [],
		series: [
			{
				stroke: "forest",
				label: "Demand",
				points: qLine.map((q) => ({
					x: q,
					y: demand - slope * q
				}))
			},
			{
				stroke: "ink",
				label: "Supply",
				dash: tax > 0 ? "5 4" : void 0,
				points: qLine.map((q) => ({
					x: q,
					y: cost + SUPPLY_SLOPE * q
				}))
			},
			...tax > 0 ? [{
				stroke: "gold",
				label: "Supply + tax",
				points: qLine.map((q) => ({
					x: q,
					y: cost + tax + SUPPLY_SLOPE * q
				}))
			}] : []
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { items: [
		{
			stroke: "forest",
			label: "Demand"
		},
		{
			stroke: "ink",
			label: tax > 0 ? "Supply before tax" : "Supply"
		},
		...tax > 0 ? [{
			stroke: "gold",
			label: "Supply with tax"
		}] : []
	] })] });
	const note = model.q <= 0 ? "The tax is wider than the gap between what buyers will pay and what sellers need. Quantity falls to zero, and deadweight loss is the entire pre-tax surplus." : tax < .2 ? `Equilibrium is ${num(model.q, 1)} units at price ${num(model.priceBuyer, 1)}. Elasticity at that point is ${elasticityWords(model.elasticity)}: on a straight demand curve, the top of the line is elastic and the bottom is inelastic.` : `Buyers pay ${num(model.priceBuyer, 1)} and sellers keep ${num(model.priceSeller, 1)}. The state collects ${num(model.revenue, 1)}. The ink wedge back to the old quantity is deadweight loss of ${num(model.dwl, 1)} — surplus that the tax destroys rather than transfers.`;
	if (teaser) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border border-line bg-cream p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-widest text-forest",
				children: "Live figure"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 font-display text-2xl font-semibold text-balance text-ink",
				children: "Drag the tax. Watch the wedge."
			}),
			figure,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
					label: "Specific tax",
					min: 0,
					max: 40,
					step: 1,
					value: tax,
					display: num(tax, 0),
					onChange: setTax
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readout, { rows: [
				{
					label: "Buyers pay",
					value: model.q > 0 ? num(model.priceBuyer, 1) : "—"
				},
				{
					label: "Sellers receive",
					value: model.q > 0 ? num(model.priceSeller, 1) : "—"
				},
				{
					label: "Deadweight loss",
					value: num(model.dwl, 1)
				}
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/studio",
				search: { lab: "market" },
				className: "mt-4 inline-flex h-11 items-center font-semibold text-forest",
				children: "Open this figure in the studio"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LabFrame, {
		kicker: "Microeconomics",
		title: "Who pays the tax?",
		lede: "A straight demand curve and a unit-slope supply curve. A specific tax drives a wedge between the price buyers pay and the price sellers keep. Consumer surplus is the forest tint, producer surplus the pale ink, tax revenue the gold band.",
		figure,
		controls: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Demand intercept",
				min: 40,
				max: 140,
				step: 1,
				value: demand,
				display: num(demand, 0),
				onChange: setDemand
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
				label: "Supply intercept",
				min: 0,
				max: 40,
				step: 1,
				value: cost,
				display: num(cost, 0),
				onChange: setCost
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderField, {
				label: "Specific tax",
				min: 0,
				max: 50,
				step: 1,
				value: tax,
				display: num(tax, 0),
				onChange: setTax
			})
		] }),
		side: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Eq, { children: [
				"Demand: P = ",
				num(demand, 0),
				" − ",
				num(slope, 1),
				" Q",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"Supply: P = ",
				num(cost, 0),
				" + Q",
				tax > 0 ? ` + ${num(tax, 0)}` : ""
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Readout, { rows: [
					{
						label: "Quantity",
						value: num(model.q, 1)
					},
					{
						label: "Buyers’ price",
						value: model.q > 0 ? num(model.priceBuyer, 1) : "—"
					},
					{
						label: "Sellers’ price",
						value: model.q > 0 ? num(model.priceSeller, 1) : "—"
					},
					{
						label: "Consumer surplus",
						value: num(model.cs, 1)
					},
					{
						label: "Producer surplus",
						value: num(model.ps, 1)
					},
					{
						label: "Tax revenue",
						value: num(model.revenue, 1)
					},
					{
						label: "Deadweight loss",
						value: num(model.dwl, 1)
					},
					{
						label: "Elasticity",
						value: elasticityWords(model.elasticity)
					}
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeachingNote, { children: note })
		] })
	});
}
export { MarketLab as a, TeachingNote as c, Legend as i, num as l, Eq as n, Readout as o, LabFrame as r, SliderField as s, EconPlot as t, signed as u };
