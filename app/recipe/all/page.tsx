"use client";


import { SearchResults } from "@/components/SearchResultsPage";
import { Button } from "@heroui/button";
import NextLink from "next/link";


export default function AllRecipePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold">All Recipes</h1>
        <p className="text-gray-600 mt-2">
          Browse our entire collection of recipes, or use filters to narrow down.
        </p>
        <Button
          as={NextLink}
          href="/recipe/search/#search"
          color="primary"
          variant="flat"
          className="rounded-xl"
        >
          Add Filters
        </Button>
      </header>

      {/* Search results */}
      <SearchResults filters={{}} />
    </main>
  );
}