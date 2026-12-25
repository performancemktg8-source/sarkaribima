import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Health Insurance in Uttar Pradesh — SarkariBima",
  description: "Compare health insurance in Uttar Pradesh — individual, family-floater and senior-citizen plans from 50+ insurers, with cashless hospitals and claim support.",
};

export const revalidate = 60;

export default function Page() {
  return <ProductPage p={PRODUCTS["health-insurance"]} />;
}
