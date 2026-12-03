import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createServer } from "vite";

const origin = "https://ummah-academy-blue.vercel.app";
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const template = await readFile("dist/index.html", "utf8");
const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });

try {
  const { render } = await server.ssrLoadModule("/src/prerender.tsx");
  for (const language of ["ar", "en"]) {
    const page = render(language);
    const path = language === "ar" ? "/" : "/en/";
    const url = origin + path;
    const organization = origin + "/#organization";
    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "EducationalOrganization", "@id": organization, name: "Ummah Academy", alternateName: "أكاديمية أمة", url: origin + "/", logo: origin + "/images/ummah-logo.jpeg", sameAs: [page.social] },
        { "@type": "WebSite", "@id": origin + "/#website", name: "Ummah Academy", alternateName: "أكاديمية أمة", url: origin + "/", inLanguage: ["ar", "en"], publisher: { "@id": organization } },
        { "@type": "WebPage", "@id": url + "#webpage", url, name: page.title, description: page.description, inLanguage: language, isPartOf: { "@id": origin + "/#website" }, about: { "@id": organization } },
      ],
    };
    const metadata = `
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="ar" href="${origin}/" />
    <link rel="alternate" hreflang="en" href="${origin}/en/" />
    <link rel="alternate" hreflang="x-default" href="${origin}/" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Ummah Academy" />
    <meta property="og:title" content="${escape(page.title)}" />
    <meta property="og:description" content="${escape(page.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="${language === "ar" ? "ar_EG" : "en_US"}" />
    <meta property="og:image" content="${origin}/images/quran.jpg" />
    <meta property="og:image:alt" content="${language === "ar" ? "القرآن الكريم" : "The Holy Quran"}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`;
    const html = template
      .replace('<html lang="ar" dir="rtl">', `<html lang="${language}" dir="${language === "ar" ? "rtl" : "ltr"}">`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(page.title)}</title>`)
      .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${escape(page.description)}" />`)
      .replace("</head>", metadata + "\n  </head>")
      .replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);
    const directory = language === "ar" ? "dist" : "dist/en";
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/index.html`, html);
  }
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${["/", "/en/"].map(path => `  <url><loc>${origin}${path}</loc><xhtml:link rel="alternate" hreflang="ar" href="${origin}/"/><xhtml:link rel="alternate" hreflang="en" href="${origin}/en/"/><xhtml:link rel="alternate" hreflang="x-default" href="${origin}/"/></url>`).join("\n")}
</urlset>\n`);
  console.log("Prerendered Arabic and English pages, structured data, robots.txt and sitemap.xml.");
} finally {
  await server.close();
}
