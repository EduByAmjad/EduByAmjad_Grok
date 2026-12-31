import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Shell } from "@/components/shell";
import { channelVideos, shorts, tracks } from "@/data/curriculum";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/syllabus")({
  head: () => ({
    meta: [
      { title: "Syllabus — EduByAmjad" },
      {
        name: "description",
        content:
          "A revision map for AP, IB, Cambridge 9708, IGCSE, and university quantitative economics, tied to interactive figures.",
      },
    ],
  }),
  component: SyllabusPage,
});

function SyllabusPage() {
  const revised = useProgress((state) => state.revised);
  const toggle = useProgress((state) => state.toggle);
  const total = tracks.reduce((sum, track) => sum + track.items.length, 0);
  const done = tracks.reduce(
    (sum, track) => sum + track.items.filter((item) => revised[item.id]).length,
    0,
  );

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-forest">Revision map</p>
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold text-balance text-ink sm:text-5xl">
          The syllabus, attached to a figure.
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-muted">
          Mark a topic once you can move the diagram and say the sentence. Progress stays in this
          browser. Boards covered: AP, IB HL and SL, Cambridge International A-Level 9708, IGCSE,
          and a first university course.
        </p>
        <p className="mt-6 font-display text-2xl tabular-nums text-ink">
          {done} of {total} marked
        </p>

        <div className="mt-8 grid gap-10">
          {tracks.map((track) => (
            <section key={track.id} aria-labelledby={`track-${track.id}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
                <h2 id={`track-${track.id}`} className="font-display text-2xl text-ink">
                  {track.title}
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {track.boards.map((board) => (
                    <li key={board} className="border border-line px-2 py-1 text-xs font-semibold text-ink">
                      {board}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="divide-y divide-line">
                {track.items.map((item) => {
                  const on = Boolean(revised[item.id]);
                  return (
                    <li key={item.id} className="grid gap-3 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(item.id)}
                        className={`inline-flex h-11 items-center gap-2 px-3 text-sm font-semibold ${
                          on ? "bg-forest text-paper" : "border border-line text-ink"
                        }`}
                      >
                        <Check className="size-4" aria-hidden />
                        {on ? "Revised" : "Mark"}
                      </button>
                      <div className="min-w-0">
                        <p className="font-semibold text-ink">{item.title}</p>
                        <p className="text-sm text-muted">{item.detail}</p>
                      </div>
                      {item.lab ? (
                        <Link
                          to="/studio"
                          search={{ lab: item.lab }}
                          className="inline-flex h-11 items-center text-sm font-semibold text-forest"
                        >
                          Open figure
                        </Link>
                      ) : (
                        <span className="text-sm text-muted">On the channel</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-14 border-t border-line pt-10">
          <h2 className="font-display text-3xl text-ink">From the channel</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Lectures on the EduByAmjad YouTube channel. The studio is the companion you can drag;
            these are the narrated versions.
          </p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {channelVideos.map((video) => (
              <li key={video.href}>
                <a
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <span className="font-semibold text-ink">{video.title}</span>
                  <span className="shrink-0 text-sm text-muted">{video.meta}</span>
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-display text-xl text-ink">Sixty-second revisions</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {shorts.map((video) => (
              <li key={video.href}>
                <a
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block border border-line bg-cream px-3 py-3 text-sm font-semibold text-ink"
                >
                  {video.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Shell>
  );
}
