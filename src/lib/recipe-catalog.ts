import { getCollection, type CollectionEntry } from "astro:content";

type Entry = CollectionEntry<"receitas">;
type RecipeData = Entry["data"];
type DisplayFields = "categoryId" | "description" | "ingredients" | "steps";
export type Recipe = RecipeData & Required<Pick<RecipeData, DisplayFields>>;
type RecipeEntry = Entry & { data: Recipe };

export function isRenderableRecipe(entry: Entry): entry is RecipeEntry {
  const { categoryId, description, ingredients, steps } = entry.data;
  return Boolean(
    categoryId && description && ingredients?.length && steps?.length,
  );
}

export async function getPublishedRecipes() {
  const entries = await getCollection(
    "receitas",
    ({ data }) => data.review.status === "publicado",
  );
  return entries.map((entry) => {
    if (!isRenderableRecipe(entry)) {
      throw new Error(`A ficha publicada ${entry.data.slug} está incompleta.`);
    }
    return entry;
  });
}

export function recipeCards(
  entries: readonly RecipeEntry[],
  routeBase: string,
) {
  return entries
    .map(({ data: { title, description, categoryId, slug } }) => ({
      title,
      description,
      categoryId,
      href: `${routeBase}${slug}/`,
    }))
    .sort((first, second) => first.title.localeCompare(second.title, "pt-BR"));
}
