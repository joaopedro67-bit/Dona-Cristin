import { URL } from "node:url";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  integrations: [
    {
      name: "dona-cristina-development-previews",
      hooks: {
        "astro:config:setup": ({ command, injectRoute }) => {
          if (command === "dev") {
            injectRoute({
              pattern: "/previa-busca",
              entrypoint: new URL(
                "./src/previews/recipe-search.astro",
                import.meta.url,
              ),
            });
            injectRoute({
              pattern: "/design-system",
              entrypoint: new URL(
                "./src/previews/design-system.astro",
                import.meta.url,
              ),
            });
            injectRoute({
              pattern: "/previa-inicio",
              entrypoint: new URL("./src/previews/home.astro", import.meta.url),
            });
            injectRoute({
              pattern: "/previa-receitas",
              entrypoint: new URL(
                "./src/previews/recipe-catalog.astro",
                import.meta.url,
              ),
            });
            injectRoute({
              pattern: "/previa-receitas/[slug]",
              entrypoint: new URL(
                "./src/previews/recipe-review.astro",
                import.meta.url,
              ),
            });
          }
        },
      },
    },
  ],
});
