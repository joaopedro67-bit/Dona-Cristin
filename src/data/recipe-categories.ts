export const recipeCategories = [
  { id: "pratos-principais", label: "Pratos principais" },
  { id: "acompanhamentos", label: "Acompanhamentos" },
  { id: "sobremesas", label: "Sobremesas" },
] as const;

export type RecipeCategoryId = (typeof recipeCategories)[number]["id"];
