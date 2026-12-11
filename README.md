# BS Denetimi Eğitimi

BDDK ve SPK bilgi sistemleri denetimi için eğitim sitesi. İçerik:

- fıkra bazında açıklamalar,
- kanıt bazında değerlendirmeler (Yeterli / Ek Bilgi Gerekli / Yetersiz),
- İlişkili Kontroller,
- ücretsiz çalışan Denetçi Asistanı.

Sitenin tamamı tek dosyadır: `index.html`. Sunucu, veritabanı veya API anahtarı gerekmez.

## Denetçi Asistanı

Asistan sağ alt köşede açılan sohbet penceresidir. Harici ya da ücretli bir yapay zekâ servisi kullanmaz; tamamen tarayıcıda, kural tabanlı bir soru-cevap mekanizmasıyla çalışır.

Pencerenin başındaki hızlı işlem düğmeleri:

- **Teknik Terim Açıkla:** Firewall, VPN, IPS, IDS, VLAN, NAT, MFA, SIEM gibi kavramları kısa ve anlaşılır biçimde açıklar.
- **Nasıl Denetlerim?:** Seçili fıkra veya konu için denetim adımlarını, beklenen değerleri, bakılacak ekranları ve FortiGate / Palo Alto menü yollarını gösterir.
- **Hangi Kanıtı İstemeliyim?:** Konuya göre kontrol listesinde talep edilen kanıtları kurum, madde ve kanıt numarasıyla listeler.
- **Toplantıda Ne Sormalıyım?:** İlgili fıkra için karşı tarafa sorulabilecek soruları getirir.
- **Denetim Açıklaması Hazırla:** Yazılan gözlemi denetim diline çevirir, seviyeyi (Yeterli / Ek Bilgi Gerekli / Yetersiz) önerir ve varsa uygulamadaki örnek metni gösterir.
- **İlgili Maddeyi Bul:** Anahtar kelimelerle BDDK ve SPK'daki ilgili madde ve fıkraları ayrı ayrı bulur.

**Teknik terim açıklayıcı ve mevzuat eşleştirmesi:** Sohbete bir teknik terim yazılırsa (ör. `VPN`, `PAM`, `SIEM`, `DMZ`, `HSM`, `RDP`, `DMARC`, `UAT`, `RTO`; 57 terim için ayrıntılı açıklama vardır) asistan önce terimi genel bilgi olarak açıklar: ne olduğu, nasıl çalıştığı, denetimde neden önemli olduğu, denetçinin dikkat etmesi gerekenler, riskler ve sık eksiklikler. Ardından BDDK ve SPK kontrol listelerini tarar ve sonuçları ikiye ayırır:

- **Doğrudan ilişkili:** Terimin hükümde, kontrol başlığında veya kanıt metninde geçtiği fıkralar.
- **Dolaylı ilişkili:** Terimin yalnızca eğitim içeriğinde ya da ilişkili bir kavram olarak geçtiği fıkralar.

Her eşleşmede gerekçe olarak terimin geçtiği cümle kaynaktan aynen gösterilir ve fıkra sayfasına bağlantı verilir. Bulunulan kurum önce listelenir. Eşleşme bulunamazsa bu açıkça belirtilir.

**Numara ile detaylı denetim rehberi:** Sohbete yalnızca bir kanıt numarası yazılırsa (ör. `90`, `ÇK 90`, `Kanıt 90`, `90 numaralı kanıt`) asistan bulunulan kurumun kontrol listesinde o kaydı bulur. Kurumu ayrıca sormaz. Rehber şu bölümlerden oluşur:

- A. Kontrolün amacı
- B. Denetçi ne yapmalı?
- C. Ekranda neleri görmeliyiz?
- D. Hangi durumda yeterli deriz?
- E. Hangi durumda ek kanıt istemeliyiz?
- F. Denetçiye öneriler
- İlişkili ÇK ve kanıt numaraları
- G. Örnek çalışma kâğıdı açıklaması

Aynı numara birden fazla fıkrada geçiyorsa kayıtlar ayrı gösterilir ve seçim istenir. Numara bulunamazsa bu açıkça belirtilir; diğer kurumun kaydı gösterilmez.

Serbest metinle de soru sorulabilir. Bir kanıtın başka hangi kontrollerde kullanılabileceği İlişkili Kontroller verisinden bulunur.

