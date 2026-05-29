import { UserDashboard } from "@/components/dashboard/user-dashboard";

export const metadata = {
  title: "Your Dashboard",
  description: "Saved properties, recently viewed, AI recommendations, alerts and loan applications.",
};

export default function DashboardPage() {
  return <UserDashboard />;
}
