export interface Ingredient {
  ["Ingredient Name"]: string;
  Quantity?: string;
  Unit?: string;
  State?: string;
  ["Energy (kcal)"]?: string;
  Carbohydrates?: string;
  ["Protein (g)"]?: string;
  ["Total Lipid (Fat) (g)"]?: string;
};


export interface TemporalProcess {
  Stage?: string,
  ["Process Number"]?: string,
  Description?: string
};


export interface Nutrient {
  Nutrient: string;
  Quantity: string;
};


export interface RecipeDetail {
  id: number;
  recipe_id: string;
  title: string;
  description?: string;
  cuisine_group: string;
  cuisine_subregion: string;
  cuisine_country: string;
  region?: string;
  country?: string;
  ingredients: Ingredient[];
  instructions?: string[];
  utensils_used?: string[];
  temporal_process?: TemporalProcess[];
  cooking_time?: string;
  preparation_time?: string;
  nutritional_profile?: Nutrient[];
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
};

export interface PaginatedRecipes {
  total: number;
  items: RecipeDetail[];
  skip: number;
  limit: number;
};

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
  min_carb?: number;
  max_carb?: number;
  sort_by?: string;
  descending?: boolean
};
