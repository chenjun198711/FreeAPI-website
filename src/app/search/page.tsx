import type { Metadata } from "next";
import { SearchPageClient } from "./client";

export const metadata: Metadata = {
  title: "Search Free Public APIs",
  description:
    "Search and filter over 1,400 free public APIs by keyword, authentication method, HTTPS support, and CORS compatibility.",
  alternates: {
    canonical: "https://freeapihub.cc/search",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage() {
  return <SearchPageClient />;
}
