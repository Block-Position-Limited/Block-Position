import { InsightsIndex } from "@/components/sections/insights-index";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Insights",
  description:
    "Industry perspectives, technology commentary and corporate announcements from Block Position.",
  path: "/insights",
});

export default function InsightsPage() {
  return <InsightsIndex />;
}
