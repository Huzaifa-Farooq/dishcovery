import RecipeDetailPage from "@/components/RecipeDetailPage";
import { getRecipe } from "@/lib/api";


interface PageProps {
  params: {
    id: string;
  };
}

export default async function RecipePage({ params }: PageProps) {
  const recipe = await getRecipe(Number(params.id));

  if (!recipe) return <p>Loading...</p>;

  return (
    <RecipeDetailPage recipe={recipe} />
  );
}
