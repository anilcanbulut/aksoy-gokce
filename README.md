# Aksoy & Gökçe Hukuk ve Danışmanlık Bürosu: web sitesi

Tek sayfalık, sade bir HTML sitesi. Derleme veya kurulum gerektirmez.

- `public/index.html`: sayfanın tamamı (metinler, tasarım, form)
- `public/assets/`: logo, sekme ikonu ve paylaşım görseli
- `wrangler.jsonc`: Cloudflare ayarı. `main` dalına gelen her değişiklik siteyi otomatik günceller.

## Sık yapılan değişiklikler

- **Telefon / WhatsApp:** `public/index.html` içinde `905388396054` ve `0538 839 60 54` geçen yerler.
- **E-posta ile form gönderimi:** [web3forms.com](https://web3forms.com) üzerinden alınan anahtar `var FORM_KEY = '';` satırına yazılınca "E-posta ile Gönder" düğmesi görünür.
- **Yayına alma:** `<meta name="robots" content="noindex">` satırı silinince site Google'da görünür olur.
