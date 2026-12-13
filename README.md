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

Senaryo başlangıcında **denetim ortamı** (kurum, sistem, dönem, görüşülen kişiler) ve **görev** gösterilir. Her adımda sırasıyla senaryo, görev, karar noktası, sonuç, açıklama ve **sonraki adım** (sorulması gereken soru veya istenmesi gereken kanıt) yer alır. Senaryo sonunda **denetim sonucu** ve kopyalanabilir bir **çalışma kâğıdı** gösterilir.

23 senaryo vardır (seviye adları: Kolay, Orta, Zor):

- Kolay (7): VPN ve MFA; İş sürekliliği planı; Personel erişimleri; İşten ayrılan personelin erişimleri; Güvenlik yamaları; Canlı ortama geçiş onayları; Periyodik erişim gözden geçirmeleri
- Orta (9): Firewall kuralları; SIEM ve log yönetimi; Değişiklik yönetimi; Yedekleme ve felaket kurtarma; Kritik sistemlerde log eksiklikleri; Zafiyet yönetimi; IPS/IDS yapılandırmaları; Sertifika geçerlilik ve iptal kontrolleri; Güvenlik olaylarının yönetimi
- Zor (7): Active Directory; Veritabanı güvenliği; Üçüncü taraf hizmet sağlayıcılar; Ayrıcalıklı kullanıcı hesapları; Felaket kurtarma merkezi; HSM ve kriptografik anahtar yönetimi; Görevler ayrılığı ve telafi edici kontrol

Yeni senaryoların sonuçları bilinçli olarak farklıdır (Yeterli, Ek Bilgi Gerekli, Yetersiz). Amaç, teknik bir eksikliği otomatik olarak mevzuata aykırılık saymamayı, eksik kanıtı kanıtlanmış eksiklikten ayırmayı ve değerlendirmeyi kontrolün gerçek gereğine göre yapmayı öğretmektir.

İki çalışma modu vardır:

- **Rehberli Denetim:** Her aşamada yönlendirme verilir ve her cevaptan sonra açıklama gösterilir.
- **Bağımsız Denetim:** Yönlendirme yapılmaz; tüm kararlar senaryo sonunda değerlendirilir.

Diğer özellikler:

- Yanlış kararlar ek bir dala götürür (ör. yanlış kanıt istendiğinde neden yetersiz olduğu açıklanır ve doğru kanıta yönlendirilir; kıdemli denetçi notu; kalite kontrol incelemesi).
- Seçeneklerin sırası her soru için sabit bir karıştırmayla belirlenir; doğru cevap hep aynı harfte değildir.
- Ana sayfada tamamlanan senaryo sayısı, başarılı senaryolar (en iyi skor %70 ve üzeri), ortalama skor ve seviye bazında ilerleme gösterilir; seviye ve durum filtresi vardır.
- Tamamlanan senaryolar tarayıcıda (localStorage) saklanır.

Senaryolardaki kurum, kişiler ve örnek kanıtlar eğitim amaçlı kurgudur. Gösterilen BDDK ve SPK fıkra, ÇK ve kanıt numaraları ise gerçek kontrol listelerinden alınır. Bu numaralar sayfa açılırken veriyle doğrulanır; listede olmayan bir numara gösterilmez.

**Yeni senaryo eklemek:** `index.html` içinde `SIM_SCEN.push(` bloklarından birine aynı biçimde yeni bir nesne eklenir. İlk bloğun üstündeki açıklama tüm alanları (`ortam`, `gorev`, `adim`, `sonuc`, `ck` dahil) anlatır. Planlanan konular `SIM_YAKINDA` listesindedir: kablosuz ağ güvenliği, fiziksel güvenlik ve veri merkezi, bulut hizmetleri, yazılım geliştirme ve UAT.

## Denetim Toplantısı Rehberi

Üst menüdeki **Denetim Toplantısı Rehberi** sekmesi, yeni başlayan denetçilerin teknik toplantılara nasıl hazırlanacağını ve toplantıyı nasıl yöneteceğini anlatır. Konular: Firewall ve ağ güvenliği; VPN ve uzaktan erişim; Active Directory ve kullanıcı yönetimi; SIEM ve log yönetimi; Oracle ve veritabanı güvenliği; Yetki ve erişim yönetimi; Yedekleme ve felaket kurtarma; Zafiyet ve yama yönetimi; HSM ve kriptografik işlemler; Uygulama güvenliği ve değişiklik yönetimi.

Her konuda sekiz bölüm vardır: toplantı öncesi bilinmesi gerekenler, toplantının başlatılması, temel ve teknik sorular, cevaplara göre takip soruları, talep edilecek kanıtlar, kanıtlarda incelenecek alanlar, yetersiz veya şüpheli cevaplarda yaklaşım, toplantı sonunda netleştirilecekler. Sorular ve kanıtlar işaretlenebilir; toplantı notu yazılabilir (yalnızca tarayıcıda saklanır); soru listesi kopyalanabilir veya yazdırılabilir. Her konu ilgili gerçek kontrol listesi maddelerine ve simülatör senaryolarına bağlanır.

İçerik `const TR_KONU=[` dizisindedir. Simülatör ve rehber ayrı modüllerdir; BDDK, SPK, İlişkili Kontroller sayfalarının ve Denetçi Asistanı'nın kodu değiştirilmemiştir.

## Yayımlama (GitHub Pages)

1. Depoda **Settings → Pages** bölümüne gidin.
2. **Source: Deploy from a branch** seçin, Branch olarak **main / (root)** seçip **Save** deyin.
3. 1–2 dakika sonra site `https://yunusgurel.github.io/bs-denetim-egitimi/` adresinde açılır.

Vercel gibi statik site barındıran başka bir servis de ek ayar gerektirmeden kullanılabilir.
