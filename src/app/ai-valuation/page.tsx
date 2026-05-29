import { ValuationClient } from "@/components/ai/valuation-client";

export const metadata = {
  title: "AI Property Valuation",
  description:
    "Get instant AI-powered property valuation with appreciation forecast, rental yield, investment score and demand analytics for any Indian city.",
};

export default function AIValuationPage() {
  return <ValuationClient />;
}
