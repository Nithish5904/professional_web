import { notFound } from "next/navigation";
import { PROPERTIES, getSimilarProperties } from "@/lib/data/properties";
import { PropertyDetails } from "@/components/property/property-details";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = PROPERTIES.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.bhk}BHK ${p.type} in ${p.locality}, ${p.city}`,
    description: p.description,
    openGraph: { images: p.images.slice(0, 1) },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const property = PROPERTIES.find((p) => p.slug === params.slug);
  if (!property) notFound();
  const similar = getSimilarProperties(property.id, 4);
  return <PropertyDetails property={property} similar={similar} />;
}
