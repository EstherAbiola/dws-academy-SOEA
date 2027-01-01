// After `vite build`: give every public page its own ready-made HTML head, so search
// engines and WhatsApp/LinkedIn link previews see the right title, description,
// share picture and search details without running the app. Also writes
// sitemap.xml and robots.txt.
//
// Pages are written to dist-seo/ as "<page>.html", with a list (dist-seo/keys.txt)
// of the S3 key each one is uploaded to (e.g. "join", "courses/<id>"), because a
// folder cannot hold both a file "courses" and a folder "courses". The deploy
// workflow uploads them with the HTML content type. Nothing here changes what
// visitors see: the app still loads and draws the page as before.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dist = path.join(root, "dist");
const out = path.join(root, "dist-seo");
const SEO = JSON.parse(fs.readFileSync(path.join(root, "src/lib/seoRoutes.json"), "utf8"));
const SITE = SEO.site;
const API = (process.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

const esc = (s) =>
  String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const abs = (u) => (!u ? `${SITE}${SEO.image}` : /^https?:\/\//.test(u) ? u : `${SITE}${u}`);
const plain = (html) => String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const clip = (s, n = 155) => (s.length > n ? `${s.slice(0, n - 3).trimEnd()}…` : s);

const ORG = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SEO.brand,
  alternateName: "SOEA",
  url: SITE,
  logo: `${SITE}/school-logo.jpeg`,
  description: SEO.routes["/"].description,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
};

const FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SEO.faq.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

function courseLd(c, url) {
  const price = Number(c.price || 0);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: clip(plain(c.description), 300) || `${c.title}, an online course from ${SEO.brand}.`,
    url,
    provider: { "@type": "EducationalOrganization", name: SEO.brand, sameAs: SITE },
    offers: {
      "@type": "Offer",
      category: price > 0 ? "Paid" : "Free",
      price,
      priceCurrency: "NGN",
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: "PT2H",
    },
  };
}

const programmeLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Event Planning Training Programme (Hybrid)",
  description: SEO.routes["/join"].description,
  url: `${SITE}/join`,
  provider: { "@type": "EducationalOrganization", name: SEO.brand, sameAs: SITE },
  offers: [
    { "@type": "Offer", name: "3 months", price: 350000, priceCurrency: "NGN", category: "Paid" },
    { "@type": "Offer", name: "12 months", price: 500000, priceCurrency: "NGN", category: "Paid" },
  ],
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "Blended", startDate: "2027-01-19", location: "Lagos, Nigeria" },
};

function head({ title, description, url, image, imageSize, ld = [] }) {
  const [imgW, imgH] = imageSize || [1200, 630];
  const lines = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="${esc(SEO.brand)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:width" content="${imgW}" />`,
    `<meta property="og:image:height" content="${imgH}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    ...ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, "\\u003c")}</script>`),
  ];
  return lines.join("\n    ");
}

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const START = "<!-- seo:start -->";
const END = "<!-- seo:end -->";
if (!template.includes(START) || !template.includes(END)) {
  throw new Error("index.html needs the <!-- seo:start --> and <!-- seo:end --> markers");
}
// The page's main words, inside the app's root element, so search engines and AI
// assistants that do not run the app can still read them. Visually hidden (the app
// draws the same words), and React replaces it as soon as the app starts.
const ROOT = '<div id="root"></div>';
if (!template.includes(ROOT)) throw new Error('index.html needs <div id="root"></div>');
const HIDE = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
function snapshot({ heading, description, sections = [] }) {
  const parts = [`<h1>${esc(heading)}</h1>`, `<p>${esc(description)}</p>`];
  for (const sec of sections) {
    if (sec.heading) parts.push(`<h2>${esc(sec.heading)}</h2>`);
    if (sec.text) parts.push(`<p>${esc(sec.text)}</p>`);
    if (sec.items?.length) parts.push(`<ul>${sec.items.map((i) => `<li>${i.href ? `<a href="${esc(i.href)}">${esc(i.text)}</a>` : esc(i.text)}</li>`).join("")}</ul>`);
  }
  return `<div id="root"><div data-seo-snapshot style="${HIDE}">${parts.join("")}</div></div>`;
}
const render = (meta) =>
  template
    .replace(new RegExp(`${START}[\\s\\S]*?${END}`), `${START}\n    ${head(meta)}\n    ${END}`)
    .replace(ROOT, meta.body ? snapshot(meta.body) : ROOT);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const keys = [];
