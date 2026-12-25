import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Car Insurance in Uttar Pradesh — SarkariBima",
  description: "Compare car insurance in Uttar Pradesh — third-party, comprehensive and zero-depreciation plans from 50+ insurers, with cashless garages and local claim support.",
};

export const revalidate = 60;

export default function Page() {
  return <ProductPage p={PRODUCTS["car-insurance"]} />;
}
