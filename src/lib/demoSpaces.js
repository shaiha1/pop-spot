// Exact slugs from supabase/seed_demo_spaces.sql. Do not classify by host or by category.
const labels = {
  'studio-yoga-tlv': ['סטודיו ליוגה ופילאטיס להשכרה לפי שעה בתל אביב', 'הדגמה של סטודיו לשיעורי יוגה, פילאטיס מזרן וסדנאות תנועה בקבוצות קטנות. בהשכרה לפי שעה כדאי לבדוק מקום למזרנים, מראות, אוורור וזמן התארגנות.'],
  'villa-pool-herzliya': ['וילה עם בריכה להשכרה ליום בהרצליה', 'הדגמה של וילה ליום כיף, מפגש משפחתי או יום צילום ללא לינה. בהשכרה ליום חשוב לוודא מה כלול במחיר, כמה שעות מקבלים ואם הבריכה והחצר עומדות לשימוש פרטי.'],
  'loft-events-givatayim': ['לופט להשכרה לאירועים קטנים בגבעתיים', 'הדגמה של חלל לימי הולדת, מפגשים ואירועי חברה קטנים. לפני הזמנת לופט כדאי לבדוק קיבולת, שעות מוזיקה, שולחנות, מערכת שמע ונגישות.'],
  'photo-studio-netanya': ['סטודיו צילום להשכרה לפי שעה בנתניה', 'הדגמה של חלל לצילומי מוצר, פורטרט ווידאו. בהשכרה לפי שעה כדאי לבדוק אילו רקעים ואביזרי תאורה כלולים, ומהו זמן ההקמה.'],
  'pool-ramat-hasharon': ['בריכה פרטית להשכרה לפי שעה ברמת השרון', 'הדגמה של מתחם בריכה לשיעורי שחייה או מפגש פרטי. כדאי לברר אם המתחם סגור רק לקבוצה שלכם ומהם תנאי הבטיחות וההשגחה.'],
  'meeting-room-ramat-gan': ['חדר ישיבות להשכרה לפי שעה ברמת גן', 'הדגמה של חדר לפגישות, ראיונות וישיבות צוות. כדאי לבדוק גודל שולחן, מסך לשיתוף, אינטרנט ונגישות.'],
  'garden-caesarea': ['גינה להשכרה לאירוע קטן בקיסריה', 'הדגמה של חלל פתוח לקבלת פנים או מפגש משפחתי. כדאי לבדוק הצללה, שירותים, חניה וחלופה במקרה של גשם.'],
  'podcast-studio-jerusalem': ['אולפן פודקאסט להשכרה לפי שעה בירושלים', 'הדגמה של סטודיו להקלטת שיחה או ריאיון. כדאי לבדוק כמה מיקרופונים כלולים ואם המארח מספק הקלטת וידאו או טכנאי.'],
};

export const DEMO_NOTICE = 'מודעה לדוגמה בלבד. המקום אינו זמין להזמנה.';
export const LEGACY_DEMO_SLUGS = Object.keys(labels);

export function getDemoSpace(space) {
  const slug = typeof space === 'string' ? space : space?.slug;
  const virtual = getVirtualDemoSpace(slug);
  if (virtual) return { title: virtual.title, description: virtual.description };
  if (!Object.hasOwn(labels, slug)) return null;
  const [title, description] = labels[slug];
  return { title, description };
}

