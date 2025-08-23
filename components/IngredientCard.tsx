"use client";

import React from "react";
import {
  Apple,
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
  onion: <Carrot size={14} className="text-purple-500" />,
  "chicken broth": <Soup size={14} className="text-orange-500" />,
  potato: <Carrot size={14} className="text-amber-600" />,
  cucumber: <Leaf size={14} className="text-green-500" />,
  yogurt: <Milk size={14} className="text-blue-500" />,
  salt: <Cookie size={14} className="text-gray-400" />,
  pepper: <Cookie size={14} className="text-gray-600" />,
  dill: <Leaf size={14} className="text-emerald-600" />,
  walnut: <Drumstick size={14} className="text-yellow-800" />,
  flour: <Wheat size={14} className="text-yellow-700" />,
  egg: <Egg size={14} className="text-yellow-400" />,
  fish: <Fish size={14} className="text-sky-500" />,
};

function getIngredientIcon(name: string) {
  const key = name.toLowerCase();

  // Partial match (so "diced onion" still matches "onion")
  const matchedKey = Object.keys(ingredientIcons).find((k) =>
    key.includes(k)
  );

  return matchedKey
    ? ingredientIcons[matchedKey]
    : <Utensils size={14} className="text-gray-400" />;
}

export const IngredientCard: React.FC<IngredientCardProps> = ({
  ingredient,
  index,
}) => {
  const name = ingredient["Ingredient Name"] || `Ingredient ${index + 1}`;
  const details = [
    ingredient.Quantity,
    ingredient.Unit,
    ingredient.State ? `• ${ingredient.State}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex items-center p-3 rounded-xl shadow-sm border hover:shadow-md transition-all bg-white">
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 text-primary mr-3">
        {getIngredientIcon(name)}
      </div>
      <div className="flex flex-col">
        <span className="font-medium text-sm text-gray-800">{name}</span>
        {details && (
          <span className="text-xs text-gray-500">{details}</span>
        )}
      </div>
    </div>
  );
};
