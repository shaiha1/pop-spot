import React from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

// מדיניות פרטיות בעברית. טיוטה שהוכנה ב־28 בנובמבר 2026, לא ייעוץ משפטי.
// פרטי המפעיל מולאו ב־30 בנובמבר 2026 לפי הפרטים שמסר ירין.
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
        תאריך עדכון אחרון: 30 בנובמבר 2026. מסמך זה הוא טיוטה ואינו ייעוץ משפטי — מומלץ לבקש בדיקה של עורך דין אם יש ספק.
      </p>

      <section className="mb-6">
        <h2 className="font-bold text-xl mb-2">1. מי אנחנו</h2>
        <p>PopSpot היא פלטפורמה להשכרת מקומות לפי שעה או ליום בישראל.</p>
        <p>פרטי המפעיל: שי חיים, ת.ז. 043400381, כתובת: בר כוכבא 39, הרצליה, דוא"ל: info@popspot.co.il, טלפון: 052-6001940.</p>
      </section>
    </div>
  );
}