// Presentation fixtures, not Supabase rows. Each example is explicitly
// non-bookable and has an illustration rather than a photograph of a venue.
const virtualRows = [
  ['demo-rooftop-sunset-tlv','rooftop','תל אביב','גג פתוח למפגש בשקיעה בתל אביב','המחשה לרופטופ למפגש חברים או הרמת כוסית. סידור לדוגמה: שולחן מרכזי, פינות ישיבה ותאורת ערב. בגג אמיתי כדאי לבדוק מגבלות רעש ואפשרות הצללה.',24,['family_event','photography']],
  ['demo-rooftop-team-haifa','rooftop','חיפה','רופטופ ליום גיבוש בחיפה','המחשה של גג ליום צוות קצר, עם אזור ישיבה פתוח ופינה לכיבוד. לפני ששוכרים גג ליום, כדאי לברר גישה במעלית ותוכנית חלופית למזג אוויר.',32,['company_event','event']],
  ['demo-villa-day-emek','villa','זכרון יעקב','וילה עם חצר ליום כיף בזכרון יעקב','המחשה של וילה לשימוש יומי ללא לינה. הדוגמה כוללת חצר, שולחן ארוך ומרחב פנימי להפסקות. כדאי לבדוק מה כלול בשעות ההשכרה.',16,['daytime_use','family_event']],
  ['demo-villa-workshop-caesarea','villa','קיסריה','וילה ליום סדנה בקיסריה','המחשה של וילה לשימוש יום לקבוצה קטנה, עם מרחב עבודה משותף ופינת קפה. בחלל אמיתי כדאי לוודא התאמה לסדנה, Wi‑Fi ושעות כניסה ויציאה.',14,['daytime_use','photography']],
  ['demo-studio-movement-rg','training_studio','רמת גן','סטודיו לתנועה להשכרה לפי שעה ברמת גן','המחשה של חלל מואר לשיעורי תנועה ומחול, עם רצפה פנויה, מראות ומערכת שמע. כדאי לוודא את סוג הרצפה ואת זמן ההתארגנות שנכלל בהשכרה.',18,['dance','workshop']],
  ['demo-studio-pilates-rishon','training_studio','ראשון לציון','סטודיו לפילאטיס מזרן להשכרה לפי שעה בראשון לציון','המחשה של סטודיו קומפקטי לקבוצת פילאטיס או יוגה. לפני ההזמנה כדאי לבדוק מה כלול: מזרנים, אביזרים ומקום אחסון.',12,['pilates','yoga']],
  ['demo-loft-birthday-herzliya','event_space','הרצליה','לופט לימי הולדת קטנים בהרצליה','המחשה של לופט עם פינת כיבוד, שולחן מרכזי וסידור ישיבה גמיש. כשבוחרים חלל אמיתי, בדקו שעות מוזיקה, נגישות וזמן פינוי.',28,['birthday','family_event']],
  ['demo-hall-company-petah','event_space','פתח תקווה','אולם בוטיק לאירוע חברה קטן בפתח תקווה','המחשה של חלל לאירוע צוות, הרצאה או השקה צנועה. אפשר לדמיין סידור תיאטרון למצגת או שולחנות לקבוצות עבודה.',40,['company_event','lecture']],
  ['demo-pool-swim-haifa','pool','חיפה','בריכה פרטית לשיעורי שחייה לפי שעה בחיפה','המחשה של בריכה לאימון אישי או לקבוצה קטנה. בבריכה אמיתית כדאי לשאול על עומק, חימום, מלתחות ותנאי השגחה.',8,['swimming_lessons','pool']],
  ['demo-pool-family-holon','pool','חולון','מתחם בריכה לבילוי משפחתי בחולון','המחשה של מתחם בריכה לכמה שעות עם פינת ישיבה מוצלת. לפני שמזמינים כדאי לוודא כמה אנשים ניתן לארח והאם השימוש במתחם פרטי.',14,['pool','birthday']],
  ['demo-photo-product-tlv','photography','תל אביב','סטודיו לצילום מוצרים לפי שעה בתל אביב','המחשה לחלל לצילומי מוצר ותוכן. כדאי לבדוק גובה תקרה, סוגי רקעים, האביזרים הכלולים וגישה נוחה לפריקה.',6,['photography','video']],
  ['demo-meeting-boardroom-herzliya','meeting','הרצליה','חדר ישיבות לסדנת צוות בהרצליה','המחשה לחדר ישיבות לפי שעה, עם לוח, מסך וסידור שולחן קבוצתי. מומלץ לברר מראש איזה ציוד נכלל ומה חיבורי המסך הזמינים.',10,['meeting','workshop']],
  ['demo-podcast-duo-rg','podcast','רמת גן','אולפן פודקאסט לשני מגישים ברמת גן','המחשה של אולפן לראיון מוקלט. מומלץ לברר אם המחיר כולל מיקרופונים, הקלטת וידאו, טכנאי וקובצי מקור.',4,['podcast','video']],
  ['demo-sports-court-holon','sports','חולון','מגרש לאימון קבוצתי לפי שעה בחולון','המחשה של מגרש רב־תכליתי לאימון קצר. בהשכרה אמיתית כדאי לבדוק את סוג המשטח, התאורה והאפשרות להחליף בגדים במקום.',16,['sports']],
  ['demo-garden-workshop-ness','garden','נס ציונה','גינה לסדנאות בוקר בנס ציונה','המחשה של גינה לסדנת יצירה, יוגה או מפגש משפחתי קטן. כדאי לבדוק כיסוי צל, שירותים קרובים וגיבוי ליום גשום.',18,['workshop','yoga']],
  ['demo-kitchen-cooking-tlv','kitchen','תל אביב','מטבח מאובזר לסדנת בישול בתל אביב','המחשה של מטבח קבוצתי להשכרה לפי שעה או לכמה שעות. בודקים מראש כמה עמדות עבודה זמינות, איזה ציוד כלול ומי אחראי לניקיון.',12,['cooking_class','food_photography']],
];

