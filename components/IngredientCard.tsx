"use client";

import React from "react";
import {
  Soup,
  Carrot,
  Drumstick,
  Leaf,
  Milk,
  Cookie,
  Fish,
  Egg,
  Wheat,
  Utensils,
} from "lucide-react";

import { Ingredient } from "@/types/recipe";

interface IngredientCardProps {
  ingredient: Ingredient;
  index: number;
}

const ingredientIcons: Record<string, JSX.Element> = {
  onion: <Carrot className="text-purple-500" size={14} />,
  "chicken broth": <Soup className="text-orange-500" size={14} />,
  potato: <Carrot className="text-amber-600" size={14} />,
  cucumber: <Leaf className="text-green-500" size={14} />,
  yogurt: <Milk className="text-blue-500" size={14} />,
  salt: <Cookie className="text-gray-400" size={14} />,
  pepper: <Cookie className="text-gray-600" size={14} />,
  dill: <Leaf className="text-emerald-600" size={14} />,
  walnut: <Drumstick className="text-yellow-800" size={14} />,
  flour: <Wheat className="text-yellow-700" size={14} />,
  egg: <Egg className="text-yellow-400" size={14} />,
  fish: <Fish className="text-sky-500" size={14} />,
};

function getIngredientIcon(name: string) {
  const key = name.toLowerCase();

  // Partial match (so "diced onion" still matches "onion")
  const matchedKey = Object.keys(ingredientIcons).find((k) => key.includes(k));

  return matchedKey ? (
    ingredientIcons[matchedKey]
  ) : (
    <Utensils className="text-gray-400" size={14} />
  );
}

export const IngredientCard: React.FC<IngredientCardProps> = ({
  ingredient,
  index,
}) => {
  const name = ingredient.ingredient_name || `Ingredient ${index + 1}`;
  const details = [
    ingredient.quantity,
    ingredient.unit,
    ingredient.state ? `• ${ingredient.state}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex items-center p-3 rounded-xl shadow-sm border hover:shadow-md transition-all">
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 text-primary mr-3">
        {getIngredientIcon(name)}
      </div>
      <div className="flex flex-col">
        <span className="font-medium text-sm">{name}</span>
        {details && <span className="text-xs">{details}</span>}
      </div>
    </div>
  );
};
