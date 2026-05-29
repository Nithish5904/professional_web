import { Suspense } from "react";
import { PropertiesListing } from "@/components/property/properties-listing";

export const metadata = {
  title: "Browse Properties Across India",
  description:
    "Explore RERA-approved residential properties across 20+ Indian cities — Hyderabad, Bangalore, Mumbai, Delhi, Pune and more. Advanced filters and AI-powered ranking.",
};

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="container py-20 text-center text-navy-500">
          Loading properties…
        </div>
      }
    >
      <PropertiesListing />
    </Suspense>
  );
}
