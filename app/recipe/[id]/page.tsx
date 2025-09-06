import RecipeDetailPage from "@/components/RecipeDetailPage";
import { getRecipe } from "@/lib/api";


interface PageProps {
  params: Promise<{ id: string }>;
};


export default async function RecipePage({ params }: PageProps) {
  const { id } = await params;
  const recipe = await getRecipe(Number(id));

  if (!recipe) return <p>Loading...</p>;

  return (
    <RecipeDetailPage recipe={recipe} />
  );
}
