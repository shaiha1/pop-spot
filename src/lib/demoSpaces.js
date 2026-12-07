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

export const DEMO_NOTICE = 'מודעה לדוגמה בלבד. המקום אינו זמין להזמנה. התמונה להמחשה בלבד ואינה של המקום המתואר.';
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
// non-bookable and uses a licensed stock photograph, not a photograph of that venue.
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

function demoPhoto(slug) {
  return `/popspot-photo-${slug}.webp`;
}

// Replace the picture only for known, synthetic listings.
export function withDemoPhotography(space) {
  if (!getDemoSpace(space)) return space;
  return { ...space, images: [demoPhoto(space.slug)] };
}

const virtualBySlug = Object.fromEntries(virtualRows.map(([slug,category,city,title,description,max_guests,activities]) => [
  slug, { id: slug, slug, category, city, title, description, max_guests, activities, status: 'active', images: [demoPhoto(slug)] },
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
  const unique = new Map(realRows.map((row) => [row.slug || row.id, withDemoPhotography(row)]));
  for (const demo of listVirtualDemoSpaces(match)) {
    if (!unique.has(demo.slug)) unique.set(demo.slug,demo);
  }
  const rows = [...unique.values()]
    .sort((a,b) => Number(Boolean(getDemoSpace(a))) - Number(Boolean(getDemoSpace(b))));
  return limit ? rows.slice(0,limit) : rows;
}
