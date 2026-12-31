import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

const NAV = [
  { to: "/studio", label: "Studio" },
  { to: "/syllabus", label: "Syllabus" },
  { to: "/about", label: "About" },
] as const;

function Wordmark() {
  return (
    <span className="font-display text-xl font-semibold tracking-tight text-ink">
      <span className="text-forest">Edu</span>ByAmjad
    </span>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <span className="inline-block h-6 w-1 bg-forest" aria-hidden />
            <Wordmark />
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex h-10 items-center px-3 text-sm font-semibold ${
                    active ? "text-forest" : "text-ink"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center border border-line text-ink md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav className="border-t border-line px-4 py-2 md:hidden" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex h-12 items-center text-base font-semibold text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Wordmark />
            <p className="mt-2 max-w-md text-sm text-muted">
              Visual economics by Dr. Syed Amjad Ali Shah. Diagrams for AP, IB, Cambridge 9708,
              IGCSE, and university study.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            <li>
              <a
                className="text-ink underline decoration-line underline-offset-4"
                href="https://www.youtube.com/@EduByAmjadOfficial"
                target="_blank"
                rel="noreferrer"
              >
                YouTube
              </a>
            </li>
            <li>
              <a
                className="text-ink underline decoration-line underline-offset-4"
                href="https://github.com/EduByAmjad/EduByAmjad-code"
                target="_blank"
                rel="noreferrer"
              >
                Mathematica code
              </a>
            </li>
            <li>
              <a
                className="text-ink underline decoration-line underline-offset-4"
                href="https://www.linkedin.com/in/edubyamjad"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className="text-ink underline decoration-line underline-offset-4"
                href="https://sites.google.com/view/edubyamjad"
                target="_blank"
                rel="noreferrer"
              >
                Original portal
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
