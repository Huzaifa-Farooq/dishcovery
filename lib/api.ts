import axios from "axios";

import {
  RecipeDetail,
  PaginatedRecipes,
  RecipeFilters,
  FiltersMetadata,
} from "../types/recipe";

const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/v1/recipes`,
  headers: { "Content-Type": "application/json" },
});

export const listRecipes = async (
  skip = 0,
  limit = 10,
): Promise<PaginatedRecipes> => {
  // there is no /list route in the API; /search without filters does the same job
  const { data } = await api.get<PaginatedRecipes>("/search", {
    params: { skip, limit },
  });

  return data;
};

export const getContinents = async (): Promise<string[]> => {
  const { data } = await api.get<string[]>("/continents");

  return data;
};

export const getRegions = async (): Promise<string[]> => {
  const { data } = await api.get<string[]>("/regions");

  return data;
};

export const filterRecipes = async (
  filters: RecipeFilters,
  skip = 0,
  limit = 10,
): Promise<PaginatedRecipes> => {
  const { data } = await api.get<PaginatedRecipes>("/search", {
    params: {
      skip,
      limit,
      ...filters,
    },
  });

  return data;
};

export const getdietrayStyles = async (): Promise<string[]> => {
  const { data } = await api.get<string[]>("/dietary_styles");

  return data;
};

export const getCountries = async (region?: string): Promise<string[]> => {
  const { data } = await api.get<string[]>("/countries", {
    params: { region },
  });

  return data;
};
export const getRecipe = async (id: number): Promise<RecipeDetail> => {
  const { data } = await api.get<RecipeDetail>(`/by_id/${id}`);

  return data;
};

export const getFiltersMetadata = async (): Promise<FiltersMetadata | null> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/v1/recipes/filters_metadata`,
      {
        // next: { revalidate: 120 },
      },
    );

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (e) {
    return null;
  }
};
