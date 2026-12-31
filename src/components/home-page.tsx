import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { MarketLab } from "@/components/labs/market-lab";
import { Shell } from "@/components/shell";
import type { LabId } from "@/data/curriculum";

const INDEX: { lab: LabId; kicker: string; title: string; text: string }[] = [
  {
    lab: "market",
    kicker: "Micro",
    title: "Surplus, tax, and elasticity",
    text: "Move a specific tax and separate what is transferred to the treasury from what is destroyed.",
  },
  {
    lab: "firm",
    kicker: "Micro",
    title: "Competition against monopoly",
    text: "Same cost curves. The quantity rule changes from P = MC to MR = MC, and a welfare triangle appears.",
  },
  {
    lab: "islm",
    kicker: "Macro",
    title: "IS–LM, one shock at a time",
    text: "Spending shifts the goods market. Money shifts the money market. Income and the interest rate are decided together.",
  },
  {
    lab: "solow",
    kicker: "Macro",
    title: "Solow, converging",
    text: "Watch capital per worker walk to the steady state, and see whether saving is above or below the golden rule.",
  },
  {
    lab: "ols",
    kicker: "Econometrics",
    title: "A fitted line and its residuals",
    text: "Draw a fresh sample. Turn on heteroskedasticity and look for the fan the standard errors assume is not there.",
  },
  {
    lab: "phase",
    kicker: "Mathematics",
    title: "Stable, or only solved?",
    text: "Read a two-dimensional linear system from its trace and determinant before you trust the steady state.",
  },
];

export function HomePage() {
  return (
    <Shell>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-forest">
              Economics · Econometrics · Mathematical economics
            </p>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-tight text-balance text-ink sm:text-6xl">
              See the model move.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-normal text-pretty text-muted">
              EduByAmjad is Dr. Syed Amjad Ali Shah’s visual studio for the diagrams that decide
              AP, IB, Cambridge 9708, IGCSE, and first-year papers. Change one parameter. Read the
              new equilibrium. Say why.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/studio"
                search={{ lab: "market" }}
                className="inline-flex h-12 items-center bg-forest px-5 font-semibold text-paper"
              >
                Open the studio
              </Link>
              <Link
                to="/syllabus"
                className="inline-flex h-12 items-center border border-ink px-5 font-semibold text-ink"
              >
                Syllabus map
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Practice</dt>
                <dd className="mt-1 font-display text-2xl text-ink">33 yrs</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Doctorate</dt>
                <dd className="mt-1 font-display text-2xl text-ink">QAU</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Boards</dt>
                <dd className="mt-1 font-display text-2xl text-ink">AP · IB</dd>
              </div>
            </dl>
          </div>
          <MarketLab teaser />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-ink">Six figures, fully worked</h2>
          <Link to="/studio" search={{ lab: "firm" }} className="hidden text-sm font-semibold text-forest sm:inline">
            Start anywhere
          </Link>
        </div>
        <ol className="mt-6 divide-y divide-line border-y border-line">
          {INDEX.map((item, index) => (
            <li key={item.lab}>
              <Link
                to="/studio"
                search={{ lab: item.lab }}
                className="group flex items-start gap-4 py-5"
              >
                <span className="w-8 font-display text-xl tabular-nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-forest">
                    {item.kicker}
                  </span>
                  <span className="mt-1 block font-display text-2xl text-ink">{item.title}</span>
                  <span className="mt-1 block max-w-2xl text-muted">{item.text}</span>
                </span>
                <ArrowUpRight className="mt-1 size-5 shrink-0 text-ink" aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">The lecture habit</p>
            <p className="mt-3 font-display text-3xl font-semibold leading-tight text-balance">
              A diagram is an argument. If you cannot say which curve moved, and why the equilibrium
              went with it, the picture is decoration.
            </p>
          </div>
          <div className="lg:col-span-2">
            <p className="leading-normal">
              Dr. Shah taught this way for decades beside 33 years as a transport economist at
              Pakistan’s National Highway Authority: Ph.D., Quaid-i-Azam University; M.A., the
              University of Memphis; M.A., the University of the Punjab.
            </p>
            <Link
              to="/about"
              className="mt-5 inline-flex h-11 items-center font-semibold text-gold"
            >
              About the studio
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
