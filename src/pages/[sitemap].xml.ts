import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import {
  getPublishedRecipes,
  isIndexableRecipe,
  publishedRecipeBase,
} from "../lib/recipe-catalog";

interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const getStaticPaths = (async () => {
  const site = import.meta.env.SITE;
  const home = import.meta.env.BASE_URL;
  if (!site) return [];

  const entries = await getPublishedRecipes();
  if (entries.length === 0) return [];

  const recipeBase = publishedRecipeBase(home);
  const urls: SitemapEntry[] = [{ loc: new URL(home, site).href }];
  for (const { data } of entries) {
    if (!isIndexableRecipe(data)) continue;

    urls.push({
      loc: new URL(`${recipeBase}${data.slug}/`, site).href,
      lastmod: data.updatedAt ?? data.publishedAt,
    });
  }

  return [{ params: { sitemap: "sitemap" }, props: { urls } }];
}) satisfies GetStaticPaths;

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({
  props: { urls },
}) => {
  const entries = urls.map(
    ({ loc, lastmod }) =>
      `  <url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`,
  );
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=UTF-8" },
  });
};
