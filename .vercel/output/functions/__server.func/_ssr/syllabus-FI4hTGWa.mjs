import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Check } from "../_libs/lucide-react.mjs";
import { t as Shell } from "./shell-U0HnH078.mjs";
import { a as shorts, o as tracks, r as channelVideos } from "./router-_Z5PlQ6M.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/syllabus-FI4hTGWa.js
var import_jsx_runtime = require_jsx_runtime();
var useProgress = create()(persist((set) => ({
	revised: {},
	toggle: (id) => set((state) => ({ revised: {
		...state.revised,
		[id]: !state.revised[id]
	} }))
}), { name: "edubyamjad-revision" }));
function SyllabusPage() {
	const revised = useProgress((state) => state.revised);
	const toggle = useProgress((state) => state.toggle);
	const total = tracks.reduce((sum, track) => sum + track.items.length, 0);
	const done = tracks.reduce((sum, track) => sum + track.items.filter((item) => revised[item.id]).length, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-widest text-forest",
				children: "Revision map"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 max-w-3xl font-display text-4xl font-semibold text-balance text-ink sm:text-5xl",
				children: "The syllabus, attached to a figure."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-pretty text-muted",
				children: "Mark a topic once you can move the diagram and say the sentence. Progress stays in this browser. Boards covered: AP, IB HL and SL, Cambridge International A-Level 9708, IGCSE, and a first university course."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 font-display text-2xl tabular-nums text-ink",
				children: [
					done,
					" of ",
					total,
					" marked"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-10",
				children: tracks.map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-labelledby": `track-${track.id}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: `track-${track.id}`,
							className: "font-display text-2xl text-ink",
							children: track.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "flex flex-wrap gap-2",
							children: track.boards.map((board) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border border-line px-2 py-1 text-xs font-semibold text-ink",
								children: board
							}, board))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-line",
						children: track.items.map((item) => {
							const on = Boolean(revised[item.id]);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "grid gap-3 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": on,
										onClick: () => toggle(item.id),
										className: `inline-flex h-11 items-center gap-2 px-3 text-sm font-semibold ${on ? "bg-forest text-paper" : "border border-line text-ink"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "size-4",
											"aria-hidden": true
										}), on ? "Revised" : "Mark"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-ink",
											children: item.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted",
											children: item.detail
										})]
									}),
									item.lab ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/studio",
										search: { lab: item.lab },
										className: "inline-flex h-11 items-center text-sm font-semibold text-forest",
										children: "Open figure"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-muted",
										children: "On the channel"
									})
								]
							}, item.id);
						})
					})]
				}, track.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-14 border-t border-line pt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl text-ink",
						children: "From the channel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-muted",
						children: "Lectures on the EduByAmjad YouTube channel. The studio is the companion you can drag; these are the narrated versions."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 divide-y divide-line border-y border-line",
						children: channelVideos.map((video) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: video.href,
							target: "_blank",
							rel: "noreferrer",
							className: "flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-ink",
								children: video.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-sm text-muted",
								children: video.meta
							})]
						}) }, video.href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-8 font-display text-xl text-ink",
						children: "Sixty-second revisions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 grid gap-2 sm:grid-cols-2",
						children: shorts.map((video) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: video.href,
							target: "_blank",
							rel: "noreferrer",
							className: "block border border-line bg-cream px-3 py-3 text-sm font-semibold text-ink",
							children: video.title
						}) }, video.href))
					})
				]
			})
		]
	}) });
}
export { SyllabusPage as component };
