import assert from "node:assert/strict";
import { test } from "node:test";
import { searchRecipes } from "../src/lib/recipe-search.ts";

const recipes = [
  {
    title: "Cocada de colher",
    description: "Doce cremoso",
    category: "Sobremesas",
    ingredients: "coco leite",
  },
  {
    title: "Feijão-fradinho com vinagrete",
    description: "Salada fria",
    category: "Pratos principais",
    ingredients: "feijão tomate cebola-roxa",
  },
  {
    title: "Farofa de cebola",
    description: "Farinha tostada",
    category: "Acompanhamentos",
    ingredients: "farinha cebola manteiga",
  },
];

test("busca por título e ingredientes com ou sem acentos e pontuação", () => {
  assert.deepEqual(searchRecipes("  FEIJAO fradinho, tomate  ", recipes), [1]);
  assert.deepEqual(searchRecipes("receita de feijão com tomate", recipes), [1]);
  assert.deepEqual(searchRecipes("côco", recipes), [0]);
  assert.deepEqual(searchRecipes("acompanhamentos", recipes), [2]);
});

test("prioriza títulos, mantém a ordem inicial e informa a ausência de correspondência", () => {
  assert.deepEqual(searchRecipes("cebola", recipes), [2, 1]);
  assert.deepEqual(searchRecipes(" ", recipes), [0, 1, 2]);
  assert.deepEqual(searchRecipes("coco abobora", recipes), []);
});
