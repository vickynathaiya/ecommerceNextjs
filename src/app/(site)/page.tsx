import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "LuxeCart | Premium Online Shopping",
  description: "LuxeCart — Curated premium products, unbeatable deals, and a seamless shopping experience.",
};

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
