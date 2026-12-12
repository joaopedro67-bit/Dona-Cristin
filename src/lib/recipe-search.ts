export interface SearchableRecipe {
  title: string;
  category: string;
  description: string;
  ingredients: string;
}

const commonWords = new Set([
  "receita",
  "receitas",
  "de",
  "da",
  "do",
  "das",
  "dos",
  "com",
  "e",
]);

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Mark}/gu, "")
    .toLocaleLowerCase("pt-BR")
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

export function searchRecipes(
  query: string,
  recipes: readonly SearchableRecipe[],
) {
  const normalized = normalize(query);
  if (!normalized) return recipes.map((_, index) => index);

  const words = [...new Set(normalized.split(" "))].filter(
    (word) => !commonWords.has(word),
  );
  if (words.length === 0) return recipes.map((_, index) => index);
  return recipes
    .flatMap((recipe, index) => {
      const title = normalize(recipe.title);
      const category = normalize(recipe.category);
      const ingredients = normalize(recipe.ingredients);
      const description = normalize(recipe.description);
      const allText = `${title} ${category} ${ingredients} ${description}`;
      if (!words.every((word) => allText.includes(word))) return [];

      const weight = words.reduce(
        (score, word) =>
          score +
          (title.includes(word) ? 4 : 0) +
          (ingredients.includes(word) ? 2 : 0) +
          (category.includes(word) ? 1 : 0),
        0,
      );
      return [{ index, score: weight + (title === normalized ? 10 : 0) }];
    })
    .sort(
      (first, second) =>
        second.score - first.score || first.index - second.index,
    )
    .map(({ index }) => index);
}
