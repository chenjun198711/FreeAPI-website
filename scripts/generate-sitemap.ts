import fs from "fs";
import path from "path";
import { API_ENRICHMENT } from "../src/lib/api-enrichment";
import { getAllArticleSlugs } from "../src/lib/blog-articles";

const BASE_URL = "https://freeapihub.cc";

interface ApiEntry {
  id: string;
  categorySlug: string;
}

interface Category {
  slug: string;
}

const apis: ApiEntry[] = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "data", "apis.json"), "utf-8")
);

const categories: Category[] = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "data", "categories.json"), "utf-8")
);

// Only include curated, hand-enriched API detail pages in the sitemap.
// Long-tail templated pages remain accessible to users but carry meta robots noindex.
const enrichedApiIds = new Set(Object.keys(API_ENRICHMENT));
const indexableApis = apis.filter((api) => enrichedApiIds.has(api.id));
const blogArticleSlugs = getAllArticleSlugs();

// Exclude thin utility pages (/search, /bookmarks) which are marked noindex.
const staticPages = [
  { url: "/", changefreq: "daily", priority: "1.0" },
  { url: "/categories", changefreq: "weekly", priority: "0.9" },
  { url: "/popular", changefreq: "weekly", priority: "0.9" },
  { url: "/blog", changefreq: "weekly", priority: "0.9" },
  { url: "/faq", changefreq: "monthly", priority: "0.7" },
  { url: "/about", changefreq: "monthly", priority: "0.6" },
  { url: "/contact", changefreq: "monthly", priority: "0.5" },
  { url: "/privacy", changefreq: "monthly", priority: "0.3" },
  { url: "/terms", changefreq: "monthly", priority: "0.3" },
];

function generateSitemap() {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  // Static pages
  for (const page of staticPages) {
    xml += "  <url>\n";
    xml += `    <loc>${BASE_URL}${page.url}</loc>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += "  </url>\n";
  }

  // Blog article pages
  for (const slug of blogArticleSlugs) {
    xml += "  <url>\n";
    xml += `    <loc>${BASE_URL}/blog/${slug}</loc>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.85</priority>\n`;
    xml += "  </url>\n";
  }

  // Category pages
  for (const cat of categories) {
    xml += "  <url>\n";
    xml += `    <loc>${BASE_URL}/category/${cat.slug}</loc>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.8</priority>\n`;
    xml += "  </url>\n";
  }

  // Enriched API detail pages only
  for (const api of indexableApis) {
    xml += "  <url>\n";
    xml += `    <loc>${BASE_URL}/api/${api.id}</loc>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.75</priority>\n`;
    xml += "  </url>\n";
  }

  xml += "</urlset>";

  const outDir = path.join(__dirname, "..", "out");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "sitemap.xml"), xml);
  const total =
    staticPages.length +
    blogArticleSlugs.length +
    categories.length +
    indexableApis.length;
  console.log(
    `Sitemap generated: ${total} URLs (${staticPages.length} static, ${blogArticleSlugs.length} blog, ${categories.length} categories, ${indexableApis.length} enriched APIs)`
  );
}

generateSitemap();
