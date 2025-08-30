"use client";

import React, { useEffect, useState } from "react";
import { filterRecipes } from "@/lib/api";
import { Pagination } from "@heroui/pagination";
import { RecipeDetail, RecipeFilters, PaginatedRecipes } from "@/types/recipe";
import { RecipeCard } from "./recipeCard";
import { Spinner } from "@heroui/spinner";
import { CookingPot } from "lucide-react";


interface SearchResultsProps {
    filters: RecipeFilters;
    pageSize?: number;
}


export const SearchResults = ({ filters, pageSize = 10 }: SearchResultsProps) => {
    console.log(`using filters ${filters}`)
    const [recipes, setRecipes] = useState<PaginatedRecipes | null>(null);
    const [page, setPage] = useState<number>(1);
    const [loading, setLoading] = useState<boolean>(false);

    // Fetch data whenever filters or page changes
    useEffect(() => {
        const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

        const fetchData = async () => {
            setLoading(true);
            await delay(3000);
            const skip = (page - 1) * pageSize;
            try {
                const data = await filterRecipes(filters, skip, pageSize);
                setRecipes(data);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [filters, page, pageSize]);

    return (
        <div className="max-w-7xl mx-auto px-6 py-10 w-full">
            {/* Header */}
            <div className="mb-8 border-b pb-4">
                <h1 className="text-2xl font-bold">
                    Search results
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    {recipes ? `${recipes.total} recipes found` : "Searching..."}
                </p>
            </div>

            {/* Content */}
            {loading ? (
                <div className="col-span-full flex flex-col justify-center items-center text-gray-500 py-20">
                    <CookingPot className="w-12 h-12 animate-bounce text-primary mb-3" />
                    <span className="text-lg font-medium">Cooking recipes…</span>
                </div>
            ) : recipes && recipes.items.length > 0 ? (
                <>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {recipes.items.map((recipe: RecipeDetail) => (
                            <RecipeCard key={recipe.recipe_id} recipe={recipe} />
                        ))}
                    </div>
                </>
            ) : (
                <div className="p-10 border rounded-xl text-center text-gray-500">
                    No recipes found. Try adjusting your filters.
                </div>
            )}

            {/* Pagination */}
            {
                ((!loading || page > 1) && recipes && recipes?.items.length > 0) ? (
                    <div className="flex justify-center mt-8">
                        <Pagination
                            page={page}
                            total={Math.ceil(recipes.total / pageSize)}
                            onChange={setPage}
                            showControls
                            isDisabled={loading}
                        />
                    </div>
                ) : null
            }
        </div>
    );
};
