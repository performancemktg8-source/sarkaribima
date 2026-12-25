import type { Metadata } from "next";
import ProductPage from "@/components/ProductPage";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Life & Term Insurance in Uttar Pradesh — SarkariBima",
  description: "Compare term and life insurance in Uttar Pradesh — high cover at a low premium from 50+ insurers, with honest advice on how much cover you need.",
};

export const revalidate = 60;

export default function Page() {
  return <ProductPage p={PRODUCTS["life-insurance"]} />;
}
