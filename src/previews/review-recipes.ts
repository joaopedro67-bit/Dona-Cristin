import { getCollection } from "astro:content";
import { isRenderableRecipe } from "../lib/recipe-catalog";

export async function getReviewRecipes() {
  const entries = await getCollection(
    "receitas",
    ({ data }) =>
      data.review.status !== "publicado" && data.review.status !== "arquivado",
  );
  return entries.filter(isRenderableRecipe);
}
