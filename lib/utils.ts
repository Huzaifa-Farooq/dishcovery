import { RecipeFilters } from "@/types/recipe";

export const parseSearchParams = (searchParams: URLSearchParams): RecipeFilters => {
    return {
        cuisine_group: searchParams.get("region") || undefined,
        cuisine_subregion: searchParams.get("sub_region") || undefined,
        cuisine_country: searchParams.get("country") || undefined,
        dietary_style: searchParams.get("dietary_style") || undefined,
        title: searchParams.get("q") || undefined,
        min_calories: searchParams.get("min_calories")
            ? Number(searchParams.get("min_calories"))
            : undefined,
        max_calories: searchParams.get("max_calories")
            ? Number(searchParams.get("max_calories"))
            : undefined,
        min_protein: searchParams.get("min_protein")
            ? Number(searchParams.get("min_protein"))
            : undefined,
        max_protein: searchParams.get("max_protein")
            ? Number(searchParams.get("max_protein"))
            : undefined,
        min_fat: searchParams.get("min_fat")
            ? Number(searchParams.get("min_fat"))
            : undefined,
        max_fat: searchParams.get("max_fat")
            ? Number(searchParams.get("max_fat"))
            : undefined,
        min_carb: searchParams.get("min_carb")
            ? Number(searchParams.get("min_carb"))
            : undefined,
        max_carb: searchParams.get("max_carb")
            ? Number(searchParams.get("max_carb"))
            : undefined,
    };
}
