// Uttar Pradesh cities served. Add or remove freely — pages and the
// /insurance/[city] route are generated from this list.
export const CITIES: string[] = [
  "Lucknow", "Kanpur", "Noida", "Ghaziabad", "Agra", "Varanasi", "Meerut",
  "Prayagraj", "Bareilly", "Aligarh", "Moradabad", "Gorakhpur", "Saharanpur",
  "Firozabad", "Jhansi", "Muzaffarnagar", "Mathura", "Ayodhya", "Rampur",
  "Shahjahanpur", "Farrukhabad", "Mau", "Hapur", "Etawah", "Mirzapur",
  "Bulandshahr", "Sambhal", "Amroha", "Hardoi", "Fatehpur", "Raebareli",
  "Sitapur", "Bahraich", "Unnao", "Jaunpur", "Lakhimpur", "Hathras",
  "Pilibhit", "Banda", "Gonda", "Basti", "Deoria", "Azamgarh", "Sultanpur",
  "Ghazipur", "Barabanki"
];

export function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/\s+/g, "-");
}

export function cityFromSlug(slug: string): string | null {
  const found = CITIES.find((c) => slugify(c) === slug);
  return found || null;
}
