import { InvestmentDashboard } from "@/components/investment/dashboard";

export const metadata = {
  title: "Investment Dashboard",
  description:
    "Real-time real estate market intelligence — price trends, appreciation, rental yields and demand indices across India's top 20 property markets.",
};

export default function InvestmentPage() {
  return <InvestmentDashboard />;
}
