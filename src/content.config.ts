import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { recipeSchema } from "./lib/recipe-schema";

const yamlRecipes = glob({
  base: "./src/content/receitas",
  pattern: "*.{yaml,yml}",
  generateId: ({ entry }) => entry,
});

const receitas = defineCollection({
  schema: recipeSchema,
  loader: {
    name: "dona-cristina-receitas",
    async load(context) {
      await yamlRecipes.load(context);

      for (const field of ["id", "slug"] as const) {
        const filesByValue = new Map<unknown, string>();
        for (const [file, { data }] of context.store.entries()) {
          const value = data[field];
          const previousFile = filesByValue.get(value);
          if (previousFile !== undefined) {
            throw new Error(
              `Catálogo de receitas: ${field} duplicado "${value}" em ${previousFile} e ${file}.`,
            );
          }
          filesByValue.set(value, file);
        }
      }
    },
  },
});

export const collections = { receitas };
