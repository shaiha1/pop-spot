// Vercel Edge Middleware.
//
// This is a plain Vite SPA (no server-side rendering), so any route serves
// an empty <div id="root"> until client JS executes. This middleware closes
// that gap in three ways:
//
// 1. Crawler snapshots (dynamic rendering): known bots requesting /, /search,
//    /faq, /privacy, /terms, or /space/:slug get a self-contained static HTML snapshot (real
//    title/description/price/images + JSON-LD where relevant) instead of the
//    empty shell. Real users always get the unchanged SPA. Per an SEO audit
//    of this pattern: this is a legitimate stopgap (content parity, not
//    cloaking) but not a permanent substitute for real SSR -- see the
//    internal <Link> additions on the Home page for a UA-agnostic
//    complement to this.
// 2. Server-side noindex: private/authenticated routes get a real
//    X-Robots-Tag response header, not just a client-side JS-injected meta
//    tag that a non-JS crawler would never see.
// 3. Real 404 status for unrecognized paths, instead of a 200 soft-404.
//
// Also serves /sitemap.xml dynamically from live Supabase data, including
// city x category combinations that actually have listings.

import { CATEGORIES, CITIES } from './src/lib/constants.js';
import { DEMO_NOTICE, getDemoSpace, getVirtualDemoSpace, withDemoPhotography, withVirtualDemos } from './src/lib/demoSpaces.js';
import { getSearchLandingCopy, FAQ_ITEMS, HOME_HOURLY_RENTAL } from './src/lib/seoContent.js';

export const config = {
  matcher: ['/((?!assets/).*)'],
};

const SUPABASE_URL = 'https://ropbspqfzxvegvketpon.supabase.co';
const SUPABASE_KEY = 'sb_publishable_QdKgTgbZ_SYGm7xmWZmTHA_eUzgfPW_';

const BOT_UA = /googlebot|bingbot|yandex|duckduckbot|baiduspider|facebookexternalhit|twitterbot|linkedinbot|slackbot|whatsapp|telegrambot|slurp|ia_archiver|applebot|discordbot|pinterest|semrushbot|ahrefsbot|gptbot|oai-searchbot|chatgpt-user|claudebot|claude-web|anthropic-ai|perplexitybot|perplexity-user|ccbot|bytespider/i;

const PRIVATE_PATH_PREFIXES = [
  '/login', '/register', '/forgot-password', '/reset-password',
  '/favorites', '/bookings', '/profile', '/host', '/admin',
];

const KNOWN_STATIC_ROUTES = new Set(['/', '/search', '/faq', '/privacy', '/terms', '/requests']);
const KNOWN_DYNAMIC_ROUTE = /^\/space\/[^/]+\/?$/;

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

async function supabaseSelect(path) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: SUPABASE_KEY },
  });
  if (!res.ok) return null;
  return res.json();
}

function htmlShell({ title, description, canonical, ogImage, jsonLd, bodyHtml, noindex }) {
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}" />
${noindex ? '<meta name="robots" content="noindex, follow" />' : ''}
${canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : ''}
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
${ogImage ? `<meta property="og:image" content="${escapeHtml(ogImage)}" />` : ''}
${canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}" />` : ''}
${(Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []).map((block) => `<script type="application/ld+json">${JSON.stringify(block)}</script>`).join('\n')}
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

