import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile, readdir, lstat } from "node:fs/promises";
import { createServer } from "node:net";
import { join, resolve } from "node:path";
import process from "node:process";
import { setTimeout } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const { AbortSignal, fetch, URL, console } = globalThis;
const base = (process.argv[2] ?? "/").replace(/\/*$/, "/");
assert.match(
  base,
  /^\/(?!\/)[^?#\\]*$/u,
  "Use um caminho base como / ou /projeto/.",
);

const output = resolve("dist");
const privateNames = new Set([".git", ".github", ".private", "node_modules"]);
const sourceDirectories = new Set(["docs", "Logo", "Referências"]);
for (const entry of await readdir(output, {
  recursive: true,
  withFileTypes: true,
})) {
  const name = entry.name.toLowerCase();
  const isSourceDirectory =
    entry.parentPath === output && sourceDirectories.has(entry.name);
  assert(
    !isSourceDirectory &&
      !privateNames.has(name) &&
      !/^\.env(?:\.|$)/u.test(name),
    `Arquivo ou diretório privado em dist/: ${entry.name}`,
  );
  assert(!entry.isSymbolicLink(), `Link simbólico em dist/: ${entry.name}`);
  if (entry.isFile()) {
    const { nlink } = await lstat(join(entry.parentPath, entry.name));
    assert.equal(nlink, 1, `Link físico em dist/: ${entry.name}`);
  }
}

const index = await readFile(join(output, "index.html"), "utf8");
const notFound = await readFile(join(output, "404.html"), "utf8");
const astroPackage = new URL(import.meta.resolve("astro/package.json"));
const { bin } = JSON.parse(await readFile(astroPackage, "utf8"));
const astro = fileURLToPath(
  new URL(typeof bin === "string" ? bin : bin.astro, astroPackage),
);

const socket = createServer().listen(0, "127.0.0.1");
await once(socket, "listening");
const { port } = socket.address();
await new Promise((done) => socket.close(done));

const origin = `http://127.0.0.1:${port}`;
const home = new URL(base, origin);
const missing = new URL("rota-nao-existente-para-verificacao/", home);
const preview = spawn(
  process.execPath,
  [
    astro,
    "preview",
    "--host",
    "127.0.0.1",
    "--port",
    String(port),
    "--base",
    base,
  ],
  { stdio: ["ignore", "pipe", "pipe"] },
);
const closed = once(preview, "close");
let log = "";
for (const stream of [preview.stdout, preview.stderr]) {
  stream.on("data", (chunk) => {
    log += chunk;
  });
}

function request(url) {
  return fetch(url, { redirect: "manual", signal: AbortSignal.timeout(1500) });
}

function links(html, page) {
  return [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/gu)].map(
    ([, href]) => new URL(href, page),
  );
}

function indexableCanonical(html) {
  if (html.includes('<meta name="robots" content="noindex"')) return undefined;

  const [, canonical] =
    html.match(/<link rel="canonical" href="([^"]+)"/u) ?? [];
  assert(canonical, "Página indexável sem canônica.");
  return canonical;
}

async function waitForPreview(url) {
  let lastError;
  for (let attempt = 0; attempt < 60 && preview.exitCode === null; attempt++) {
    try {
      return await request(url);
    } catch (error) {
      lastError = error;
      await setTimeout(100);
    }
  }
  throw new Error("A prévia do Astro não respondeu.", { cause: lastError });
}

async function checkCss(html, page) {
  const stylesheets = [
    ...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/gu),
  ];
  const inlineStyles = html.matchAll(/<style\b[^>]*>(.*?)<\/style>/gsu);
  assert(
    stylesheets.length > 0 ||
      Array.from(inlineStyles).some(([, css]) => css.trim().length > 0),
    "CSS ausente.",
  );
  for (const [, href] of stylesheets) {
    const url = new URL(href, page);
    assert(
      url.origin === origin && url.pathname.startsWith(base),
      `CSS fora da base: ${href}`,
    );
    const response = await request(url);
    assert.equal(response.status, 200, href);
    assert.match(response.headers.get("content-type") ?? "", /^text\/css/u);
    await response.arrayBuffer();
  }
}

try {
  const homeResponse = await waitForPreview(home);
  assert.equal(homeResponse.status, 200);
  assert.equal(await homeResponse.text(), index);

  const missingResponse = await request(missing);
  assert.equal(missingResponse.status, 404);
  assert.equal(await missingResponse.text(), notFound);

  for (const path of [
    "design-system/",
    "previa-inicio/",
    "previa-receitas/",
    "previa-busca/",
  ]) {
    const privatePreview = await request(new URL(path, home));
    assert.equal(
      privatePreview.status,
      404,
      `A prévia ${path} entrou no build.`,
    );
    await privatePreview.arrayBuffer();
  }

  const [, href] = notFound.match(/<a href="([^"]+)"/u) ?? [];
  assert(href, "Link de retorno ausente na página 404.");
  assert.equal(
    new URL(href, missing).href,
    home.href,
    "Link de retorno incorreto.",
  );

  await checkCss(index, home);
  await checkCss(notFound, missing);
  const search = new URL("busca/", home);
  assert(
    links(index, home).some(({ href }) => href === search.href),
    "A lupa deve levar à busca dentro da base.",
  );
  const searchResponse = await request(search);
  assert.equal(searchResponse.status, 200, search.href);
  const searchPage = await searchResponse.text();
  assert(searchPage.includes('<meta name="robots" content="noindex"'));
  await checkCss(searchPage, search);

  const expectedSitemapUrls = [];
  const homeCanonical = indexableCanonical(index);
  if (homeCanonical) expectedSitemapUrls.push(homeCanonical);

  const recipes = links(index, home).filter(({ pathname }) =>
    /\/receitas\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/u.test(pathname),
  );
  const catalog = new URL("#receitas", home);
  for (const url of recipes) {
    assert(url.origin === origin && url.pathname.startsWith(base), url.href);
    const response = await request(url);
    assert.equal(response.status, 200, url.href);
    const page = await response.text();
    const destinations = links(page, url).map((link) => link.href);
    assert(destinations.includes(catalog.href), `Retorno ausente: ${url.href}`);
    for (const fragment of ["ingredientes", "modo-de-preparo"]) {
      assert(
        destinations.includes(new URL(`#${fragment}`, url).href),
        url.href,
      );
      assert(page.includes(`id="${fragment}"`), `Destino ausente: ${fragment}`);
    }
    await checkCss(page, url);
    const canonical = indexableCanonical(page);
    if (canonical) expectedSitemapUrls.push(canonical);
  }

  const sitemap = await request(new URL("sitemap.xml", home));
  if (expectedSitemapUrls.length > 0) {
    assert.equal(sitemap.status, 200, "Sitemap indisponível.");
    assert.match(
      sitemap.headers.get("content-type") ?? "",
      /^(application|text)\/xml\b/u,
    );
    const xml = await sitemap.text();
    const sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gu)].map(
      ([, loc]) => loc,
    );
    assert.deepEqual(
      sitemapUrls.sort(),
      expectedSitemapUrls.sort(),
      "O sitemap deve listar exatamente as canônicas indexáveis.",
    );
  } else {
    assert.equal(sitemap.status, 404, "Sitemap gerado sem URLs indexáveis.");
    await sitemap.arrayBuffer();
  }

  console.log(
    `Prévia validada em ${base}: home, 404, CSS, ${recipes.length} ficha(s) e ${expectedSitemapUrls.length} URL(s) indexáveis.`,
  );
} catch (error) {
  console.error(log);
  throw error;
} finally {
  if (preview.exitCode === null) preview.kill();
  await closed;
}
