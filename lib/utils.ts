import { RecipeFilters, SORT_OPTIONS } from "@/types/recipe";

export const parseSearchParams = (
  searchParams: URLSearchParams,
): RecipeFilters => {
  const text = (key: string) => searchParams.get(key) || undefined;

  const num = (key: string) => {
    const value = searchParams.get(key);
    if (value === null || value.trim() === "") return undefined;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  };

  return {
    continent: text("continent"),
    region: text("region"),
    country: text("country"),
    cuisine: text("cuisine"),
    dietary_style: text("dietary_style"),
    recipe_name: text("q"),
    min_calories: num("min_calories"),
    max_calories: num("max_calories"),
    min_protein: num("min_protein"),
    max_protein: num("max_protein"),
    min_fat: num("min_fat"),
    max_fat: num("max_fat"),
    min_carb: num("min_carb"),
    max_carb: num("max_carb"),
    min_cooking_time: num("min_cooking_time"),
    max_cooking_time: num("max_cooking_time"),
    min_prep_time: num("min_prep_time"),
    max_prep_time: num("max_prep_time"),
    sort_by: SORT_OPTIONS.find((o) => o.key === searchParams.get("sort_by"))?.key,
    descending: searchParams.get("descending") === "true" ? true : undefined,
  };
};


export const formatMinutes = (minutes?: number | null): string | null => {
  if (minutes == null || minutes <= 0) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h ? `${h} h` : "", m ? `${m} min` : ""].filter(Boolean).join(" ");
};

export const formatServings = (
  min?: number | null,
  max?: number | null,
  unit?: string | null,
): string | null => {
  if (min == null && max == null) return null;
  const range = min != null && max != null && min !== max ? `${min}–${max}` : `${min ?? max}`;
  return unit ? `${range} ${unit}` : range;
};
