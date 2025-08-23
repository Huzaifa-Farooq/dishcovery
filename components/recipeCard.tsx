import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Star } from "lucide-react";
import { RecipeDetail } from "@/types/recipe";
import { Link } from "@heroui/link";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/breadcrumbs";


interface RecipeCardProps {
    recipe: RecipeDetail
};

export const RecipeCard = ({ recipe }: RecipeCardProps) => {
    return (
        <Card
            key={recipe.id}
            shadow="sm"
            className="rounded-2xl overflow-hidden hover:shadow-lg transition-all max-w-xs"
        >
            {/* Image */}
            <Link color="foreground" href={"/recipe/" + recipe.id}>
                {recipe.primary_image ? (
                    <img
                        src={recipe.primary_image}
                        alt={recipe.title}
                        className="w-full h-48 object-cover"
                    />
                ) : (
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                        No Image
                    </div>
                )}
            </Link>

            {/* Card Content */}
            <CardHeader className="flex flex-col items-start gap-1">
                <h2 className="text-lg font-semibold">
                    <Link color="foreground" href={"/recipe/" + recipe.id}>{recipe.title}</Link>
                </h2>
                <Breadcrumbs className="text-gray-500 text-xs">
                    <BreadcrumbItem>{recipe.cuisine_group}</BreadcrumbItem>
                    <BreadcrumbItem>{recipe.region}</BreadcrumbItem>
                    <BreadcrumbItem>{recipe.country}</BreadcrumbItem>
                </Breadcrumbs>
            </CardHeader>

            {/* <CardBody className="text-sm text-gray-600 line-clamp-3">
                {recipe.description || "No description available."}
            </CardBody> */}

            <CardFooter className="flex items-center justify-between">
                {/* Nutrition */}
                <p className="text-xs text-gray-500">
                    {recipe.calories ? `${recipe.calories} kcal` : "—"} •{" "}
                    {recipe.protein ? `${recipe.protein}g protein` : ""}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 text-red-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-xs">
                        {recipe.rating_overall ? `${recipe.rating_overall.toFixed(1)} (${recipe.rating_count})` : "0 (0)"}
                    </span>
                </div>
            </CardFooter>
        </Card>
    )
}