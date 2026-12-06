import { Card, CardHeader, CardFooter } from "@heroui/card";
import { Star } from "lucide-react";
import Link from "next/link";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/breadcrumbs";
import { Image } from "@heroui/image";

import { RecipeSummary } from "@/types/recipe";

interface RecipeCardProps {
  recipe: RecipeSummary;
}

export const RecipeCard = ({ recipe }: RecipeCardProps) => {
  const breadcrumbs = [
    { label: recipe.cuisine_group, href: `/recipe/cuisine/${encodeURIComponent(recipe.cuisine_group)}` },
    { label: recipe.cuisine_subregion, href: `/recipe/cuisine/${encodeURIComponent(recipe.cuisine_group)}/${encodeURIComponent(recipe.cuisine_subregion)}` },
    { label: recipe.cuisine_country, href: `/recipe/cuisine/${encodeURIComponent(recipe.cuisine_group)}/${encodeURIComponent(recipe.cuisine_subregion)}/${encodeURIComponent(recipe.cuisine_country)}` },
  ];
  return (
    <Card
      key={recipe.id}
      className="rounded-2xl overflow-hidden transition-all max-w-xs shadow-lg hover:shadow-xl"
      shadow="sm"
    >
      {/* Image */}
      <Link color="foreground" href={`/recipe/${recipe.id}`} className="hover:underline">
        <div className="relative w-full h-48 overflow-hidden shadow-sm hover:shadow-md transition-all">
          {recipe.primary_image ? (
            <Image
              isBlurred
              isZoomed
              alt={recipe.title}
              src={recipe.primary_image}
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 rounded-2xl">
              No Image
            </div>
          )}
        </div>
      </Link>

      {/* Card Content */}
      <CardHeader className="flex flex-col items-start gap-1">
        <h2 className="text-lg font-semibold">
          <Link color="foreground" href={"/recipe/" + recipe.id}>
            {recipe.title}
          </Link>
        </h2>
        <Breadcrumbs className="text-gray-500 text-xs"> 
          {breadcrumbs.map((crumb, index) => (
            <BreadcrumbItem
              key={index}
              isDisabled={index === breadcrumbs.length - 1}
              isCurrent={index === breadcrumbs.length - 1}
            >
              <Link color="foreground" href={crumb.href} className="hover:underline">
                {crumb.label}
              </Link>
            </BreadcrumbItem>
          ))}
        </Breadcrumbs>
      </CardHeader>

      {/* <CardBody className="text-sm text-gray-600 line-clamp-3">
                {recipe.description || "No description available."}
            </CardBody> */}

      <CardFooter className="flex items-center justify-between">
        {/* Nutrition */}
        <p className="text-xs text-gray-500">
          {recipe.calories ? `${recipe.calories} kcal` : "-"} •{" "}
          {recipe.protein ? `${recipe.protein}g protein` : ""}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-red-500">
          <Star className="w-4 h-4 fill-current" />
          <span className="text-xs">
            {recipe.rating_overall
              ? `${recipe.rating_overall.toFixed(1)} (${recipe.rating_count})`
              : "0 (0)"}
          </span>
        </div>
      </CardFooter>
    </Card>
  );
};
