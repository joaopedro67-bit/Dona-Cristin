import { getCollection } from "astro:content";

export function getPublishedRecipes() {
  return getCollection(
    "receitas",
    ({ data }) => data.review.status === "publicado",
  );
}
