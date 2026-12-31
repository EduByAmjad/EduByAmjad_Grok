import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { a as MarketLab } from "./market-lab-D4FTQjmp.mjs";
import { t as Shell } from "./shell-U0HnH078.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DDL5N1x3.js
var import_jsx_runtime = require_jsx_runtime();
var INDEX = [
	{
		lab: "market",
		kicker: "Micro",
		title: "Surplus, tax, and elasticity",
		text: "Move a specific tax and separate what is transferred to the treasury from what is destroyed."
	},
	{
		lab: "firm",
		kicker: "Micro",
		title: "Competition against monopoly",
		text: "Same cost curves. The quantity rule changes from P = MC to MR = MC, and a welfare triangle appears."
	},
	{
		lab: "islm",
		kicker: "Macro",
		title: "IS–LM, one shock at a time",
		text: "Spending shifts the goods market. Money shifts the money market. Income and the interest rate are decided together."
	},
	{
		lab: "solow",
		kicker: "Macro",
		title: "Solow, converging",
		text: "Watch capital per worker walk to the steady state, and see whether saving is above or below the golden rule."
	},
	{
		lab: "ols",
		kicker: "Econometrics",
		title: "A fitted line and its residuals",
		text: "Draw a fresh sample. Turn on heteroskedasticity and look for the fan the standard errors assume is not there."
	},
	{
		lab: "phase",
		kicker: "Mathematics",
		title: "Stable, or only solved?",
		text: "Read a two-dimensional linear system from its trace and determinant before you trust the steady state."
	}
];
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl items-start gap-10 px-4 py-12 lg:grid-cols-2 lg:py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold uppercase tracking-widest text-forest",
						children: "Economics · Econometrics · Mathematical economics"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-5xl font-semibold leading-tight text-balance text-ink sm:text-6xl",
						children: "See the model move."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-lg leading-normal text-pretty text-muted",
						children: "EduByAmjad is Dr. Syed Amjad Ali Shah’s visual studio for the diagrams that decide AP, IB, Cambridge 9708, IGCSE, and first-year papers. Change one parameter. Read the new equilibrium. Say why."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/studio",
							search: { lab: "market" },
							className: "inline-flex h-12 items-center bg-forest px-5 font-semibold text-paper",
							children: "Open the studio"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/syllabus",
							className: "inline-flex h-12 items-center border border-ink px-5 font-semibold text-ink",
							children: "Syllabus map"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs font-semibold uppercase tracking-widest text-muted",
								children: "Practice"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-display text-2xl text-ink",
								children: "33 yrs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs font-semibold uppercase tracking-widest text-muted",
								children: "Doctorate"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-display text-2xl text-ink",
								children: "QAU"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs font-semibold uppercase tracking-widest text-muted",
								children: "Boards"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 font-display text-2xl text-ink",
								children: "AP · IB"
							})] })
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketLab, { teaser: true })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-semibold text-ink",
					children: "Six figures, fully worked"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/studio",
					search: { lab: "firm" },
					className: "hidden text-sm font-semibold text-forest sm:inline",
					children: "Start anywhere"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-6 divide-y divide-line border-y border-line",
				children: INDEX.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/studio",
					search: { lab: item.lab },
					className: "group flex items-start gap-4 py-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-8 font-display text-xl tabular-nums text-muted",
							children: String(index + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold uppercase tracking-widest text-forest",
									children: item.kicker
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block font-display text-2xl text-ink",
									children: item.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block max-w-2xl text-muted",
									children: item.text
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "mt-1 size-5 shrink-0 text-ink",
							"aria-hidden": true
						})
					]
				}) }, item.lab))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-ink text-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold uppercase tracking-widest text-gold",
						children: "The lecture habit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-3xl font-semibold leading-tight text-balance",
						children: "A diagram is an argument. If you cannot say which curve moved, and why the equilibrium went with it, the picture is decoration."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-normal",
						children: "Dr. Shah taught this way for decades beside 33 years as a transport economist at Pakistan’s National Highway Authority: Ph.D., Quaid-i-Azam University; M.A., the University of Memphis; M.A., the University of the Punjab."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/about",
						className: "mt-5 inline-flex h-11 items-center font-semibold text-gold",
						children: "About the studio"
					})]
				})]
			})
		})
	] });
}
var SplitComponent = HomePage;
export { SplitComponent as component };
