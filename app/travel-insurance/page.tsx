import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Travel Insurance in Uttar Pradesh — SarkariBima",
  description: "Compare travel insurance — single-trip, multi-trip, student and Schengen plans for 150+ countries, with emergency medical cover and 24x7 assistance.",
};

export const revalidate = 60;

export default function Page() {
  return <ProductPage p={PRODUCTS["travel-insurance"]} />;
}
