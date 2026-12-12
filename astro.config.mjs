import { URL } from "node:url";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  trailingSlash: "always",
  integrations: [
    {
      name: "dona-cristina-development-previews",
      hooks: {
        "astro:config:setup": ({ command, injectRoute }) => {
          if (command === "dev") {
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
          }
        },
      },
    },
  ],
});
