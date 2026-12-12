import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import type { Recipe } from "./recipe-catalog";

type Photo = NonNullable<Recipe["photos"]>[number];
const images = import.meta.glob<ImageMetadata>(
  "/src/assets/receitas/*.{avif,jpg,jpeg,png,webp}",
  { import: "default" },
);

export async function getRecipePhoto(photo: Photo) {
  const loadImage = images[`/${photo.src}`];
  if (!loadImage) throw new Error(`Foto da ficha ausente: ${photo.src}.`);

  const image = await loadImage();
  if (image.width !== photo.width || image.height !== photo.height) {
    throw new Error(`Dimensões divergentes na foto ${photo.src}.`);
  }

  const width = Math.min(image.width, 1080);
  const formatted = await getImage({
    src: image,
    alt: photo.alt,
    width,
    widths: [360, 720, width].filter((candidate) => candidate <= width),
    sizes: "(max-width: 48rem) 92vw, 720px",
    format: "webp",
  });
  return { ...formatted, alt: photo.alt, credit: photo.credit };
}