async function renderSpaceSnapshot(slugOrId, origin) {
  let space = getVirtualDemoSpace(slugOrId);
  if (!space) {
    let rows = await supabaseSelect(`spaces?select=*&slug=eq.${encodeURIComponent(slugOrId)}&status=eq.active`);
    if (!rows || rows.length === 0) {
      rows = await supabaseSelect(`spaces?select=*&id=eq.${encodeURIComponent(slugOrId)}&status=eq.active`);
    }
    space = rows?.[0];
  }
  if (!space) return null;

  const url = `${origin}/space/${encodeURIComponent(space.slug || space.id)}`;
  const demo = getDemoSpace(space);
  if (demo) {
    const image = withDemoPhotography(space).images?.[0];
    return htmlShell({
      title: `${demo.title} – מודעה לדוגמה | PopSpot`,
      description: DEMO_NOTICE,
      canonical: url,
      noindex: true,
      bodyHtml: `<p>${escapeHtml(DEMO_NOTICE)}</p><h1>${escapeHtml(demo.title)}</h1>
${image ? `<img src="${escapeHtml(image)}" alt="תצלום להמחשה בלבד" />` : ''}
<p>${escapeHtml(demo.description)}</p>
<a href="${origin}/search?category=${encodeURIComponent(space.category)}">לחיפוש מקומות בקטגוריה</a>`,
    });
  }
  const title = `${space.title} להשכרה לפי שעה ב${space.city} | PopSpot`;
  const amenities = (space.amenities || []).join(', ');
  const longDescription = [
    space.description,
    space.rules ? `חוקי הבית: ${space.rules}` : '',
    amenities ? `מתקנים: ${amenities}` : '',
  ].filter(Boolean).join(' ');
  const description = (longDescription || `${space.title} ב${space.city} — השכרה לפי שעה דרך PopSpot.`).slice(0, 500);
  const image = (space.images && space.images[0]) || '';
  const price = space.starting_price || 0;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: space.title,
    description,
    image: space.images || [],
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: 'ILS',
      availability: 'https://schema.org/InStock',
      url,
    },
    ...(space.review_count > 0 ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: space.avg_rating,
        reviewCount: space.review_count,
      },
    } : {}),
  };

  const bodyHtml = `<h1>${escapeHtml(space.title)}</h1>
<p>${escapeHtml(space.city)}${space.address ? `, ${escapeHtml(space.address)}` : ''}</p>
<p>${escapeHtml(description)}</p>
${price ? `<p>החל מ-₪${escapeHtml(price)} לשעה</p>` : ''}
${(space.images || []).map((src) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(space.title)}" />`).join('\n')}
${space.review_count > 0 ? `<p>דירוג: ${escapeHtml(space.avg_rating)}/5 (${escapeHtml(space.review_count)} ביקורות)</p>` : ''}`;

  return htmlShell({ title, description, canonical: url, ogImage: image, jsonLd, bodyHtml });
}

function renderListingLinks(spaces, origin) {
  return spaces.map((space) => {
    const demo = getDemoSpace(space);
    const title = demo?.title || space.title;
    const suffix = demo ? ` — ${DEMO_NOTICE}` : space.starting_price
      ? `, החל מ-₪${escapeHtml(space.starting_price)} לשעה` : '';
    return `<li><a href="${origin}/space/${encodeURIComponent(space.slug || space.id)}">${escapeHtml(title)}</a> — ${escapeHtml(space.city)}${suffix}</li>`;
  }).join('\n');
}

async function renderHomeSnapshot(origin) {
  const spaces = await supabaseSelect('spaces?select=title,slug,id,city,category,starting_price&status=eq.active&order=created_date.desc&limit=20') || [];
  const title = 'POPSPOT | השכרת מקומות לפי שעה';
  const description = 'השכרת מקומות לפי שעה בישראל — מצאו והזמינו סטודיו, בריכה פרטית, אולם אירועים, וילה או גג לפי שעה או ליום. מחיר שקוף לשעה, בלי התחייבות חודשית.';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'PopSpot',
      url: origin + '/',
      inLanguage: 'he',
      description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'PopSpot',
      url: origin + '/',
      logo: `${origin}/vite.svg`,
    },
  ];

  const byCombo = new Map();
  for (const s of spaces) {
    if (s.category && s.city) byCombo.set(`${s.category}|${s.city}`, true);
  }
  const comboLinks = [...byCombo.keys()].slice(0, 15).map((key) => {
    const [category, city] = key.split('|');
    const label = CATEGORIES[category]?.label || category;
    const href = `${origin}/search?category=${encodeURIComponent(category)}&city=${encodeURIComponent(city)}`;
    return `<li><a href="${escapeHtml(href)}">${escapeHtml(label)} ב${escapeHtml(city)}</a></li>`;
  }).join('\n');

  const listingLinks = renderListingLinks(spaces, origin);

  // Same "hourly rental" section as the real homepage (HOME_HOURLY_RENTAL is
  // the single source of truth) so bots see the same content users see.
  const hourlyCategoryLinks = HOME_HOURLY_RENTAL.categoryKeys.map((key) => {
    const label = CATEGORIES[key]?.label || key;
    const href = `${origin}/search?category=${encodeURIComponent(key)}`;
    return `<li><a href="${escapeHtml(href)}">${escapeHtml(label)} להשכרה לפי שעה</a></li>`;
  }).join('\n');

  const bodyHtml = `<h1>מה תרצו לשכור היום?</h1>
