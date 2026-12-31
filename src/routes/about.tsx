import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — EduByAmjad" },
      {
        name: "description",
        content:
          "EduByAmjad is the visual economics studio of Dr. Syed Amjad Ali Shah, for AP, IB, Cambridge, IGCSE, and university learners.",
      },
    ],
  }),
  component: AboutPage,
});

const FACTS = [
  ["Ph.D. Economics, 2010", "Quaid-i-Azam University, Islamabad"],
  ["M.A. Economics, 1990", "University of Memphis"],
  ["M.A. Economics, 1987", "University of the Punjab, Lahore"],
  ["Applied work", "Transport economist, National Highway Authority, Pakistan — 33 years"],
];

function AboutPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-forest">About</p>
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold text-balance text-ink sm:text-5xl">
          Clear diagrams for quantitative economics.
        </h1>
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="max-w-xl">
            <p className="text-lg leading-normal text-ink">
              EduByAmjad is a visual learning project by Dr. Syed Amjad Ali Shah. The aim is the
              same one on his channel and code repository: make economics, econometrics, and
              mathematical economics rigorous without leaving the picture behind.
            </p>
            <p className="mt-4 leading-normal text-muted">
              This studio is the part you can move. A tax, a money stock, a saving rate, a cloud of
              residuals, a phase portrait. Each figure writes the equilibrium and a sentence you
              could put in an exam answer. The narrated lectures, and the Wolfram Mathematica
              notebooks behind them, stay on YouTube and GitHub.
            </p>
            <p className="mt-4 leading-normal text-muted">
              Teachers may embed the channel’s videos in Canvas, Moodle, Blackboard, or Google
              Classroom. Please keep the link credit to EduByAmjad. Notebooks in the public
              repository can be downloaded, edited, and run.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/studio"
                search={{ lab: "islm" }}
                className="inline-flex h-12 items-center bg-forest px-5 font-semibold text-paper"
              >
                Try IS–LM
              </Link>
              <a
                href="https://github.com/EduByAmjad/EduByAmjad-code"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center border border-ink px-5 font-semibold text-ink"
              >
                Notebooks on GitHub
              </a>
            </div>
          </div>
          <dl className="border-t border-line">
            {FACTS.map(([term, detail]) => (
              <div key={term} className="border-b border-line py-4">
                <dt className="font-semibold text-ink">{term}</dt>
                <dd className="mt-1 text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section className="mt-12 border border-line bg-cream p-5 sm:p-6">
          <h2 className="font-display text-2xl text-ink">What the channel covers</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            <li>
              <p className="font-semibold text-ink">Micro and macro</p>
              <p className="mt-1 text-sm text-muted">
                Surplus, deadweight loss, market structure, IS–LM, and the multiplier.
              </p>
            </li>
            <li>
              <p className="font-semibold text-ink">Econometrics</p>
              <p className="mt-1 text-sm text-muted">
                Regression diagnostics, heteroskedasticity, serial correlation, and VAR lag choice,
                in EViews, R, and Stata as well as Mathematica.
              </p>
            </li>
            <li>
              <p className="font-semibold text-ink">Mathematical economics</p>
              <p className="mt-1 text-sm text-muted">
                Matrices, Cramer’s rule, constrained optimisation, eigenvalues, and phase diagrams.
              </p>
            </li>
          </ul>
        </section>
      </article>
    </Shell>
  );
}
