import { z } from "astro/zod";
import { recipeCategories } from "../data/recipe-categories.ts";

const text = z.string().trim().min(1);
const identifier = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u);
const date = z.iso.date();
const minutes = z.int().nonnegative();
const positiveNumber = z.number().positive();
const measure = z.union([
  positiveNumber,
  z
    .string()
    .regex(/^(?:[1-9]\d* )?[1-9]\d*\/[1-9]\d*$/u)
    .max(24),
]);
const unit = z.enum([
  "g",
  "kg",
  "ml",
  "l",
  "xicara",
  "colher-de-sopa",
  "colher-de-cha",
  "unidade",
  "pitada",
]);

export function numericMeasure(measurement: z.infer<typeof measure>): number {
  if (typeof measurement === "number") return measurement;

  const parts = measurement.split(" ");
  const [numerator, denominator] = parts.at(-1)!.split("/").map(Number);
  return (parts.length === 2 ? Number(parts[0]) : 0) + numerator / denominator;
}

const ingredientQuantity = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("exata"), value: measure, unit }),
  z
    .strictObject({
      kind: z.literal("intervalo"),
      min: measure,
      max: measure,
      unit,
    })
    .refine(({ min, max }) => numericMeasure(min) < numericMeasure(max), {
      path: ["max"],
      message: "O limite máximo deve ser maior que o mínimo.",
    }),
  z.strictObject({ kind: z.literal("texto"), text }),
]);

const ingredient = z.strictObject({
  id: identifier,
  name: text,
  quantity: ingredientQuantity,
  group: text.optional(),
  note: text.optional(),
});

const step = z.strictObject({
  instruction: text,
  ingredientIds: z.array(identifier).optional(),
  photoIds: z.array(identifier).optional(),
});

const rights = z.strictObject({ name: text, reference: text });
const timeRange = z
  .tuple([minutes, minutes])
  .refine(([min, max]) => min <= max, {
    message: "O fim do intervalo deve ser igual ou maior que o início.",
  });
const estimate = z.strictObject({
  prepMinutes: timeRange,
  cookMinutes: timeRange,
  totalMinutes: timeRange,
  yield: text,
  sources: z
    .array(
      z.strictObject({ title: text, url: z.url({ protocol: /^https$/u }) }),
    )
    .min(1),
});

const photo = z
  .strictObject({
    id: identifier,
    src: z
      .string()
      .regex(
        /^src\/(?:previews\/)?assets\/receitas\/[a-z0-9]+(?:-[a-z0-9]+)*\.(?:avif|jpe?g|png|webp)$/u,
      ),
    width: z.int().positive(),
    height: z.int().positive(),
    alt: text,
    credit: text,
    license: rights,
    role: z.enum(["principal", "preparo", "galeria"]),
    illustrative: z.boolean().optional(),
  })
  .refine(
    ({ src, illustrative }) =>
      !src.startsWith("src/previews/") || illustrative === true,
    {
      path: ["src"],
      message:
        "Uma imagem na pasta de prévia deve ser identificada como ilustrativa.",
    },
  );

const evidence = z.strictObject({ source: text, verifiedAt: date });
const nutrition = evidence.extend({
  basis: text,
  method: text,
  values: z
    .array(
      z.strictObject({
        name: text,
        unit: text,
        value: z.number().nonnegative(),
      }),
    )
    .min(1),
});
const dietary = z.strictObject({ claim: text, evidence });
const allergen = z.strictObject({
  name: text,
  status: z.enum(["presente", "risco-contato-cruzado", "ausencia-verificada"]),
  evidence,
});

const review = z.strictObject({
  status: z.enum([
    "rascunho",
    "em-revisao",
    "aprovado",
    "publicado",
    "arquivado",
  ]),
  reviewerId: identifier.optional(),
  reviewedAt: date.optional(),
  evidenceRef: identifier.optional(),
  basis: z.enum(["referencias", "preparo-observado"]).optional(),
});

const preparationFields = {
  prepMinutes: minutes,
  cookMinutes: minutes,
  totalMinutes: minutes,
  yield: z.strictObject({
    quantity: positiveNumber,
    unit: text,
    note: text.optional(),
  }),
  difficulty: z.enum(["facil", "media", "dificil"]),
};

const editorialFields = {
  description: text,
  categoryId: z.enum(recipeCategories.map(({ id }) => id)),
  ingredients: z.array(ingredient).min(1),
  steps: z.array(step).min(1),
  authorId: identifier,
  origin: z.strictObject({
    kind: z.enum(["propria", "licenciada"]),
    reference: text,
  }),
  license: rights,
};

