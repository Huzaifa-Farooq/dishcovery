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
  const breadcrumbs = [];
  let crumbUrl = "/recipe/cuisine";

  for (const crumb of [
    recipe.continent,
    recipe.region,
    recipe.country,
  ]) {
    if (!crumb) continue;

    crumbUrl += `/${encodeURIComponent(crumb)}`;

    breadcrumbs.push({
      label: crumb,
      href: crumbUrl,
    });
  }

  return (
    <Card
      key={recipe.recipe_id}
      className="rounded-2xl overflow-hidden transition-all max-w-xs shadow-lg hover:shadow-xl"
      shadow="sm"
    >
      {/* Image */}
      <Link color="foreground" href={`/recipe/${recipe.recipe_id}`} className="hover:underline">
        <div className="relative w-full h-48 overflow-hidden shadow-sm hover:shadow-md transition-all">
          {recipe.primary_image ? (
            <Image
              isBlurred
              isZoomed
              alt={recipe.recipe_name}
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
          <Link color="foreground" href={"/recipe/" + recipe.recipe_id}>
            {recipe.recipe_name}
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
          {recipe.calories_total ? `${recipe.calories_total} kcal` : "-"} •{" "}
          {recipe.protein_g_total ? `${recipe.protein_g_total}g protein` : ""}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-red-500">
          <Star className="w-4 h-4 fill-current" />
          <span className="text-xs">
            {recipe.rating
              ? `${recipe.rating.average_rating?.toFixed(1) || 0} (${recipe.rating.total_ratings || 0})`
              : "0 (0)"}
          </span>
        </div>
      </CardFooter>
    </Card>
  );
};