const sitemap = [];
let n = 0;
function page(routePath, meta, { canonical, inSitemap = true } = {}) {
  const url = canonical || `${SITE}${routePath === "/" ? "" : routePath}`;
  const html = render({ ...meta, url, image: abs(meta.image) });
  if (routePath === "/") {
    fs.writeFileSync(path.join(dist, "index.html"), html);
  } else {
    const file = `page-${(n += 1)}.html`;
    fs.writeFileSync(path.join(out, file), html);
    keys.push(`${file} ${routePath.replace(/^\//, "")}`);
  }
  if (inSitemap) sitemap.push(url);
}

// Course pages, from the live course list (skipped if the API cannot be reached).
let courses = [];
if (API) {
  try {
    const res = await fetch(`${API}/api/courses`, { signal: AbortSignal.timeout(15000) });
    const data = await res.json();
    courses = (Array.isArray(data) ? data : data.courses || []).filter(
      (c) => c && c.id && c.title && (c.status === undefined || c.status === "published"),
    );
  } catch (err) {
    console.warn(`seo-build: could not load courses (${err.message}); course pages keep the default head.`);
  }
}
const coursePathOf = (c) => `/courses/${c.slug || c.id}`;
const courseItems = courses.map((c) => ({ text: c.title, href: coursePathOf(c) }));
const MAIN_LINKS = [
  { text: "Courses", href: "/courses" },
  { text: "Hybrid Programme (join Intake 1)", href: "/join" },
  { text: "Free class: The Eventpreneur, Lesson 1", href: "/free-class" },
  { text: "Which course is right for me?", href: "/course-finder" },
  { text: "Partner with us", href: "/partners" },
  { text: "Frequently asked questions", href: "/faq" },
  { text: "About School of Events Africa", href: "/about" },
  { text: "Contact", href: "/contact" },
];
for (const [routePath, r] of Object.entries(SEO.routes)) {
  const ld = routePath === "/" ? [ORG, FAQ] : routePath === "/join" ? [programmeLd, FAQ] : routePath === "/faq" ? [FAQ] : [];
  const sections = [];
  if (routePath === "/" || routePath === "/courses") sections.push({ heading: "Courses", items: courseItems });
  if (["/", "/join", "/faq"].includes(routePath)) {
    sections.push({ heading: "Questions", items: SEO.faq.map(([q, a]) => ({ text: `${q} ${a}` })) });
  }
  sections.push({ heading: "School of Events Africa", items: MAIN_LINKS });
  page(routePath, { title: r.title, description: r.description, image: r.image, imageSize: r.imageSize, ld, body: { heading: r.title.replace(/ \| .*$/, ""), description: r.description, sections } });
}

for (const c of courses) {
  // The readable link (/courses/the-eventpreneur-free-class) is the main address;
  // the old coded link gets the same page, pointing search engines to the readable one.
  const routePath = coursePathOf(c);
  const description = clip(plain(c.description)) || `${c.title}: a self-paced online course from ${SEO.brand}, with a certificate.`;
  const thumb = /^https?:\/\//.test(c.thumbnail || "") ? c.thumbnail : undefined;
  const price = Number(c.price || 0);
  const learn = Array.isArray(c.whatYouLearn) ? c.whatYouLearn.map((t) => ({ text: String(t) })).filter((i) => i.text) : [];
  const meta = {
    title: `${c.title} Course (Online) | SOEA`,
    description,
    image: thumb,
    ld: [courseLd(c, `${SITE}${routePath}`)],
    body: {
      heading: c.title,
      description: plain(c.description) || description,
      sections: [
        ...(learn.length ? [{ heading: "What you will learn", items: learn }] : []),
        { text: price > 0 ? `Price: ₦${price.toLocaleString("en-NG")}. Self-paced online course with a certificate.` : "Free online class with a certificate." },
        { heading: "School of Events Africa", items: MAIN_LINKS },
      ],
    },
  };
  page(routePath, meta);
  if (c.slug && c.slug !== c.id) page(`/courses/${c.id}`, meta, { canonical: `${SITE}${routePath}`, inSitemap: false });
}

fs.writeFileSync(path.join(out, "keys.txt"), `${keys.join("\n")}\n`);
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
    .map((u) => `  <url><loc>${esc(u)}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /dashboard\nDisallow: /learn/\nDisallow: /my-learning\nDisallow: /my-programme\n\nSitemap: ${SITE}/sitemap.xml\n`,
);
console.log(`seo-build: ${sitemap.length} pages (${courses.length} courses), sitemap.xml and robots.txt written.`);
