import type { ImageMetadata } from "astro";
import { getCollection } from "astro:content";
import { isRenderableRecipe } from "../lib/recipe-catalog";
import type { RecipePhoto } from "../lib/recipe-photo";

const illustrations = import.meta.glob<ImageMetadata>(
  "/src/previews/assets/receitas/*.{avif,jpg,jpeg,png,webp}",
  { import: "default" },
);

export function loadPreviewAsset(photo?: RecipePhoto) {
  return photo?.illustrative ? illustrations[`/${photo.src}`]?.() : undefined;
}

export async function getReviewRecipes() {
  const entries = await getCollection(
    "receitas",
    ({ data }) =>
      data.review.status !== "publicado" && data.review.status !== "arquivado",
  );
  return entries.filter(isRenderableRecipe);
}