const art = {
  rooftop: ['#23345c','#70648d','#ffc582','M0 337h760M90 330V210h80v120m35 0V170h57v160m44 0V247h85v83m70 0V138h75v192m44 0V213h90v117M70 356H690'],
  villa: ['#244e46','#729484','#fee1ae','M104 331h543M150 329V190l133-88 160 88v138m-297-137h306M235 329V232h95v97m-352 0h555m-102-1v-67h97v67'],
  training_studio: ['#4d375b','#a07095','#ffdfac','M65 324h632M144 114h450v184H144zM369 114v184M109 346l118 29h285l134-29M176 367l22-33m137 42 12-42m125 42-12-42m116 34-21-32'],
  event_space: ['#4a3256','#8765a0','#ffcf8c','M71 126q304 141 620 0M81 330h590M152 328v-84h162v84m-176-84h192m72 84v-84h162v84m-176-84h192M201 172v13m75 11v13m99 0v13m100-20v13m87-41v13'],
  pool: ['#174957','#3598a2','#d7fff4','M68 240l112-80h396l113 78-112 119H183zM104 246h550m-460 92 61-146m57 151 25-151m107 150-27-150m109 147-59-147'],
  photography: ['#3b435b','#75789d','#f8d4ba','M120 338h520M207 338v-80h344v80M235 257v-83h288v83m-220 0v-57h150v57M129 308v-111l63-45m434 156V197l-63-45'],
  meeting: ['#384f56','#6f8990','#fae0a9','M72 345h620M218 283h326l-51 57H269zM250 281v-65m259 65v-65m-213 35v-77h172v77m-120-38h65M151 178v117m458-117v117'],
  podcast: ['#313655','#5d6192','#f4dca8','M87 338h589M219 338v-76h321v76m-209-6v-67m106 66v-66M189 218l91 37 30-65m263 28-91 37-30-65m-282-32v58m414-58v58M340 140h80'],
  sports: ['#453758','#7773a2','#e9ffbb','M96 312l104-147h367l99 147H96zm286 0V165m-158 57h315m-42 0a115 44 0 1 1-230 0 115 44 0 1 1 230 0z'],
  garden: ['#314e3e','#829761','#f8daa6','M54 311q147-67 327 15t324-28M102 297v-75m117 69v-85m326 84v-91m109 101v-75M80 245l23-74 23 74m72-7 21-78 22 78m272-7 32-85 32 85m48 14 30-72 23 72'],
  kitchen: ['#513b37','#9b6e59','#ffdfa6','M106 334h547m-441-6v-70h345v70m-376-71h408M144 205h484v-56H144zM216 152v52m82-52v52m83-52v52m83-52v52m83-52v52M319 257v-29q0-28 31-28m48 134v-74'],
};

function illustration(category, index) {
  const [dark, light, cream, drawing] = art[category];
  const accentX = 100 + (index % 7) * 88;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="440" viewBox="0 0 760 440"><defs><linearGradient id="g" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${dark}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs><rect width="760" height="440" fill="url(#g)"/><circle cx="${accentX}" cy="121" r="70" fill="${cream}" opacity=".32"/><path d="M-20 357Q194 280 396 367T790 350V440H-20Z" fill="${dark}" opacity=".55"/><path d="${drawing}" fill="none" stroke="${cream}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><rect x="20" y="381" width="178" height="37" rx="10" fill="${dark}"/><text x="110" y="406" text-anchor="middle" font-family="system-ui,sans-serif" font-size="17" font-weight="700" fill="white">POPSPOT · DEMO</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const virtualBySlug = Object.fromEntries(virtualRows.map(([slug,category,city,title,description,max_guests,activities], i) => [
  slug, { id: slug, slug, category, city, title, description, max_guests, activities, status: 'active', images: [illustration(category,i)] },
]));

export const DEMO_SLUGS = [...LEGACY_DEMO_SLUGS, ...Object.keys(virtualBySlug)];

export function getVirtualDemoSpace(slug) {
  return Object.hasOwn(virtualBySlug, slug) ? virtualBySlug[slug] : null;
}

export function listVirtualDemoSpaces(match = {}) {
  return Object.values(virtualBySlug).filter((space) =>
    Object.entries(match).every(([key,value]) => space[key] === value));
}

export function withVirtualDemos(realRows, match, limit) {
  const unique = new Map(realRows.map((row) => [row.slug || row.id, row]));
  for (const demo of listVirtualDemoSpaces(match)) {
    if (!unique.has(demo.slug)) unique.set(demo.slug,demo);
  }
  const rows = [...unique.values()]
    .sort((a,b) => Number(Boolean(getDemoSpace(a))) - Number(Boolean(getDemoSpace(b))));
  return limit ? rows.slice(0,limit) : rows;
}
