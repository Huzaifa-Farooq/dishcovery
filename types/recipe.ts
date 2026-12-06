export interface Ingredient {
  ingredient: string;
  quantity?: string | null;
  unit?: string | null;
  state?: string | null;
  energy_kcal?: number | null;
  carbohydrates?: number | null;
  protein_g?: number | null;
  total_lipid_fat_g?: number | null;
}

export interface TemporalProcess {
  stage: string;
  process_number: number;
  description: string;
}

export interface Nutrient {
  nutrient: string;
  quantity?: number | null;
}


export interface RecipeSummary {
  id: number;
  recipe_id: string;
  title: string;
  description?: string;
  cuisine_group: string;
  cuisine_subregion: string;
  cuisine_country: string;
  cooking_time?: string;
  preparation_time?: string;
  
  calories?: number;
  protein?: number;
  fat?: number;
  carbohydrates?: number;
  servings?: string;
  dietary_style?: string;
  recipe_url?: string;
  rating_overall?: number;
  rating_count?: number;
  primary_image?: string;
}

export interface RecipeDetail extends RecipeSummary {
  ingredients: Ingredient[];
  instructions?: string[];
  utensils_used?: string[];
  temporal_process?: TemporalProcess[];
  nutritional_profile?: Nutrient[];
  source?: string;
  other_images?: string[];
}


export interface PaginatedRecipes {
  items: RecipeSummary[];
  total: number;
  skip: number;
  limit: number;
}

export interface RecipeFilters {
  cuisine_group?: string;
  cuisine_subregion?: string;
  cuisine_country?: string;
  title?: string;
  dietary_style?: string;
  min_calories?: number;
  max_calories?: number;
  min_protein?: number;
  max_protein?: number;
  min_fat?: number;
  max_fat?: number;
  min_carb?: number;
  max_carb?: number;
  sort_by?: string;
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
