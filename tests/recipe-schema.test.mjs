import assert from "node:assert/strict";
import { test } from "node:test";
import { recipeSchema } from "../src/lib/recipe-schema.ts";

const draft = {
  id: "teste-001",
  slug: "ficha-de-teste",
  title: "Ficha de teste",
  review: { status: "rascunho" },
};

const complete = {
  ...draft,
  description: "Descrição fictícia para teste do esquema.",
  categoryId: "acompanhamentos",
  ingredients: [
    {
      id: "ingrediente-teste",
      name: "Ingrediente de teste",
      quantity: { kind: "intervalo", min: "1/2", max: "1 1/2", unit: "xicara" },
    },
    {
      id: "tempero-teste",
      name: "Tempero de teste",
      quantity: { kind: "texto", text: "a gosto" },
    },
  ],
  steps: [
    {
      instruction: "Instrução fictícia de teste.",
      ingredientIds: ["ingrediente-teste"],
    },
  ],
  prepMinutes: 5,
  cookMinutes: 0,
  totalMinutes: 5,
  yield: { quantity: 2, unit: "porções" },
  difficulty: "facil",
  authorId: "teste",
  origin: { kind: "propria", reference: "Pauta fictícia de teste" },
  license: { name: "Simulação", reference: "Direitos fictícios de teste" },
  review: {
    status: "publicado",
    reviewerId: "teste",
    reviewedAt: "2026-12-01",
    evidenceRef: "evidencia-ficticia",
  },
  publishedAt: "2026-12-02",
};

function expectErrors(recipe, ...paths) {
  const result = recipeSchema.safeParse(recipe);
  assert.equal(result.success, false, "A ficha deveria ser rejeitada.");
  const reported = result.error.issues.map(({ path }) => path.join("."));
  for (const path of paths)
    assert(reported.includes(path), `${path}: ${reported}`);
}

test("valida os estados editoriais e exige evidência para liberar a ficha", () => {
  for (const status of ["rascunho", "em-revisao", "arquivado"]) {
    assert(recipeSchema.safeParse({ ...draft, review: { status } }).success);
  }
  expectErrors({ ...draft, review: { status: "pendente" } }, "review.status");
  expectErrors(
    { ...draft, review: { status: "publicado" } },
    "ingredients",
    "license",
    "review.reviewerId",
    "review.evidenceRef",
    "publishedAt",
  );
  expectErrors(
    { ...complete, review: { ...complete.review, status: "aprovado" } },
    "publishedAt",
  );
  const { publishedAt, ...unpublished } = complete;
  assert(
    recipeSchema.safeParse({
      ...unpublished,
      review: { ...complete.review, status: "aprovado" },
    }).success,
  );
  assert.equal(recipeSchema.parse(complete).publishedAt, publishedAt);
});

test("preserva frações e valida quantidades, unidades e tempos", () => {
  const result = recipeSchema.parse(complete);
  assert.equal(result.ingredients[0].quantity.min, "1/2");
  assert.deepEqual(result.ingredients[1].quantity, {
    kind: "texto",
    text: "a gosto",
  });
  const [entry] = complete.ingredients;
  expectErrors(
    {
      ...complete,
      ingredients: [{ ...entry, quantity: { ...entry.quantity, max: "1/4" } }],
    },
    "ingredients.0.quantity.max",
  );
  expectErrors(
    {
      ...complete,
      ingredients: [
        { ...entry, quantity: { ...entry.quantity, unit: "metro" } },
      ],
    },
    "ingredients.0.quantity.unit",
  );
  expectErrors({ ...complete, totalMinutes: 4 }, "totalMinutes");
  expectErrors({ ...complete, totalMinutes: 8 }, "timeNote");
  assert(
    recipeSchema.safeParse({
      ...complete,
      totalMinutes: 8,
      timeNote: "Espera de teste.",
    }).success,
  );
});

test("rejeita referências quebradas e identificadores locais repetidos", () => {
  expectErrors(
    {
      ...complete,
      ingredients: [complete.ingredients[0], complete.ingredients[0]],
      steps: [
        {
          ...complete.steps[0],
          ingredientIds: ["ausente"],
          photoIds: ["ausente"],
        },
      ],
      seo: { socialPhotoId: "ausente" },
    },
    "ingredients.1.id",
    "steps.0.ingredientIds.0",
    "steps.0.photoIds.0",
    "seo.socialPhotoId",
  );
});

test("valida taxonomia, cronologia e evidência de alegações", () => {
  expectErrors({ ...draft, subcategoryId: "teste" }, "categoryId");
  expectErrors(
    { ...complete, categoryId: "categoria-inexistente" },
    "categoryId",
  );
  expectErrors({ ...complete, updatedAt: "2026-11-25" }, "updatedAt");
  expectErrors({ ...complete, publishedAt: "2026-02-30" }, "publishedAt");
  expectErrors(
    { ...draft, allergens: [{ name: "Teste", status: "ausencia-verificada" }] },
    "allergens.0.evidence",
  );
});

test("mantém estimativas de planejamento separadas de dados verificados", () => {
  const estimate = {
    prepMinutes: [5, 8],
    cookMinutes: [10, 15],
    totalMinutes: [15, 23],
    yield: "2 porções estimadas",
    sources: [
      { title: "Referência de teste", url: "https://receita.example/" },
    ],
  };
  const planned = recipeSchema.parse({ ...draft, estimate });
  assert.equal(planned.totalMinutes, undefined);
  assert.deepEqual(planned.estimate, estimate);
  expectErrors(
    { ...draft, estimate: { ...estimate, prepMinutes: [8, 5] } },
    "estimate.prepMinutes",
  );
  expectErrors(
    {
      ...draft,
      estimate: {
        ...estimate,
        sources: [{ title: "Teste", url: "http://receita.example/" }],
      },
    },
    "estimate.sources.0.url",
  );
  expectErrors(
    { ...draft, estimate, review: { status: "publicado" } },
    "totalMinutes",
    "yield",
  );
});

test("permite publicação baseada em referências com estimativas explícitas", () => {
  const recipe = { ...complete };
  for (const field of [
    "prepMinutes",
    "cookMinutes",
    "totalMinutes",
    "yield",
    "difficulty",
  ]) {
    delete recipe[field];
  }
  const estimate = {
    prepMinutes: [5, 5],
    cookMinutes: [0, 0],
    totalMinutes: [5, 5],
    yield: "2 porções",
    sources: [
      { title: "Referência de teste", url: "https://receita.example/" },
    ],
  };
  const withReferences = {
    ...recipe,
    estimate,
    review: { ...recipe.review, basis: "referencias" },
  };
  const published = recipeSchema.parse(withReferences);
  assert.equal(published.totalMinutes, undefined);
  assert.equal(published.difficulty, undefined);
  assert.equal(published.estimate.yield, estimate.yield);
  expectErrors({ ...withReferences, estimate: undefined }, "estimate");
});
