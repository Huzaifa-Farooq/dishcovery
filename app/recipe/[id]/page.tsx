"use client";


import RecipeDetailPage from "@/components/RecipeDetailPage";
import { RecipeDetail } from "@/types/recipe";
import { getRecipe } from "@/lib/api";
import { useState, useEffect } from "react";

export default function RecipePage({ params }: { params: { id: number } }) {
  const [recipe, setRecipe] = useState<any>(null);
  
  useEffect(() => {
    if (!recipe) {
      getRecipe(params.id).then(setRecipe);
    }
    
  })

  if (!recipe) return <p>Loading...</p>;

  return (
    <RecipeDetailPage recipe={recipe} />
  );
}
