"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { FiltersPanel } from "@/components/FiltersPanel";
import { SearchResults } from "@/components/SearchResultsPage";
import { FiltersMetadata, RecipeFilters } from "@/types/recipe";
import { getFiltersMetadata } from "@/lib/api";

interface CuisinePageProps {
  params: { slug?: string[] };
}

export default function CuisinePage({ params }: CuisinePageProps) {
    const slug = params.slug || [];
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
  
    // hierarchy
    const region = slug[0] || "";
    const subregion = slug[1] || "";
    const country = slug[2] || "";

    const [filtersMetadata, setFiltersMetadata] = useState<FiltersMetadata>();
    const [currentFilters, setCurrentFilters] = useState<RecipeFilters>({});

    return (
        <div>
            {region}
            {subregion}
            {country}
        </div>
    )


}