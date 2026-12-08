# BS Denetimi Eğitimi

BDDK ve SPK bilgi sistemleri denetimi için eğitim sitesi: fıkra bazında açıklamalar, kanıt bazında değerlendirmeler (Yeterli / Ek Bilgi Gerekli / Yetersiz), İlişkili Kontroller ve Denetçi Asistanı (yapay zekâ sohbet).

## Yapı

| Dosya | Görevi |
|---|---|
| `index.html` | Sitenin tamamı (tek dosya) |
| `api/denetci-asistani.js` | Denetçi Asistanı için sunucu fonksiyonu (Vercel). API anahtarı yalnızca burada, ortam değişkeninde kullanılır. |

## Yayımlama

### 1. Vercel (site + Denetçi Asistanı birlikte)

1. https://vercel.com adresinde GitHub hesabınızla giriş yapın.
2. **Add New → Project** ile bu depoyu seçin ve **Deploy** deyin (ayar gerekmez).
3. **Project → Settings → Environment Variables** bölümüne ekleyin:
   - `ANTHROPIC_API_KEY` = Anthropic Console'dan aldığınız anahtar (https://console.anthropic.com)
4. **Deployments → Redeploy** ile yeniden yayımlayın.

Site `https://<proje-adı>.vercel.app` adresinde açılır ve asistan otomatik olarak etkinleşir.

### 2. GitHub Pages (isteğe bağlı ikinci adres)

**Settings → Pages → Branch: main / root** seçin. Site `https://yunusgurel.github.io/<depo-adı>/` adresinde açılır.
Asistanın burada da çalışması için `index.html` içindeki şu satıra Vercel adresini yazın:

```html
<meta name="bsd-assistant-endpoint" content="https://<proje-adı>.vercel.app/api/denetci-asistani">
```

## Güvenlik notları

- API anahtarı sayfaya veya depoya **asla** yazılmaz; yalnızca Vercel ortam değişkeninde durur.
- Fonksiyon IP başına dakikada 30 istekle sınırlıdır ve yalnızca `ALLOWED_ORIGINS` (varsayılan `https://yunusgurel.github.io`) ile aynı siteden gelen tarayıcı isteklerine CORS izni verir.
- Anthropic Console'da aylık harcama limiti tanımlamanız önerilir; site herkese açıksa her soru sizin hesabınızdan ücretlendirilir.
- Backend yapılandırılmamışsa asistan "bağlantı kurulmadı" der; sahte cevap üretmez.

İsteğe bağlı ortam değişkenleri: `ANTHROPIC_MODEL` (varsayılan `claude-sonnet-5-5`), `ALLOWED_ORIGINS` (virgülle ayrılmış).
