# زمورة سكول 2

تطبيق تعليميّ لتلاميذ **التعليم المتوسّط** في الجزائر (من السنة الأولى إلى الرابعة متوسّط): دروس مبسّطة، تمارين، ألعاب، وقراءة صوتيّة.

- `web/` — التطبيق (HTML/JS).
- `android/` — غلاف أندرويد (WebView).
- كلّ دفع إلى `main` يبني `zamoura-school-2.apk` وينشره في الإصدار `latest`.

الأسرار المطلوبة (Settings → Secrets → Actions): `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`، و`DOWNLOADS_TOKEN` (اختياري) لنشر الملف في apps-downloads.
