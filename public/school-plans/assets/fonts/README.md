# ملفات الخط الرسمي

الخط: **Helvetica Neue W23 for SKY** — Linotype GmbH.

| الملف | الوزن | الاستخدام |
|---|---|---|
| `HelveticaNeueW23forSKY-Regular.woff2` | 400 | العناوين الفرعية والنصوص |
| `HelveticaNeueW23forSKY-Bold.woff2` | 700 | العناوين الرئيسية والعريضة |

الملفان **مُركَّبان وفعّالان**. للتأكد:

```bash
npx tsx scripts/testFont.ts
```

## تنبيه ترخيصي

`fsType = 4` (Preview & Print). رخص سطح المكتب لا تشمل عادةً تقديم الخط عبر
`@font-face` على موقع عام. راجعي `docs/BRAND.md` قبل النشر العام.

**لا تُرفع هذه الملفات إلى مستودع عام.** للتعطيل عند الحاجة: احذفي ملفَّي
`.woff2` وعلّقي سطرَي `url(...)` في `src/styles/fonts.css` — ينزل الموقع
تلقائيًا إلى البديل المعتمد بلا كسر.
