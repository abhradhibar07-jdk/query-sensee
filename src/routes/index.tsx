import { createFileRoute } from "@tanstack/react-router";

import { QuerySenseDashboard } from "@/features/queriesense/dashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QuerySense AI — Admin Overview" },
      {
        name: "description",
        content: "A frontend-only customer query operations dashboard prototype for support administrators.",
      },
      { property: "og:title", content: "QuerySense AI — Admin Overview" },
      {
        property: "og:description",
        content: "Review illustrative customer query categories, ticket statuses, and sample support records.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuerySenseDashboard,
});
