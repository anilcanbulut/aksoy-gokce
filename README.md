# Aksoy & Gökçe Hukuk ve Danışmanlık Bürosu: web sitesi

Sade bir çok sayfalı HTML sitesi. Derleme veya kurulum gerektirmez.

Alan adı: **aksoygokceavukatlık.com.tr** (teknik yazımı `xn--aksoygokceavukatlk-u0c.com.tr`). Cloudflare panelinde Workers projesine özel alan adı olarak bağlanır.

İkinci alan adı: **aksoygokceavukatlik.com.tr** ("i" ile yazım). Aynı siteyi açar veya ana alan adına yönlendirilir; sayfalardaki `canonical` etiketi ana alan adını gösterdiği için Google iki adresi tek site sayar.

- `public/*.html`: sayfalar (ana sayfa, büromuz, çalışma alanları, avukatlarımız, yayınlar, iletişim, KVKK)
- `public/assets/site.css`, `public/assets/site.js`: ortak tasarım ve form kodu
- `public/assets/`: logo, sekme ikonu ve paylaşım görseli
- `wrangler.jsonc`: Cloudflare ayarı. `main` dalına gelen her değişiklik siteyi otomatik günceller.

## Sık yapılan değişiklikler

- **Telefon / WhatsApp:** tüm `public/*.html` dosyalarında `905388396054` ve `0538 839 60 54` geçen yerler.
- **E-posta ile form gönderimi:** [web3forms.com](https://web3forms.com) üzerinden alınan anahtar `public/assets/site.js` içindeki `var FORM_KEY = '';` satırına yazılınca "E-posta ile Gönder" düğmesi görünür.
- **Google:** Site arama motorlarına açıktır. `public/sitemap.xml` sayfa listesini, `public/robots.txt` tarama iznini, ana sayfadaki `application/ld+json` bloğu büro bilgilerini (adres, telefon, saatler) Google'a bildirir. Yeni sayfa eklenince `sitemap.xml`'e de eklenmeli.