<p>מצאו את המקום המדויק — לפי שעה, יום או כמה שתצטרכו</p>
<h2>${escapeHtml(HOME_HOURLY_RENTAL.heading)}</h2>
${HOME_HOURLY_RENTAL.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n')}
<ul>${hourlyCategoryLinks}</ul>
<h2>מקומות פופולריים</h2>
<ul>${listingLinks}</ul>
<h2>חיפוש לפי עיר וקטגוריה</h2>
<ul>${comboLinks}</ul>`;

  return htmlShell({ title, description, canonical: origin + '/', jsonLd, bodyHtml });
}

async function renderSearchSnapshot(url) {
  const category = url.searchParams.get('category') || '';
  const city = url.searchParams.get('city') || '';
  const copy = getSearchLandingCopy({ category, city });

  const filters = ['status=eq.active'];
  if (category) filters.push(`category=eq.${encodeURIComponent(category)}`);
  if (city) filters.push(`city=eq.${encodeURIComponent(city)}`);
  const storedRows = await supabaseSelect(`spaces?select=title,slug,id,city,starting_price&${filters.join('&')}&limit=30`) || [];
  const spaces = withVirtualDemos(storedRows, { ...(category && { category }), ...(city && { city }) }, 50);

  const listingLinks = renderListingLinks(spaces, url.origin);

  // ItemList of the real spaces found — only real data from the live query,
  // never invented listings.
  const realSpaces = spaces.filter((space) => !getDemoSpace(space));
  const jsonLd = realSpaces.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: copy.title,
    itemListElement: realSpaces.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${url.origin}/space/${s.slug || s.id}`,
      name: s.title,
    })),
  } : null;

  const bodyHtml = `<h1>${escapeHtml(copy.title.replace(' | PopSpot', ''))}</h1>
<p>${escapeHtml(copy.intro)}</p>
${copy.details ? `<p>${escapeHtml(copy.details)}</p>` : ''}
${spaces.length > 0
    ? `<p>${spaces.length} תוצאות</p><ul>${listingLinks}</ul>`
    : `<p>עדיין אין מקומות בדיוק בקטגוריה ובעיר האלה. אפשר לנסות לשנות את הסינון, או <a href="${url.origin}/requests">לפרסם בקשה בלוח הבקשות</a> — בעלי מקומות יפנו אליכם ישירות.</p>`}`;

  // Canonical points at the exact filtered URL (not the bare /search) so
  // each city/category combination is treated as its own page, not a
  // duplicate of the unfiltered results.
  return htmlShell({ title: copy.title, description: copy.intro, canonical: url.href, jsonLd, bodyHtml });
}

