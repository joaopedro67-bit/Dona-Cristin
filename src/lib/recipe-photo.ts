import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import type { Recipe } from "./recipe-catalog";

export type RecipePhoto = NonNullable<Recipe["photos"]>[number];
const images = import.meta.glob<ImageMetadata>(
  "/src/assets/receitas/*.{avif,jpg,jpeg,png,webp}",
  { import: "default" },
);

export async function getRecipePhoto(
  photo: RecipePhoto,
  card = false,
  previewAsset?: ImageMetadata,
) {
  const image = previewAsset ?? (await images[`/${photo.src}`]?.());
  if (!image) throw new Error(`Foto da ficha ausente: ${photo.src}.`);
  if (image.width !== photo.width || image.height !== photo.height) {
    throw new Error(`Dimensões divergentes na foto ${photo.src}.`);
  }

  const width = Math.min(image.width, card ? 720 : 1080);
  const widths = [
    ...new Set([360, 720, width].filter((candidate) => candidate <= width)),
  ];
  const formatted = await getImage({
    src: image,
    alt: photo.alt,
    width,
    widths,
    sizes: card
      ? "(max-width: 36rem) 92vw, 48vw"
      : "(max-width: 48rem) 92vw, 720px",
    format: "webp",
  });
  return {
    ...formatted,
    alt: photo.alt,
    credit: photo.credit,
    illustrative: photo.illustrative,
  };
}