export const recipeSchema = z
  .strictObject({
    ...z.object(editorialFields).partial().shape,
    ...z.object(preparationFields).partial().shape,
    id: identifier,
    slug: identifier,
    title: text,
    review,
    subcategoryId: identifier.optional(),
    timeNote: text.optional(),
    estimate: estimate.optional(),
    photos: z.array(photo).optional(),
    nutrition: nutrition.optional(),
    dietary: z.array(dietary).optional(),
    allergens: z.array(allergen).optional(),
    publishedAt: date.optional(),
    updatedAt: date.optional(),
    seo: z
      .strictObject({
        title: text.optional(),
        description: text.optional(),
        socialPhotoId: identifier.optional(),
        indexable: z.boolean().optional(),
      })
      .optional(),
  })
  .superRefine((recipe, context) => {
    function issue(path: (string | number)[], message: string) {
      context.addIssue({ code: "custom", path, message });
    }

    const { status } = recipe.review;
    if (status === "aprovado" || status === "publicado") {
      const expectedFields =
        recipe.review.basis === "referencias"
          ? { ...editorialFields, estimate }
          : { ...editorialFields, ...preparationFields };
      for (const field of Object.keys(
        expectedFields,
      ) as (keyof typeof recipe)[]) {
        if (recipe[field] === undefined) {
          issue([field], "Campo obrigatório para ficha aprovada ou publicada.");
        }
      }
      for (const field of [
        "reviewerId",
        "reviewedAt",
        "evidenceRef",
      ] as const) {
        if (recipe.review[field] === undefined) {
          issue(["review", field], "Registre a revisão editorial.");
        }
      }
    }

    const { publishedAt, updatedAt } = recipe;
    if (status === "publicado" && !publishedAt) {
      issue(["publishedAt"], "Informe a data de publicação.");
    }
    if (publishedAt && status !== "publicado" && status !== "arquivado") {
      issue(
        ["publishedAt"],
        "A data de publicação pertence à ficha publicada ou ao seu arquivo.",
      );
    }
    if (updatedAt && (!publishedAt || updatedAt < publishedAt)) {
      issue(
        ["updatedAt"],
        "A atualização deve ocorrer na data de publicação ou depois dela.",
      );
    }
    const latestPublicationDate = updatedAt ?? publishedAt;
    if (
      latestPublicationDate &&
      recipe.review.reviewedAt &&
      recipe.review.reviewedAt > latestPublicationDate
    ) {
      issue(
        ["review", "reviewedAt"],
        "A revisão deve ocorrer até a data de publicação ou atualização.",
      );
    }

    if (recipe.subcategoryId && !recipe.categoryId) {
      issue(
        ["categoryId"],
        "Vincule a subcategoria a uma categoria principal.",
      );
    }

    const { prepMinutes, cookMinutes, totalMinutes } = recipe;
    if (
      totalMinutes !== undefined &&
      prepMinutes !== undefined &&
      cookMinutes !== undefined
    ) {
      if (totalMinutes < Math.max(prepMinutes, cookMinutes)) {
        issue(
          ["totalMinutes"],
          "O tempo total precisa cobrir a etapa mais longa.",
        );
      } else if (
        totalMinutes !== prepMinutes + cookMinutes &&
        !recipe.timeNote
      ) {
        issue(
          ["timeNote"],
          "Explique o tempo de espera ou a sobreposição de etapas.",
        );
      }
    }

    function collectIds(items: readonly { id: string }[], field: string) {
      const ids = new Set<string>();
      items.forEach(({ id }, index) => {
        if (ids.has(id))
          issue([field, index, "id"], `Identificador duplicado "${id}".`);
        ids.add(id);
      });
      return ids;
    }

    const ingredientIds = collectIds(recipe.ingredients ?? [], "ingredients");
    const photoIds = collectIds(recipe.photos ?? [], "photos");
    if (
      (recipe.photos ?? []).filter(({ role }) => role === "principal").length >
      1
    ) {
      issue(["photos"], "Selecione uma única foto principal.");
    }
    recipe.steps?.forEach((item, index) => {
      for (const [field, ids] of [
        ["ingredientIds", ingredientIds],
        ["photoIds", photoIds],
      ] as const) {
        item[field]?.forEach((id, refIndex) => {
          if (!ids.has(id))
            issue(
              ["steps", index, field, refIndex],
              `Referência desconhecida "${id}".`,
            );
        });
      }
    });
    if (recipe.seo?.socialPhotoId && !photoIds.has(recipe.seo.socialPhotoId)) {
      issue(
        ["seo", "socialPhotoId"],
        "Selecione uma foto cadastrada na ficha.",
      );
    }
  });
