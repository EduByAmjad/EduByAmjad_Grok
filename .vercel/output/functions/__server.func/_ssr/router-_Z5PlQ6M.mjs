import { r as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, _ as createFileRoute, d as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, qt as require_react, u as Scripts, v as createRootRoute, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-_Z5PlQ6M.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-DRuk9cJx.css";
var APP_NAME = "EduByAmjad";
var Route$4 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Visual studio for economics, econometrics, and mathematical economics by Dr. Syed Amjad Ali Shah. Move the diagrams used in AP, IB, Cambridge 9708, IGCSE, and university courses."
			},
			{
				name: "theme-color",
				content: "#0b1f33"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,520;9..144,640&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$3 = () => import("./routes-DDL5N1x3.mjs");
var Route$3 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "EduByAmjad — See the model move" }, {
		name: "description",
		content: "Interactive economics diagrams by Dr. Syed Amjad Ali Shah: tax wedges, monopoly, IS–LM, Solow, regression, and phase stability."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./about-BxqMk_z9.mjs");
var Route$2 = createFileRoute("/about")({
	head: () => ({ meta: [{ title: "About — EduByAmjad" }, {
		name: "description",
		content: "EduByAmjad is the visual economics studio of Dr. Syed Amjad Ali Shah, for AP, IB, Cambridge, IGCSE, and university learners."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var labs = [
	{
		id: "market",
		name: "Market",
		kicker: "Micro"
	},
	{
		id: "firm",
		name: "The firm",
		kicker: "Micro"
	},
	{
		id: "islm",
		name: "IS–LM",
		kicker: "Macro"
	},
	{
		id: "solow",
		name: "Solow",
		kicker: "Macro"
	},
	{
		id: "ols",
		name: "Regression",
		kicker: "Econometrics"
	},
	{
		id: "phase",
		name: "Phase plane",
		kicker: "Maths"
	}
];
var tracks = [
	{
		id: "micro",
		title: "Microeconomics",
		boards: [
			"AP Micro",
			"IB HL/SL",
			"Cambridge 9708",
			"IGCSE"
		],
		items: [
			{
				id: "surplus",
				title: "Consumer and producer surplus",
				detail: "The triangles either side of equilibrium, and what a wedge does to them.",
				lab: "market"
			},
			{
				id: "tax",
				title: "A specific tax and deadweight loss",
				detail: "Buyers’ price, sellers’ price, revenue, and the triangle that nobody receives.",
				lab: "market"
			},
			{
				id: "elasticity",
				title: "Elasticity along a straight demand curve",
				detail: "The same slope is elastic up high and inelastic down low.",
				lab: "market"
			},
			{
				id: "shutdown",
				title: "Short-run supply of a competitive firm",
				detail: "Produce where P = MC, but only if price covers average variable cost.",
				lab: "firm"
			},
			{
				id: "monopoly",
				title: "Monopoly, the Lerner index, and deadweight loss",
				detail: "MR = MC is not P = MC. The gap is market power, and it leaves a welfare triangle.",
				lab: "firm"
			}
		]
	},
	{
		id: "macro",
		title: "Macroeconomics",
		boards: [
			"AP Macro",
			"IB HL/SL",
			"Cambridge 9708",
			"University"
		],
		items: [
			{
				id: "is",
				title: "Why IS slopes down",
				detail: "A higher interest rate discourages investment, so goods-market equilibrium income is lower.",
				lab: "islm"
			},
			{
				id: "lm",
				title: "Why LM slopes up",
				detail: "Higher income raises money demand, so the interest rate must rise to clear a fixed money stock.",
				lab: "islm"
			},
			{
				id: "policy",
				title: "Fiscal and monetary shocks together",
				detail: "G moves IS. M moves LM. Income and the interest rate are the joint outcome.",
				lab: "islm"
			},
			{
				id: "steady",
				title: "Solow steady state",
				detail: "Capital settles where saving exactly covers break-even investment.",
				lab: "solow"
			},
			{
				id: "golden",
				title: "Golden-rule saving",
				detail: "For y = k^α the saving rate that maximises long-run consumption is α.",
				lab: "solow"
			}
		]
	},
	{
		id: "metrics",
		title: "Econometrics",
		boards: [
			"University",
			"IB HL",
			"AP Statistics crossover"
		],
		items: [
			{
				id: "ols",
				title: "The OLS line and R²",
				detail: "Intercept, slope, and how much of the variance the line actually captures.",
				lab: "ols"
			},
			{
				id: "hetero",
				title: "Seeing heteroskedasticity",
				detail: "A fan in the residuals. The fit can stay unbiased while the usual standard errors fail.",
				lab: "ols"
			},
			{
				id: "serial",
				title: "Serial correlation, next to the studio",
				detail: "Errors that remember the past. The channel lecture works the AR(1) case in full."
			}
		]
	},
	{
		id: "math",
		title: "Mathematical economics",
		boards: [
			"University",
			"Cambridge 9708",
			"IB HL"
		],
		items: [
			{
				id: "phase",
				title: "Stability from trace and determinant",
				detail: "Node, spiral, or saddle — read it off the eigenvalues before you trust a steady state.",
				lab: "phase"
			},
			{
				id: "eigen",
				title: "Eigenvalues in an economic system",
				detail: "Diagonalisation and stability, as taught on the EduByAmjad channel."
			},
			{
				id: "cramer",
				title: "Market equilibrium as a linear system",
				detail: "Cramer’s rule is the same comparative statics, written as a matrix."
			}
		]
	}
];
var channelVideos = [
	{
		href: "https://www.youtube.com/watch?v=hpBJcg5hFCQ",
		title: "Solow Growth Model Explained | Steady State and Why Economies Converge",
		meta: "Macro · 10:51"
	},
	{
		href: "https://www.youtube.com/watch?v=pe4BxS21kzE",
		title: "Why the Firm’s Supply Curve Comes from MC (Above AVC)",
		meta: "Micro · 5:05"
	},
	{
		href: "https://www.youtube.com/watch?v=fQIqoQstjA4",
		title: "Serial Correlation in Regression Errors | AR(1), OLS and Residuals",
		meta: "Econometrics · 23:09"
	},
	{
		href: "https://www.youtube.com/watch?v=J4VYDX-BiCg",
		title: "Eigenvalues and Eigenvectors in Economics | Stability and Diagonalization",
		meta: "Mathematical economics · 6:21"
	}
];
var shorts = [
	{
		href: "https://www.youtube.com/shorts/RiPCzUjKb60",
		title: "Why Solow converges but Harrod–Domar fails"
	},
	{
		href: "https://www.youtube.com/shorts/6sagkiM2mLQ",
		title: "Why Harrod–Domar is unstable, against Solow"
	},
	{
		href: "https://www.youtube.com/shorts/x_-yvvY8dZo",
		title: "Why economic variables remember the past"
	},
	{
		href: "https://www.youtube.com/shorts/JVZjKqnI7yU",
		title: "What a correlogram is showing"
	},
	{
		href: "https://www.youtube.com/shorts/WFXjayft1Oo",
		title: "Is autocorrelation significant? The z-test"
	}
];
var $$splitComponentImporter$1 = () => import("./studio-DiCM8SrK.mjs");
function isLab(value) {
	return typeof value === "string" && labs.some((lab) => lab.id === value);
}
var Route$1 = createFileRoute("/studio")({
	validateSearch: (search) => ({ lab: isLab(search.lab) ? search.lab : "market" }),
	head: () => ({ meta: [{ title: "Studio — EduByAmjad" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./syllabus-FI4hTGWa.mjs");
var Route = createFileRoute("/syllabus")({
	head: () => ({ meta: [{ title: "Syllabus — EduByAmjad" }, {
		name: "description",
		content: "A revision map for AP, IB, Cambridge 9708, IGCSE, and university quantitative economics, tied to interactive figures."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$3.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$4
	}),
	AboutRoute: Route$2.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$4
	}),
	StudioRoute: Route$1.update({
		id: "/studio",
		path: "/studio",
		getParentRoute: () => Route$4
	}),
	SyllabusRoute: Route.update({
		id: "/syllabus",
		path: "/syllabus",
		getParentRoute: () => Route$4
	})
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { shorts as a, labs as i, Route$1 as n, tracks as o, channelVideos as r, router_exports as t };
