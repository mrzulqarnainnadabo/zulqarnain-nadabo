import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
const siteUrl = "https://zulqarnain-nadabo.vercel.app";
const exportBasePath = "/zulqarnain-nadabo";

function canonicalForProduction(value) {
  try {
    const url = new URL(value);
    let pathname = url.pathname;
    if (pathname === exportBasePath || pathname === exportBasePath + "/") pathname = "";
    else if (pathname.startsWith(exportBasePath + "/")) pathname = pathname.slice(exportBasePath.length);
    pathname = pathname.replace(/\/$/, "");
    return url.origin + pathname;
  } catch {
    return "";
  }
}
const routes = [
  "",
  "/atlas",
  "/work/iseyc",
  "/work/civic-intelligence",
  "/work/hubil",
  "/work/cng-transition",
  "/work/sigma-geo",
  "/work/living-atlas",
  "/work/geospatial-workflows",
  "/work/blush",
  "/work/summit",
  "/work/mmb-class",
  "/work/from-girlhood-to-greatness",
];

function fail(message) {
  console.error(`SEO AUDIT FAILED: ${message}`);
  process.exitCode = 1;
}

function htmlFor(route) {
  const base = path.join(out, route.replace(/^\//, ""));
  const candidates = route === ""
    ? [path.join(out, "index.html")]
    : [path.join(base, "index.html"), `${base}.html`];
  const file = candidates.find((candidate) => fs.existsSync(candidate));
  if (!file) {
    fail(`Missing exported HTML for route "${route}"`);
    return "";
  }
  return fs.readFileSync(file, "utf8");
}

const seenTitles = new Set();
const seenDescriptions = new Set();
const knownRoutes = new Set(routes);
for (const route of routes) {
  const html = htmlFor(route);
  if (!html) continue;

  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  const h1Count = (html.match(/<h1\b/gi) || []).length;

  if (!title) fail(`${route || "/"} has no title`);
  else if (seenTitles.has(title)) fail(`Duplicate title: ${title}`);
  else seenTitles.add(title);

  if (!description) fail(`${route || "/"} has no meta description`);
  else if (seenDescriptions.has(description)) fail(`Duplicate meta description on ${route || "/"}`);
  else seenDescriptions.add(description);
  if (canonicalForProduction(canonical) !== `${siteUrl}${route}`) fail(`${route || "/"} has incorrect or missing canonical: ${canonical || "none"}`);
  if (h1Count !== 1) fail(`${route || "/"} has ${h1Count} H1 elements; expected exactly one`);

  const robotsTags = html.match(/<meta\b[^>]*\bname="(?:robots|googlebot)"[^>]*>/gi) || [];
  if (robotsTags.some((tag) => /noindex/i.test(tag))) fail(`${route || "/"} is marked noindex in exported HTML`);

  if (route.startsWith("/work/")) {
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    const parsed = scripts.map((match) => {
      try { return JSON.parse(match[1]); } catch { return null; }
    });
    if (!parsed.some((value) => value?.["@type"] === "Article")) fail(`${route} is missing valid Article JSON-LD`);
  }

  if (route === "") {
    for (const workRoute of routes.filter((item) => item.startsWith("/work/"))) {
      if (!new RegExp('href="' + exportBasePath + workRoute + '/?"').test(html)) fail(`Homepage does not internally link to ${workRoute}`);
    }
  }

  const internalPaths = [...html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)(?:[#?][^"]*)?"/gi)].map((match) => match[1].replace(/\/$/, ""));
  for (const internalPath of internalPaths) {
    let normalized = internalPath;
    if (normalized === exportBasePath || normalized === exportBasePath + "/") normalized = "";
    else if (normalized.startsWith(exportBasePath + "/")) normalized = normalized.slice(exportBasePath.length);
    normalized = normalized.replace(/\/$/, "");
    if (!knownRoutes.has(normalized)) fail(`${route || "/"} links to unknown internal route ${internalPath}`);
  }
}

const sitemapPath = path.join(out, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) fail("sitemap.xml was not generated");
else {
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  for (const route of routes) {
    if (!sitemap.includes(`<loc>${siteUrl}${route}</loc>`)) fail(`Sitemap is missing ${route || "/"}`);
  }
}

const robotsPath = path.join(out, "robots.txt");
if (!fs.existsSync(robotsPath)) fail("robots.txt was not generated");
else {
  const robots = fs.readFileSync(robotsPath, "utf8");
  for (const agent of ["Googlebot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"]) {
    if (!robots.includes(`User-Agent: ${agent}`)) fail(`robots.txt does not explicitly allow ${agent}`);
  }
  if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) fail("robots.txt does not advertise the sitemap");
}

if (process.exitCode) process.exit(process.exitCode);
console.log(`SEO audit passed: ${routes.length} public routes, unique titles and descriptions, canonicals, one H1 per route, internal links, Article JSON-LD, sitemap and crawler rules.`);
