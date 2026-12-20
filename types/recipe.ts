export interface RatingSummary {
  total_ratings: number | null;
  average_rating: number | null;
}


export interface Ingredient {
  ingredient_no: number;
  ingredient_name: string;
  quantity: number | null;
  unit: string | null;
  state: string | null;
  energy_kcal: number | null;
  carbs_g: number | null;
  protein_g: number | null;
  fat_g: number | null;
}

export interface InstructionStep {
  step_no: number;
  text: string;
}

export interface TemporalProcess {
  step_no: number;
  stage: string;
  description: string;
}

export interface Nutrient {
  nutrient: string;
  quantity: number | null;
}


export interface RecipeSummary {
  recipe_id: number;
  recipe_name: string;
  continent: string | null;
  region: string | null;
  country: string | null;
  cuisine: string | null;
  dietary_style: string | null;
  primary_image: string | null;

  preparation_time_minutes: number | null;
  cooking_time_minutes: number | null;

  serving_quantity_min: number | null;
  serving_quantity_max: number | null;
  serving_unit: string | null;

  calories_total: number | null;
  protein_g_total: number | null;
  fat_g_total: number | null;
  carbs_g_total: number | null;

  rating: RatingSummary | null;
  is_favourite: boolean;
}

export interface RecipeDetail extends RecipeSummary {
  ingredients: Ingredient[];
  instructions: InstructionStep[];
  nutrition: Nutrient[];
  temporal_process: TemporalProcess[];
  utensils: string[];
  source: string | null;
  recipedb_url: string | null;
  other_images: string[] | null;
}


export interface PaginatedRecipes {
  items: RecipeSummary[];
  total: number;
  skip: number;
  limit: number;
}

export type SortField =
  | "recipe_name"
  | "calories_total"
  | "protein_g_total"
  | "fat_g_total"
  | "carbs_g_total"
  | "cooking_time_minutes"
  | "preparation_time_minutes";

export interface RecipeFilters {
  recipe_name?: string;
  continent?: string;
  region?: string;
  country?: string;
  cuisine?: string;
  dietary_style?: string;
  min_calories?: number;
  max_calories?: number;
  min_protein?: number;
  max_protein?: number;
  min_fat?: number;
  max_fat?: number;
  min_carb?: number;
  max_carb?: number;
  min_cooking_time?: number;
  max_cooking_time?: number;
  min_prep_time?: number;
  max_prep_time?: number;
  sort_by?: SortField;
  descending?: boolean;
}

export interface FiltersMetadata {
  regions: {
    [region: string]: {
      [subregion: string]: string[]; // list of countries in that subregion
    };
  };
  dietary_styles: string[];
}

export const SORT_OPTIONS: { key: SortField; label: string }[] = [
  { key: "recipe_name", label: "Name" },
  { key: "calories_total", label: "Calories" },
  { key: "protein_g_total", label: "Protein" },
  { key: "fat_g_total", label: "Fat" },
  { key: "carbs_g_total", label: "Carbohydrates" },
  { key: "cooking_time_minutes", label: "Cooking time" },
  { key: "preparation_time_minutes", label: "Preparation time" },
];
