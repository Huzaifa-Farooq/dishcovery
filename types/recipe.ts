export interface RecipeDetail {
    id: number;
    recipe_id: string;
    title: string;
    description?: string;
    cuisine?: string;
    region?: string;
    country?: string;
    ingredients: any[];
    instructions?: string[];
    utensils_used?: string[];
    temporal_process?: any[];
    cooking_time?: string;
    preparation_time?: string;
    nutritional_profile?: any[];
    calories?: number;
    protein?: number;
    fat?: number;
    carbohydrates?: number;
    servings?: string;
    dietary_style?: string;
    source?: string;
    recipe_url?: string;
    rating_overall?: number;
    rating_count?: number;
    primary_image?: string;
    other_images?: string[];
  }
  
export interface PaginatedRecipes {
  total: number;
  items: RecipeDetail[];
  skip: number;
  limit: number;
}

export interface RecipeFilters {
  country?: string;
  region?: string;
  title?: string;
  cuisine?: string;
  dietary_style?: string;
  min_calories?: number;
  max_calories?: number;
  min_protein?: number;
  max_protein?: number;
  min_fat?: number;
  max_fat?: number;
}
