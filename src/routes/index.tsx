import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EduByAmjad — See the model move" },
      {
        name: "description",
        content:
          "Interactive economics diagrams by Dr. Syed Amjad Ali Shah: tax wedges, monopoly, IS–LM, Solow, regression, and phase stability.",
      },
    ],
  }),
  component: HomePage,
});
