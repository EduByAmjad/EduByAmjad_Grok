import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Shell } from "./shell-U0HnH078.mjs";
// node_modules/.nitro/vite/services/ssr/assets/about-BxqMk_z9.js
var import_jsx_runtime = require_jsx_runtime();
var FACTS = [
	["Ph.D. Economics, 2010", "Quaid-i-Azam University, Islamabad"],
	["M.A. Economics, 1990", "University of Memphis"],
	["M.A. Economics, 1987", "University of the Punjab, Lahore"],
	["Applied work", "Transport economist, National Highway Authority, Pakistan — 33 years"]
];
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-widest text-forest",
				children: "About"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 max-w-3xl font-display text-4xl font-semibold text-balance text-ink sm:text-5xl",
				children: "Clear diagrams for quantitative economics."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg leading-normal text-ink",
							children: "EduByAmjad is a visual learning project by Dr. Syed Amjad Ali Shah. The aim is the same one on his channel and code repository: make economics, econometrics, and mathematical economics rigorous without leaving the picture behind."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 leading-normal text-muted",
							children: "This studio is the part you can move. A tax, a money stock, a saving rate, a cloud of residuals, a phase portrait. Each figure writes the equilibrium and a sentence you could put in an exam answer. The narrated lectures, and the Wolfram Mathematica notebooks behind them, stay on YouTube and GitHub."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 leading-normal text-muted",
							children: "Teachers may embed the channel’s videos in Canvas, Moodle, Blackboard, or Google Classroom. Please keep the link credit to EduByAmjad. Notebooks in the public repository can be downloaded, edited, and run."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/studio",
								search: { lab: "islm" },
								className: "inline-flex h-12 items-center bg-forest px-5 font-semibold text-paper",
								children: "Try IS–LM"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://github.com/EduByAmjad/EduByAmjad-code",
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex h-12 items-center border border-ink px-5 font-semibold text-ink",
								children: "Notebooks on GitHub"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "border-t border-line",
					children: FACTS.map(([term, detail]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-line py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-semibold text-ink",
							children: term
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-muted",
							children: detail
						})]
					}, term))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-12 border border-line bg-cream p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl text-ink",
					children: "What the channel covers"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 grid gap-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-ink",
							children: "Micro and macro"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Surplus, deadweight loss, market structure, IS–LM, and the multiplier."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-ink",
							children: "Econometrics"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Regression diagnostics, heteroskedasticity, serial correlation, and VAR lag choice, in EViews, R, and Stata as well as Mathematica."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-ink",
							children: "Mathematical economics"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Matrices, Cramer’s rule, constrained optimisation, eigenvalues, and phase diagrams."
						})] })
					]
				})]
			})
		]
	}) });
}
export { AboutPage as component };
