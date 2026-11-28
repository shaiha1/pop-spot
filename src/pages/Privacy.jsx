import React from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

// מדיניות פרטיות בעברית. טיוטה שהוכנה ב־28 בנובמבר 2026, לא ייעוץ משפטי.
// פרטי המפעיל מסומנים ב־[להשלים] ויש למלא אותם לפני הפרסום הסופי.
// כתובת הדוא"ל ליצירת קשר היא זו שכבר מופיעה בפוטר האתר (info@popspot.co.il).
export default function Privacy() {
  useDocumentMeta({
    title: 'מדיניות פרטיות | PopSpot',
    description: 'מדיניות הפרטיות של PopSpot — איזה מידע נאסף, למה הוא משמש, ומה הזכויות שלכם.',
  });

  return (
    <div dir="rtl" className="max-w-3xl mx-auto px-4 py-8">
      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--brand-primary)' }}>PopSpot</span>
      <h1 className="font-bold text-3xl mt-1 mb-2">מדיניות פרטיות</h1>
      <p className="text-sm mb-8" style={{ color: 'var(--brand-muted-foreground)' }}>
        תאריך עדכון אחרון: 28 בנובמבר 2026. מסמך זה הוא טיוטה ואינו ייעוץ משפטי — יש להשלים את הסעיפים המסומנים ב־[להשלים] ולבקש בדיקה של עורך דין אם יש ספק.
      </p>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">1. מי אנחנו</h2>
        <p>PopSpot היא פלטפורמה להשכרת מקומות לפי שעה או ליום בישראל.</p>
        <p>פרטי המפעיל: [להשלים: שם החברה / עוסק, ח.פ. / ת.ז., כתובת, דוא"ל ליצירת קשר, טלפון].</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">2. איזה מידע אנחנו אוספים</h2>
        <ul className="list-disc pr-5 space-y-1">
          <li><strong>פרטי חשבון:</strong> שם, כתובת דוא"ל, סיסמה מוצפנת, וטלפון — אם נמסר בעת הרשמה.</li>
          <li><strong>פרטי מקום (מארחים):</strong> תיאור המקום, מיקום, מחיר, תמונות וזמינות.</li>
          <li><strong>פניות ובקשות:</strong> תוכן של בקשות חיפוש, הודעות ותקשורת דרך האתר.</li>
          <li><strong>מידע טכני:</strong> כתובת IP, סוג דפדפן ומכשיר, ודפים שנצפו — לצורך תפעול ואבטחה.</li>
        </ul>
        <p className="mt-2">אנחנו לא אוספים פרטי תשלום באתר: התשלום מתבצע ישירות בין השוכר לבעל המקום, מחוץ לפלטפורמה, אלא אם יעודכן אחרת במפורש.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">3. למה אנחנו משתמשים במידע</h2>
        <ul className="list-disc pr-5 space-y-1">
          <li>כדי להפעיל את האתר ולאפשר חיפוש, פרסום מקום ובקשות.</li>
          <li>כדי ליצור קשר בקשר לחשבון, לבקשה או למקום שפורסם.</li>
          <li>כדי לשפר את האתר, למנוע שימוש לרעה ולשמור על אבטחה.</li>
          <li>כדי לעמוד בדרישות החוק.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">4. עם מי אנחנו משתפים מידע</h2>
        <ul className="list-disc pr-5 space-y-1">
          <li>פרטי מקום שמארח בחר לפרסם מוצגים לציבור באתר.</li>
          <li>פרטי קשר נמסרים לצד השני רק ככל שנדרש כדי לקדם הזמנה או פנייה.</li>
          <li>לא נמכור את המידע האישי שלכם לצד שלישי.</li>
          <li>מידע עשוי להימסר לרשויות רק אם החוק מחייב זאת.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">5. עוגיות (Cookies)</h2>
        <p>האתר משתמש בעוגיות חיוניות לשמירת התחברות והעדפות, ובכלי מדידה אנונימיים לניתוח תנועה באתר (Vercel Analytics ו־Google Tag Manager). אין כרגע מעקב פרסומי ממוקד — אם יתווסף, הסעיף יעודכן.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">6. כמה זמן נשמר המידע</h2>
        <p>מידע חשבון נשמר כל עוד החשבון פעיל. ניתן לבקש מחיקת חשבון בדוא"ל: info@popspot.co.il. לאחר המחיקה, מידע יימחק או יהפוך לאנונימי, למעט מידע שחובה לשמור לפי חוק.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">7. הזכויות שלכם</h2>
        <p>לפי חוק הגנת הפרטיות, התשמ"א–1981, אתם רשאים לבקש לעיין במידע עליכם, לתקן אותו או לבקש את מחיקתו, בדוא"ל: info@popspot.co.il.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">8. אבטחה</h2>
        <p>אנחנו נוקטים אמצעים סבירים להגנה על המידע, אך אין מערכת חסינה לחלוטין. אם תגלו בעיית אבטחה, כתבו לנו: info@popspot.co.il.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">9. קטינים</h2>
        <p>האתר מיועד לבני 18 ומעלה. קטינים מתבקשים שלא להירשם.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">10. שינויים במדיניות</h2>
        <p>נעדכן את המדיניות כאן מעת לעת, ונציין את תאריך העדכון האחרון.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">11. יצירת קשר</h2>
        <p>שאלות על פרטיות: info@popspot.co.il.</p>
      </section>
    </div>
  );
}
