import type { Metadata } from "next";
import { BookmarksPageClient } from "./client";

export const metadata: Metadata = {
  title: "Saved API Bookmarks",
  description:
    "View and manage the free public APIs you have bookmarked locally in your browser on FreeAPI Hub.",
  alternates: {
    canonical: "https://freeapihub.cc/bookmarks",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function BookmarksPage() {
  return <BookmarksPageClient />;
}
