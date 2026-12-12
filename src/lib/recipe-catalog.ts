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

export function isIndexableRecipe({
  review,
  seo,
}: Pick<Recipe, "review" | "seo">) {
  return review.status === "publicado" && seo?.indexable !== false;
}

export function publishedRecipeBase(home: string) {
  return `${home}receitas/`;
}

export function principalPhoto(recipe: Recipe, preview: boolean) {
  return recipe.photos?.find(
    ({ role, src }) =>
      role === "principal" && (preview || !src.startsWith("src/previews/")),
  );
}

export function recipeCards(
  entries: readonly RecipeEntry[],
  routeBase: string,
  preview = false,
) {
  return entries
    .map(({ data }) => {
      const { title, description, categoryId, slug } = data;
      return {
        title,
        description,
        categoryId,
        href: `${routeBase}${slug}/`,
        photo: principalPhoto(data, preview),
      };
    })
    .sort((first, second) => first.title.localeCompare(second.title, "pt-BR"));
}
