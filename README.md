# BS Denetimi Eğitimi

BDDK ve SPK bilgi sistemleri denetimi için eğitim sitesi. İçerik:

- fıkra bazında açıklamalar,
- kanıt bazında değerlendirmeler (Yeterli / Ek Bilgi Gerekli / Yetersiz),
- İlişkili Kontroller,
- ücretsiz çalışan Denetçi Asistanı.

Sitenin tamamı tek dosyadır: `index.html`. Sunucu, veritabanı veya API anahtarı gerekmez.

## Denetçi Asistanı

Asistan sağ alt köşede açılan sohbet penceresidir. Harici ya da ücretli bir yapay zekâ servisi kullanmaz; tamamen tarayıcıda, kural tabanlı bir soru-cevap mekanizmasıyla çalışır.

Cevaplarını şu kaynaklardan üretir:

- **Sitedeki BDDK ve SPK verileri:** fıkra açıklamaları, terim açıklamaları, "nasıl kontrol edilir" adımları, toplantı soruları, kanıt değerlendirme metinleri ve İlişkili Kontroller.
- **Yerleşik genel terim sözlüğü:** firewall, VPN, IPS/IDS, VLAN, NAT, MFA gibi kavramların kısa tanımları ve sık karıştırılan kavramların karşılaştırmaları.

Nasıl çalışır:

- Bulunduğun sayfayı ve açtığın kanıtı dikkate alır.
- Cevaplarda uygulamadan gelen bilgiyi "Uygulamaya göre", genel bilgiyi "Genel bilgi" etiketiyle ayırır.
- Bilgi bulamazsa tahmin yürütmez, bulamadığını açıkça söyler.

## Yayımlama (GitHub Pages)

1. Depoda **Settings → Pages** bölümüne gidin.
2. **Source: Deploy from a branch** seçin, Branch olarak **main / (root)** seçip **Save** deyin.
3. 1–2 dakika sonra site `https://yunusgurel.github.io/bs-denetim-egitimi/` adresinde açılır.

Vercel gibi statik site barındıran başka bir servis de ek ayar gerektirmeden kullanılabilir.
