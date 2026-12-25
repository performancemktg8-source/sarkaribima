import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Bike Insurance in Uttar Pradesh — SarkariBima",
  description: "Compare two-wheeler insurance in Uttar Pradesh — third-party, comprehensive and long-term plans from 50+ insurers, with quick renewals and cashless garages.",
};

export const revalidate = 60;

export default function Page() {
  return <ProductPage p={PRODUCTS["bike-insurance"]} />;
}
