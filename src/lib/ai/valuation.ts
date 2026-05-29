import { CITIES } from "../data/cities";

export interface ValuationInput {
  city: string;
  locality: string;
  areaSqFt: number;
  bhk: number;
  ageYears: number;
  amenitiesCount: number;
  furnishing: "Unfurnished" | "Semi-Furnished" | "Fully Furnished";
}

export interface ValuationResult {
  estimatedValue: number;
  pricePerSqFt: number;
  rangeLow: number;
  rangeHigh: number;
  appreciation5y: number;
  rentalYield: number;
  investmentScore: number;
  demandScore: number;
  monthlyRent: number;
  insights: string[];
}

const FURNISHING_FACTOR = {
  Unfurnished: 1,
  "Semi-Furnished": 1.05,
  "Fully Furnished": 1.12,
};

/**
 * Simple deterministic algorithmic AI valuation using city baseline,
 * area, age depreciation, BHK premium, amenities boost and furnishing.
 */
export function valuate(input: ValuationInput): ValuationResult {
  const city = CITIES.find(
    (c) => c.name.toLowerCase() === input.city.toLowerCase()
  );
  const baseRate = city?.avgPricePerSqFt ?? 6000;

  // Age depreciation: -1.2% per year up to 25%
  const ageFactor = Math.max(0.75, 1 - input.ageYears * 0.012);
  // BHK premium: 2BHK baseline; 3BHK +6%, 4BHK +12%, 1BHK -8%
  const bhkPremium =
    input.bhk === 1 ? 0.92 : input.bhk === 2 ? 1 : 1 + (input.bhk - 2) * 0.06;
  // Amenities boost: +1% per amenity (cap 15%)
  const amenityFactor = 1 + Math.min(input.amenitiesCount, 15) * 0.01;
  // Furnishing
  const furnishFactor = FURNISHING_FACTOR[input.furnishing] ?? 1;

  const adjRate = Math.round(
    baseRate * ageFactor * bhkPremium * amenityFactor * furnishFactor
  );
  const estimatedValue = Math.round(adjRate * input.areaSqFt);
  const rangeLow = Math.round(estimatedValue * 0.93);
  const rangeHigh = Math.round(estimatedValue * 1.07);

  const appreciation5y = +(
    (city?.yoyAppreciation ?? 8) * 4.6 - input.ageYears * 0.4
  ).toFixed(1);
  const rentalYield = +(
    (city?.rentalYield ?? 3.5) - (input.ageYears > 10 ? 0.4 : 0)
  ).toFixed(2);
  const monthlyRent = Math.round((estimatedValue * (rentalYield / 100)) / 12);
  const demandScore = Math.round(
    (city?.demandIndex ?? 75) - input.ageYears * 0.3 + input.amenitiesCount * 0.4
  );
  const investmentScore = Math.round(
    appreciation5y * 1.6 + rentalYield * 8 + demandScore * 0.4
  );

  const insights: string[] = [];
  if (appreciation5y >= 50)
    insights.push(`Strong appreciation outlook (~${appreciation5y}% over 5 years).`);
  else if (appreciation5y < 35)
    insights.push("Moderate growth — consider for end-use rather than pure investment.");
  if (rentalYield > 3.6)
    insights.push(`Above-average rental yield of ${rentalYield}%, ideal for rental income.`);
  if (input.ageYears > 10)
    insights.push("Age depreciation factored in. Renovation can lift resale value.");
  if (input.amenitiesCount >= 12)
    insights.push("Premium amenities profile boosts both demand and resale.");
  if (city?.highlight) insights.push(city.highlight + ".");
  if (insights.length === 0)
    insights.push("Solid fundamentals with stable growth in this micro-market.");

  return {
    estimatedValue,
    pricePerSqFt: adjRate,
    rangeLow,
    rangeHigh,
    appreciation5y,
    rentalYield,
    investmentScore: Math.min(98, investmentScore),
    demandScore: Math.min(98, Math.max(50, demandScore)),
    monthlyRent,
    insights,
  };
}
