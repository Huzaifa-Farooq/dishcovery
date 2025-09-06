"use client";

import { Button } from "@heroui/button";
import NextLink from "next/link";

import { SearchResults } from "@/components/SearchResultsPage";

export default function AllRecipePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold">All Recipes</h1>
        <p className="text-gray-600 mt-2">
          Browse our entire collection of recipes, or use filters to narrow
          down.
        </p>
        <Button
          as={NextLink}
          className="rounded-xl"
          color="primary"
          href="/recipe/search/#search"
          variant="flat"
        >
          Add Filters
        </Button>
      </header>

      {/* Search results */}
      <SearchResults filters={{}} />
    </main>
  );
}