function renderFaqSnapshot(origin) {
  const bodyHtml = `<h1>שאלות נפוצות</h1>
${FAQ_ITEMS.map((item) => `<h2>${escapeHtml(item.q)}</h2><p>${escapeHtml(item.a)}</p>`).join('\n')}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  return htmlShell({
    title: 'שאלות נפוצות | PopSpot',
    description: 'איך עובדת הזמנה ב-PopSpot, איך מתבצע התשלום, איך מפרסמים מקום להשכרה ועוד שאלות נפוצות.',
    canonical: origin + '/faq',
    jsonLd,
    bodyHtml,
  });
}

// Section headings of the real /privacy and /terms pages (src/pages/Privacy.jsx
// and Terms.jsx). The snapshots list the genuine sections so bots get real,
// unique content instead of the empty SPA shell.
const PRIVACY_SECTIONS = [
  'מי אנחנו',
  'איזה מידע אנחנו אוספים',
  'למה אנחנו משתמשים במידע',
  'עם מי אנחנו משתפים מידע',
  'עוגיות (Cookies)',
  'כמה זמן נשמר המידע',
  'הזכויות שלכם',
  'אבטחה',
  'קטינים',
  'שינויים במדיניות',
  'יצירת קשר',
];

const TERMS_SECTIONS = [
  'מה זה PopSpot',
  'הרשמה וחשבון',
  'פרסום מקום (מארחים)',
  'הזמנה ותשלום (שוכרים)',
  'שימוש הוגן',
  'אחריות',
  'קניין רוחני',
  'שינויים והפסקת שימוש',
  'הדין החל',
  'יצירת קשר',
];

function renderLegalSnapshot({ origin, path, title, description, sections }) {
  const bodyHtml = `<h1>${escapeHtml(title.replace(' | PopSpot', ''))}</h1>
<p>${escapeHtml(description)}</p>
<ul>${sections.map((s, i) => `<li>${i + 1}. ${escapeHtml(s)}</li>`).join('\n')}</ul>`;
  return htmlShell({ title, description, canonical: origin + path, bodyHtml });
}

async function renderSitemap(origin) {
  const spaces = (await supabaseSelect('spaces?select=slug,id,city,category,created_date&status=eq.active') || [])
    .filter((space) => !getDemoSpace(space));
  const staticUrls = ['', '/search', '/faq', '/privacy', '/terms'];

  const byCombo = new Map();
  for (const s of spaces) {
    if (s.category && s.city) byCombo.set(`${s.category}|${s.city}`, true);
  }
  const comboUrls = [...byCombo.keys()].map((key) => {
    const [category, city] = key.split('|');
    return `/search?category=${encodeURIComponent(category)}&city=${encodeURIComponent(city)}`;
  });

  // Bare category landing pages — each has unique landing copy
  // (getSearchLandingCopy) and a bot snapshot (renderSearchSnapshot), so
  // they are real indexable pages. Derived from CATEGORIES, excluding
  // parking: it is a hidden, non-rentable-space entry, not a category page.
  // This is also how Google discovers the rooftop landing page, which has
  // no listings yet and therefore no city x category combo URLs.
  const categoryUrls = Object.keys(CATEGORIES)
    .filter((key) => !CATEGORIES[key].hidden)
    .map((key) => `/search?category=${encodeURIComponent(key)}`);

  const urls = [
    ...staticUrls.map((p) => `<url><loc>${escapeHtml(origin + p)}</loc></url>`),
    ...categoryUrls.map((p) => `<url><loc>${escapeHtml(origin + p)}</loc></url>`),
    ...comboUrls.map((p) => `<url><loc>${escapeHtml(origin + p)}</loc></url>`),
    ...spaces.map((s) =>
      `<url><loc>${escapeHtml(origin + '/space/' + (s.slug || s.id))}</loc><lastmod>${new Date(s.created_date).toISOString()}</lastmod></url>`
    ),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;
}

function withHeaders(response, extra, status) {
  const headers = new Headers(response.headers);
  // fetch() already transparently decompresses the body, but the
  // content-encoding/content-length headers on the Response object still
  // describe the original compressed payload. Copying them verbatim onto a
  // new Response wrapping the (already decompressed) body causes browsers
  // -- which always request gzip/br, unlike a plain curl call -- to try to
  // decompress already-decompressed content and render a blank page.
  headers.delete('content-encoding');
  headers.delete('content-length');
  for (const [k, v] of Object.entries(extra)) headers.set(k, v);
  return new Response(response.body, { status: status ?? response.status, headers });
}

// fetch(request) inside middleware does NOT bypass this same middleware --
// it re-enters the same routing/middleware pipeline. Without a marker,
// fetching the underlying page to modify its headers/status causes the
// middleware to run again on the identical request, forever. This header
// is stripped of meaning to real clients (nothing else sets or reads it)
// and only exists so the second, self-triggered pass can recognize itself
// and fall through immediately instead of repeating the same logic.
const PASSTHROUGH_HEADER = 'x-mw-passthrough';

async function fetchOrigin(request) {
  const headers = new Headers(request.headers);
  headers.set(PASSTHROUGH_HEADER, '1');
  return fetch(new Request(request.url, { headers, method: request.method }));
}

export default async function middleware(request) {
  if (request.headers.get(PASSTHROUGH_HEADER)) return;

  const url = new URL(request.url);
  const path = url.pathname;

  // Static public files (robots.txt, vite.svg, favicon, etc.) pass through
  // completely untouched -- sitemap.xml is the one file-like path that
  // gets dynamic handling, below.
  if (path !== '/sitemap.xml' && /\.[a-zA-Z0-9]+$/.test(path)) return;

  const ua = request.headers.get('user-agent') || '';
  const isBot = BOT_UA.test(ua);

  if (path === '/sitemap.xml') {
    const xml = await renderSitemap(url.origin);
    return new Response(xml, {
      headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' },
    });
  }

  const spaceMatch = path.match(/^\/space\/([^/]+)\/?$/);
  let spaceSlug = null;
  try { if (spaceMatch) spaceSlug = decodeURIComponent(spaceMatch[1]); } catch { /* malformed URL */ }
  const demoRoute = getDemoSpace(spaceSlug);
  if (!isBot && demoRoute) {
    const res = await fetchOrigin(request);
    return withHeaders(res, { 'X-Robots-Tag': 'noindex, follow' });
  }
  if (isBot) {
    let html = null;
    if (spaceSlug) html = await renderSpaceSnapshot(spaceSlug, url.origin);
    else if (path === '/') html = await renderHomeSnapshot(url.origin);
    else if (path === '/search') html = await renderSearchSnapshot(url);
    else if (path === '/faq') html = renderFaqSnapshot(url.origin);
    else if (path === '/privacy') html = renderLegalSnapshot({ origin: url.origin, path, title: 'מדיניות פרטיות | PopSpot', description: 'מדיניות הפרטיות של PopSpot — איזה מידע נאסף, למה הוא משמש, ומה הזכויות שלכם.', sections: PRIVACY_SECTIONS });
    else if (path === '/terms') html = renderLegalSnapshot({ origin: url.origin, path, title: 'תנאי שימוש | PopSpot', description: 'תנאי השימוש של PopSpot — הרשמה וחשבון, פרסום מקום, הזמנה ותשלום, שימוש הוגן ואחריות.', sections: TERMS_SECTIONS });

    if (html) {
      return new Response(html, {
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'public, max-age=600',
          'vary': 'User-Agent',
          ...(spaceMatch && html.includes('<meta name="robots" content="noindex, follow" />')
            ? { 'X-Robots-Tag': 'noindex, follow' } : {}),
        },
      });
    }
  }

  // Private/authenticated routes: real server-side noindex, not just a
  // client-side meta tag a non-JS crawler would never see.
  const isPrivate = PRIVATE_PATH_PREFIXES.some((p) => path === p || path.startsWith(p + '/'));
  if (isPrivate) {
    const res = await fetchOrigin(request);
    return withHeaders(res, { 'X-Robots-Tag': 'noindex, nofollow' });
  }

  // Unrecognized path: real 404 status (crawlers should not index it), but
  // keep serving the SPA body so real users still see the in-app
  // PageNotFound page rather than a bare blank 404.
  const isKnownStatic = KNOWN_STATIC_ROUTES.has(path);
  const isKnownDynamic = KNOWN_DYNAMIC_ROUTE.test(path);
  if (!isKnownStatic && !isKnownDynamic) {
    const res = await fetchOrigin(request);
    return withHeaders(res, { 'X-Robots-Tag': 'noindex, nofollow' }, 404);
  }

  // Everything else (known public routes for non-bot requests): unchanged.
}
