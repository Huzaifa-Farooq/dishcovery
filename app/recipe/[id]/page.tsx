import RecipeDetailPage from "@/components/RecipeDetailPage";
import { getRecipe } from "@/lib/api";


interface PageProps {
  params: Promise<{ id: string }>;
};


export default async function RecipePage({ params }: PageProps) {
  const { id } = await params;

  if (isNaN(Number(id))) {
    return <p>Invalid recipe ID</p>;
  }

  const recipe = await getRecipe(Number(id));

  if (!recipe) return <p>Loading...</p>;

  return (
    <RecipeDetailPage recipe={recipe} />
  );
}
