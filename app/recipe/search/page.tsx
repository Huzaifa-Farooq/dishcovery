import { FiltersPanel } from "@/components/FiltersPanel";
import { SearchResults } from "@/components/SearchResultsPage";
import { getFiltersMetadata } from "@/lib/api";
import { parseSearchParams } from "@/lib/utils";
import { RecipeFilters } from "@/types/recipe";

interface SearchPageProps {
  searchParams: Promise<Record<string, string>>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const filtersMetadata = await getFiltersMetadata();

  const currentFilters: RecipeFilters = parseSearchParams(
    new URLSearchParams(Object.entries(await searchParams)),
  );

  return (
    <>
            <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Search Recipes</h1>
        <p className="text-lg text-gray-600 mt-2">
          Find recipes by applying filters and exploring results.
        </p>
      </header>

      <FiltersPanel
        currentFilters={currentFilters}
        filtersMetadata={filtersMetadata}
      />

      <section className="flex flex-col items-center gap-6 py-8 md:py-10">
        {Object.keys(currentFilters).length > 0 && (
          <SearchResults filters={currentFilters} />
        )}
      </section>
    </>
  );
}
