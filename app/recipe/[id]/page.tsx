"use client";


import RecipeDetailPage from "@/components/RecipeDetailPage";
import { RecipeDetail } from "@/types/recipe";
import { getRecipe } from "@/lib/api";
import { useState, useEffect } from "react";


interface PageProps {
  params: {
    id: string;
  };
}

export default function RecipePage({ params }: PageProps) {
  const [recipe, setRecipe] = useState<any>(null);
  
  useEffect(() => {
    if (!recipe) {
      getRecipe(Number(params.id)).then(setRecipe);
    }
    
  })

  if (!recipe) return <p>Loading...</p>;

  return (
    <RecipeDetailPage recipe={recipe} />
  );
}
