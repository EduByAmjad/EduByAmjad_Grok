export type LabId = "market" | "firm" | "islm" | "solow" | "ols" | "phase";

export const labs: { id: LabId; name: string; kicker: string }[] = [
  { id: "market", name: "Market", kicker: "Micro" },
  { id: "firm", name: "The firm", kicker: "Micro" },
  { id: "islm", name: "IS–LM", kicker: "Macro" },
  { id: "solow", name: "Solow", kicker: "Macro" },
  { id: "ols", name: "Regression", kicker: "Econometrics" },
  { id: "phase", name: "Phase plane", kicker: "Maths" },
];

export type SyllabusItem = {
  id: string;
  title: string;
  detail: string;
  lab?: LabId;
};

export type Track = {
  id: string;
  title: string;
  boards: string[];
  items: SyllabusItem[];
};

export const tracks: Track[] = [
  {
    id: "micro",
    title: "Microeconomics",
    boards: ["AP Micro", "IB HL/SL", "Cambridge 9708", "IGCSE"],
    items: [
      {
        id: "surplus",
        title: "Consumer and producer surplus",
        detail: "The triangles either side of equilibrium, and what a wedge does to them.",
        lab: "market",
      },
      {
        id: "tax",
        title: "A specific tax and deadweight loss",
        detail: "Buyers’ price, sellers’ price, revenue, and the triangle that nobody receives.",
        lab: "market",
      },
      {
        id: "elasticity",
        title: "Elasticity along a straight demand curve",
        detail: "The same slope is elastic up high and inelastic down low.",
        lab: "market",
      },
      {
        id: "shutdown",
        title: "Short-run supply of a competitive firm",
        detail: "Produce where P = MC, but only if price covers average variable cost.",
        lab: "firm",
      },
      {
        id: "monopoly",
        title: "Monopoly, the Lerner index, and deadweight loss",
        detail: "MR = MC is not P = MC. The gap is market power, and it leaves a welfare triangle.",
        lab: "firm",
      },
    ],
  },
  {
    id: "macro",
    title: "Macroeconomics",
    boards: ["AP Macro", "IB HL/SL", "Cambridge 9708", "University"],
    items: [
      {
        id: "is",
        title: "Why IS slopes down",
        detail: "A higher interest rate discourages investment, so goods-market equilibrium income is lower.",
        lab: "islm",
      },
      {
        id: "lm",
        title: "Why LM slopes up",
        detail: "Higher income raises money demand, so the interest rate must rise to clear a fixed money stock.",
        lab: "islm",
      },
      {
        id: "policy",
        title: "Fiscal and monetary shocks together",
        detail: "G moves IS. M moves LM. Income and the interest rate are the joint outcome.",
        lab: "islm",
      },
      {
        id: "steady",
        title: "Solow steady state",
        detail: "Capital settles where saving exactly covers break-even investment.",
        lab: "solow",
      },
      {
        id: "golden",
        title: "Golden-rule saving",
        detail: "For y = k^α the saving rate that maximises long-run consumption is α.",
        lab: "solow",
      },
    ],
  },
  {
    id: "metrics",
    title: "Econometrics",
    boards: ["University", "IB HL", "AP Statistics crossover"],
    items: [
      {
        id: "ols",
        title: "The OLS line and R²",
        detail: "Intercept, slope, and how much of the variance the line actually captures.",
        lab: "ols",
      },
      {
        id: "hetero",
        title: "Seeing heteroskedasticity",
        detail: "A fan in the residuals. The fit can stay unbiased while the usual standard errors fail.",
        lab: "ols",
      },
      {
        id: "serial",
        title: "Serial correlation, next to the studio",
        detail: "Errors that remember the past. The channel lecture works the AR(1) case in full.",
      },
    ],
  },
  {
    id: "math",
    title: "Mathematical economics",
    boards: ["University", "Cambridge 9708", "IB HL"],
    items: [
      {
        id: "phase",
        title: "Stability from trace and determinant",
        detail: "Node, spiral, or saddle — read it off the eigenvalues before you trust a steady state.",
        lab: "phase",
      },
      {
        id: "eigen",
        title: "Eigenvalues in an economic system",
        detail: "Diagonalisation and stability, as taught on the EduByAmjad channel.",
      },
      {
        id: "cramer",
        title: "Market equilibrium as a linear system",
        detail: "Cramer’s rule is the same comparative statics, written as a matrix.",
      },
    ],
  },
];

export const channelVideos = [
  {
    href: "https://www.youtube.com/watch?v=hpBJcg5hFCQ",
    title: "Solow Growth Model Explained | Steady State and Why Economies Converge",
    meta: "Macro · 10:51",
  },
  {
    href: "https://www.youtube.com/watch?v=pe4BxS21kzE",
    title: "Why the Firm’s Supply Curve Comes from MC (Above AVC)",
    meta: "Micro · 5:05",
  },
  {
    href: "https://www.youtube.com/watch?v=fQIqoQstjA4",
    title: "Serial Correlation in Regression Errors | AR(1), OLS and Residuals",
    meta: "Econometrics · 23:09",
  },
  {
    href: "https://www.youtube.com/watch?v=J4VYDX-BiCg",
    title: "Eigenvalues and Eigenvectors in Economics | Stability and Diagonalization",
    meta: "Mathematical economics · 6:21",
  },
];

export const shorts = [
  {
    href: "https://www.youtube.com/shorts/RiPCzUjKb60",
    title: "Why Solow converges but Harrod–Domar fails",
  },
  {
    href: "https://www.youtube.com/shorts/6sagkiM2mLQ",
    title: "Why Harrod–Domar is unstable, against Solow",
  },
  {
    href: "https://www.youtube.com/shorts/x_-yvvY8dZo",
    title: "Why economic variables remember the past",
  },
  {
    href: "https://www.youtube.com/shorts/JVZjKqnI7yU",
    title: "What a correlogram is showing",
  },
  {
    href: "https://www.youtube.com/shorts/WFXjayft1Oo",
    title: "Is autocorrelation significant? The z-test",
  },
];
