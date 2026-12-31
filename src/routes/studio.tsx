import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FirmLab } from "@/components/labs/firm-lab";
import { IslmLab } from "@/components/labs/islm-lab";
import { MarketLab } from "@/components/labs/market-lab";
import { OlsLab } from "@/components/labs/ols-lab";
import { PhaseLab } from "@/components/labs/phase-lab";
import { SolowLab } from "@/components/labs/solow-lab";
import { Shell } from "@/components/shell";
import { labs, type LabId } from "@/data/curriculum";

function isLab(value: unknown): value is LabId {
  return typeof value === "string" && labs.some((lab) => lab.id === value);
}

export const Route = createFileRoute("/studio")({
  validateSearch: (search: Record<string, unknown>): { lab: LabId } => ({
    lab: isLab(search.lab) ? search.lab : "market",
  }),
  head: () => ({
    meta: [{ title: "Studio — EduByAmjad" }],
  }),
  component: StudioPage,
});

function StudioPage() {
  const { lab } = Route.useSearch();
  const navigate = useNavigate({ from: "/studio" });

  return (
    <Shell>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:py-10">
        <nav aria-label="Figures" className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {labs.map((item) => {
            const active = item.id === lab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate({ search: { lab: item.id } })}
                className={`h-11 shrink-0 px-3 text-left text-sm font-semibold lg:h-auto lg:px-3 lg:py-3 ${
                  active ? "bg-ink text-paper" : "border border-line bg-cream text-ink"
                }`}
              >
                <span className="block text-xs font-semibold uppercase tracking-widest opacity-70">
                  {item.kicker}
                </span>
                {item.name}
              </button>
            );
          })}
        </nav>
        <div className="min-w-0">
          {lab === "market" ? <MarketLab /> : null}
          {lab === "firm" ? <FirmLab /> : null}
          {lab === "islm" ? <IslmLab /> : null}
          {lab === "solow" ? <SolowLab /> : null}
          {lab === "ols" ? <OlsLab /> : null}
          {lab === "phase" ? <PhaseLab /> : null}
        </div>
      </div>
    </Shell>
  );
}
