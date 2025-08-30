"use client";

import { SearchResults } from "@/components/SearchResultsPage";

import React from "react";
import { useState, useEffect } from "react";
import { getFiltersMetadata } from "@/lib/api";
import { FiltersMetadata, RecipeFilters } from "@/types/recipe";

import { title, subtitle } from "@/components/primitives";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { FiltersPanel } from "@/components/FiltersPanel";
import { parseSearchParams } from "@/lib/utils";


export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [filtersMetadata, setFiltersMetadata] = useState<FiltersMetadata>();
  const [currentFilters, setCurrentFilters] = useState<RecipeFilters>({});

  useEffect(() => {
    getFiltersMetadata().then(setFiltersMetadata);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const parsedFilters: RecipeFilters = parseSearchParams(params);
    setCurrentFilters(parsedFilters);
  }, [searchParams]);

  return (
    <>
      <h3>Search Recipes</h3>
      <FiltersPanel currentFilters={currentFilters} filtersMetadata={filtersMetadata}/>

      <section className="flex flex-col items-center gap-6 py-8 md:py-10">
        {
          currentFilters && Object.keys(currentFilters).length > 0 ? <SearchResults filters={currentFilters} /> : null
        }
      </section>
    </>

  );
}
