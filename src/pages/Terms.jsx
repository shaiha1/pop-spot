import React from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

// תנאי שימוש בעברית. טיוטה שהוכנה ב־28 בנובמבר 2026, לא ייעוץ משפטי.
// פרטי המפעיל מסומנים ב־[להשלים] ויש למלא אותם לפני הפרסום הסופי.
// "אין עמלה כרגע" מבוסס על קוד האתר (src/lib/pricing.js): אין עמלת פלטפורמה,
// והתשלום מתבצע ישירות מול בעל המקום. מדיניות הביטול מבוססת על מה שכבר
// כתוב באתר: כל מארח קובע מדיניות משלו (גמישה / בינונית / מחמירה).
export default function Terms() {
  useDocumentMeta({
    title: 'תנאי שימוש | PopSpot',
    description: 'תנאי השימוש של PopSpot — הרשמה, פרסום מקום, הזמנה ותשלום, וביטולים.',
  });

  return (
    <div dir="rtl" className="max-w-3xl mx-auto px-4 py-8">
      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--brand-primary)' }}>PopSpot</span>
      <h1 className="font-bold text-3xl mt-1 mb-2">תנאי שימוש</h1>
      <p className="text-sm mb-8" style={{ color: 'var(--brand-muted-foreground)' }}>
        תאריך עדכון אחרון: 28 בנובמבר 2026. מסמך זה הוא טיוטה ואינו ייעוץ משפטי — יש להשלים את הסעיפים המסומנים ב־[להשלים] ולבקש בדיקה של עורך דין אם יש ספק.
      </p>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">1. מה זה PopSpot</h2>
        <p>PopSpot היא פלטפורמה שמאפשרת לבעלי מקומות לפרסם מקום להשכרה לפי שעה או ליום, ולאנשים לחפש מקום ולפנות לבעל המקום. PopSpot היא מתווכת בלבד — היא אינה בעלת המקומות, אינה צד להסכם השכירות ואינה אחראית למצב המקום, לזמינותו או לתשלום ביניכם.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">2. הרשמה וחשבון</h2>
        <ul className="list-disc pr-5 space-y-1">
          <li>ההרשמה מיועדת לבני 18 ומעלה.</li>
          <li>עליכם למסור פרטים נכונים ועדכניים, ולשמור על סיסמתכם.</li>
          <li>אתם אחראים לכל פעילות בחשבונכם.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">3. פרסום מקום (מארחים)</h2>
        <ul className="list-disc pr-5 space-y-1">
          <li>עליכם לפרסם רק מקום שאתם רשאים להשכיר, עם תיאור, מחיר, תפוסה ותמונות נכונים ועדכניים.</li>
          <li>אין לפרסם תוכן מטעה, פוגעני או בלתי חוקי.</li>
          <li>אתם קובעים את המחיר, הזמינות ותנאי השימוש במקום.</li>
          <li>עמלת PopSpot: אין עמלה כרגע — PopSpot אינה גובה עמלה מהמארח או מהשוכר. אם זה ישתנה, התנאים יעודכנו כאן מראש.</li>
          <li>אנו רשאים להסיר מודעה שאינה עומדת בתנאים אלה.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">4. הזמנה ותשלום (שוכרים)</h2>
        <ul className="list-disc pr-5 space-y-1">
          <li>פנייה או הזמנה דרך האתר אינה התחייבות סופית — יש לסכם את הפרטים מול בעל המקום.</li>
          <li>התשלום מתבצע ישירות מול בעל המקום, באופן שיוסכם ביניכם, אלא אם יעודכן אחרת.</li>
          <li>PopSpot אינה אחראית לתשלומים, להחזרים או למחלוקות ביניכם, אך ניתן לפנות אלינו וננסה לסייע.</li>
          <li>מדיניות ביטולים: כל מארח קובע מדיניות ביטול משלו — גמישה, בינונית או מחמירה — והיא מוצגת בעמוד המקום. ביטול מתבצע לפי מה שסוכם בין הצדדים ובהתאם למדיניות של אותו מארח.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">5. שימוש הוגן</h2>
        <p>אין להשתמש באתר לפעילות בלתי חוקית, להעלאת תוכן פוגעני, להתחזות, או לפגיעה באתר ובמשתמשים אחרים.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">6. אחריות</h2>
        <ul className="list-disc pr-5 space-y-1">
          <li>האתר ניתן כפי שהוא (AS IS). איננו מתחייבים לזמינות רציפה או להיעדר תקלות.</li>
          <li>PopSpot לא תהיה אחראית לנזקים הנובעים מהשימוש במקום, מביטול, מאי־התאמה בין המודעה למציאות, או ממחלוקת בין מארח לשוכר, במידה המרבית המותרת בחוק.</li>
          <li>כל צד אחראי לעמידה בחוקים החלים עליו, לרבות רישוי, ביטוח ומיסוי.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">7. קניין רוחני</h2>
        <p>כל הזכויות באתר, בשם PopSpot ובלוגו שמורות למפעיל. אין להעתיק תכנים מהאתר ללא אישור.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">8. שינויים והפסקת שימוש</h2>
        <p>אנו רשאים לעדכן תנאים אלה מעת לעת; הגרסה המעודכנת תפורסם באתר. אנו רשאים לחסום חשבון שהפר את התנאים.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">9. הדין החל</h2>
        <p>על תנאים אלה יחול הדין הישראלי, וסמכות השיפוט הבלעדית תהיה לבתי המשפט בישראל.</p>
      </section>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">10. יצירת קשר</h2>
        <p>שאלות: info@popspot.co.il.</p>
        <p>מפעיל האתר: [להשלים: שם, ח.פ. / ת.ז., כתובת].</p>
      </section>
    </div>
  );
}
