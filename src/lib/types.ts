export type Intent = "buy" | "rent" | "sell";

export type PropertyType =
  | "Apartment"
  | "Villa"
  | "Independent House"
  | "Plot"
  | "Penthouse"
  | "Studio"
  | "Builder Floor";

export type Furnishing = "Unfurnished" | "Semi-Furnished" | "Fully Furnished";

export type PossessionStatus =
  | "Ready to Move"
  | "Under Construction"
  | "New Launch";

export type BHK = 1 | 2 | 3 | 4 | 5;

export interface Property {
  id: string;
  slug: string;
  name: string;
  builder: string;
  city: string;
  locality: string;
  state: string;
  type: PropertyType;
  bhk: BHK;
  bathrooms: number;
  areaSqFt: number;
  price: number; // INR
  pricePerSqFt: number;
  rentMonthly?: number;
  furnishing: Furnishing;
  parking: number;
  possession: PossessionStatus;
  possessionDate: string;
  reraNumber: string;
  reraApproved: boolean;
  newLaunch: boolean;
  amenities: string[];
  rating: number;
  reviews: number;
  description: string;
  images: string[];
  featured?: boolean;
  intent: Intent[];
  // AI
  aiEstimatedValue: number;
  appreciationForecast: number; // % over 5 years
  investmentScore: number; // 0-100
  rentalYield: number; // %
  demandScore: number; // 0-100
  // Location helpers
  nearbySchools: { name: string; distanceKm: number }[];
  nearbyHospitals: { name: string; distanceKm: number }[];
  nearbyMetro: { name: string; distanceKm: number }[];
  coordinates: { lat: number; lng: number };
}

export interface CityData {
  name: string;
  state: string;
  image: string;
  totalProperties: number;
  avgPricePerSqFt: number;
  yoyAppreciation: number; // %
  rentalYield: number; // %
  demandIndex: number; // 0-100
  popularLocalities: string[];
  highlight?: string;
}