Cevaplar yalnızca sitedeki BDDK/SPK verilerinden (fıkra açıklamaları, terimler, denetim adımları, toplantı soruları, değerlendirme metinleri, İlişkili Kontroller) ve yerleşik bir terim sözlüğünden üretilir. Arama anahtar kelime ve eş anlamlı eşleştirmesiyle yapılır; ör. "güvenlik duvarı" ile "firewall", "şifre" ile "parola" aynı konuya bağlanır.

Asistan nasıl davranır:

- Bulunduğun sayfayı, kurumu ve açtığın kanıtı dikkate alır; sonuçları önce bulunduğun kurumun kontrol listesinden verir.
- BDDK ve SPK sonuçlarını ayrı gösterir.
- Uygulamadan gelen bilgiyi "Uygulamaya göre", genel teknik bilgiyi "Genel bilgi" etiketiyle ayırır.
- Bilgi bulamazsa tahmin yürütmez, bulamadığını açıkça söyler.

## Denetim Simülatörü

Üst menüdeki **Denetim Simülatörü** sekmesi, yeni başlayan denetçiler için etkileşimli senaryolar sunar. Kullanıcı denetçi rolüne girer, kurum yetkilileriyle toplantı yapar, kanıt ister, örnek kanıtları değerlendirir ve her aşamada nasıl ilerleyeceğine kendisi karar verir.

Her senaryo sekiz aşamadan oluşur:

1. Denetim amacı
2. Hazırlık
3. Toplantı
4. Kanıt talebi
5. Kanıt inceleme
6. Ek sorgulama
7. Değerlendirme
8. Raporlama

Mevcut senaryolar:

- Başlangıç: VPN ve MFA denetimi; İş sürekliliği planı denetimi; Personel erişimlerinin yönetimi
- Orta: Firewall güvenlik kuralları; SIEM ve log yönetimi; Değişiklik yönetimi; Yedekleme ve felaket kurtarma
- İleri: Active Directory kullanıcı ve yetki yönetimi; Veritabanı güvenliği; Üçüncü taraf hizmet sağlayıcılar

İki çalışma modu vardır:

- **Rehberli Denetim:** Her aşamada yönlendirme verilir ve her cevaptan sonra açıklama gösterilir.
- **Bağımsız Denetim:** Yönlendirme yapılmaz; tüm kararlar senaryo sonunda değerlendirilir.

Diğer özellikler:

- Bazı yanlış kararlar ek bir dala götürür (ör. kıdemli denetçi notu, kalite kontrol incelemesi).
- İlerleme göstergesi bulunur ve önceki aşamaya dönülebilir.
- Senaryo sonunda toplam puan ve başarı oranı gösterilir.
- Tamamlanan senaryolar tarayıcıda (localStorage) saklanır.

Senaryolardaki kurum, kişiler ve örnek kanıtlar eğitim amaçlı kurgudur. Gösterilen BDDK ve SPK fıkra, ÇK ve kanıt numaraları ise gerçek kontrol listelerinden alınır. Bu numaralar sayfa açılırken veriyle doğrulanır; listede olmayan bir numara gösterilmez.

**Yeni senaryo eklemek:** `index.html` içinde `const SIM_SCEN=[` dizisine aynı biçimde yeni bir nesne eklenir. Dizinin hemen üstündeki açıklama tüm alanları anlatır. Hazırlanması planlanan konular aynı dosyadaki `SIM_YAKINDA` listesindedir: kablosuz ağ güvenliği, fiziksel güvenlik ve veri merkezi, siber olay müdahalesi, yama ve açıklık yönetimi, bulut hizmetleri, yazılım geliştirme ve UAT.

Simülatör ayrı bir modül olarak eklenmiştir; BDDK, SPK, İlişkili Kontroller sayfalarının ve Denetçi Asistanı'nın kodu değiştirilmemiştir.

## Yayımlama (GitHub Pages)

1. Depoda **Settings → Pages** bölümüne gidin.
2. **Source: Deploy from a branch** seçin, Branch olarak **main / (root)** seçip **Save** deyin.
3. 1–2 dakika sonra site `https://yunusgurel.github.io/bs-denetim-egitimi/` adresinde açılır.

Vercel gibi statik site barındıran başka bir servis de ek ayar gerektirmeden kullanılabilir.
