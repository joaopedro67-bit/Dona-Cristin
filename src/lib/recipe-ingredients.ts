import type { Recipe } from "./recipe-catalog";
import { numericMeasure } from "./recipe-schema.ts";

type Ingredient = Recipe["ingredients"][number];
const unitLabels = {
  g: ["g", "g"],
  kg: ["kg", "kg"],
  ml: ["ml", "ml"],
  l: ["l", "l"],
  xicara: ["xícara", "xícaras"],
  "colher-de-sopa": ["colher de sopa", "colheres de sopa"],
  "colher-de-cha": ["colher de chá", "colheres de chá"],
  unidade: ["unidade", "unidades"],
  pitada: ["pitada", "pitadas"],
} as const;

function formatNumber(value: number | string) {
  return typeof value === "number"
    ? value.toLocaleString("pt-BR", { maximumFractionDigits: 16 })
    : value;
}

export function formatIngredient({ name, quantity, note }: Ingredient) {
  const ingredientName = note ? `${name} (${note})` : name;
  if (quantity.kind === "texto") return `${ingredientName} ${quantity.text}`;

  const largestMeasure =
    quantity.kind === "exata" ? quantity.value : quantity.max;
  const [singular, plural] = unitLabels[quantity.unit];
  const unit = numericMeasure(largestMeasure) <= 1 ? singular : plural;
  const amount =
    quantity.kind === "exata"
      ? formatNumber(quantity.value)
      : `${formatNumber(quantity.min)} a ${formatNumber(quantity.max)}`;
  return `${amount} ${unit} de ${ingredientName}`;
}

export function groupIngredients(ingredients: readonly Ingredient[]) {
  const groups: { name?: string; items: Ingredient[] }[] = [];
  for (const ingredient of ingredients) {
    const previous = groups.at(-1);
    if (previous && previous.name === ingredient.group) {
      previous.items.push(ingredient);
    } else {
      groups.push({ name: ingredient.group, items: [ingredient] });
    }
  }
  return groups;
}
