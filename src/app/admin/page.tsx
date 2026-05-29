import { AdminPanel } from "@/components/admin/admin-panel";

export const metadata = {
  title: "Admin Panel",
  description: "InfyNest internal admin dashboard for managing properties, users, cities and analytics.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanel />;
}
