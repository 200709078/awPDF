# awPDF yol haritası

Kullanıcının istekleri ve öneriler tarihiyle buraya yazılır; kullanıcı açıkça istemeden uygulanmaz.
Kesinleşmiş kararlar `CLAUDE.md` dosyasındadır.

## Yayın 0.0.13 (2026-12-29, kullanıcı: "awPDF 0.0.13'ü yayınla" / "bitince playde de yayınla" / "incelemeye de gönderebilirsin")

Güvenlik düzeltmesi: 0.0.12 deb'inde `/opt/awPDF` herkesçe yazılabilirdi (bkz. "Debian paketi ve lintian"). 0.0.13
deb'inde bütün izinler 0755/0644, paket 105 MB (165 MB'tı). GitHub sürümü v0.0.13 (dört paket); Projelerim SQL'i
masaüstünde (`madematik_projelerim_indirmeler_2026-12-29_awPDF-0.0.13.sql`, 4 kayıt); USB'deki deb değişti; bu
bilgisayarda 0.0.13 kurulu. Play üretimi 13 (0.0.13), %100, hedeflenen tüm ülkeler, incelemeye gönderildi (Claude,
bilgisayardaki Chrome'un ayrı profilinden; not `docs/play/magaza.md`, AAB `~/Belgeler/Play/awPDF/0.0.13/`). Web de
yüklendi (kullanıcı "web'e de yükle awPDF'i"; madematik.com/awPDF 0.0.13).

## Play Console önerileri (2026-12-29, 12 (0.0.12) sürüm kontrol panelinden; öneri, kodlanmadı)

Kullanıcı sordu ("bu öneriler neler?"); yayını engellemiyorlar. Kullanıcı istemeden uygulanmaz.
- **Kenardan kenara ekran (Android 15, SDK 35):** içerik durum ve gezinme çubuklarının altına uzanır; Play, ekleri
  (insets) ele almayı ya da `EdgeToEdge.enable()` çağırmayı öneriyor.
- **Kaldırılmış API:** `AwPdfNativePlugin.applySystemBars` `Window.setStatusBarColor` / `setNavigationBarColor`
  kullanıyor; Android 15'te etkisiz. Kenardan kenara düzende çubukların arkasına araç çubuğu rengi çizilmeli.
- **R8 (minify) kapalı:** açılırsa paket küçülür; Capacitor eklentileri için keep kuralları ve cihazda deneme gerekir.
- **ANR:** 0.0.12'de bir kullanıcıda iki kez "Input dispatching timed out" (14 gün önce). İzlenecek.

## Debian paketi ve lintian (2026-12-28, kullanıcı isteği: drAW'daki düzeltmeler drAW2D, drAW3D, awPDF, awDOC ve awCELL'e de)

drAW'da yapılanın aynısı (Pardus Yazılım Merkezi başvurusu hazırlığı; bkz. drAW `docs/yol-haritasi.md`).
- `lintian` (Debian trixie, Docker'da) resmî 0.0.12 deb'inde: E boş kısa açıklama, telif dosyası yok, libc6 bağımlılığı
  yok, çalıştırılabilir `.so` dosyaları, soyulmamış `libvulkan.so.1`; ayrıca Electron'dan gelen `dir-or-file-in-opt` ve
  `embedded-library`.
- Düzeltmeler (`package.json` `build`): `deb.fpm` ile Türkçe kısa ve uzun açıklama (Play'de ve web'de yayında olduğu
  yazılı); `build/linux/copyright` (DEP-5; MIT, Electron/Chromium lisanslarının yeri; iletişim Adem VAROL
  <ademvarol@madematik.com>) → `/usr/share/doc/awpdf/copyright`; `deb.depends`'e `libc6`;
  `scripts/after-pack-linux.cjs` (afterPack, yalnız Linux; drAW, drAW2D, drAW3D, awPDF, awDOC, awCELL'de aynı dosya):
  uygulama klasöründen grup/herkes yazma iznini kaldırır, `.so` dosyalarını 0644 yapıp soyar; `files`'a
  `!node_modules/@capacitor/**` (Capacitor yalnız Android'de, `dist/`'e zaten gömülü).
- **awPDF'e özgü:** Electron ana süreci `node_modules`'tan hiçbir şey almadığı için `files`'a `!node_modules/**`
  kondu. Daha önce pdf.js'in Node için isteğe bağlı bağımlılığı `@napi-rs/canvas` (Linux ve musl Skia kitaplıkları,
  ~68 MB) ve `jszip` paketlenmemiş olarak giriyordu; bunlar gömülü kitaplık, eslint ayarı, musl kitaplığı hataları
  veriyordu. deb 165 MB → 105 MB.
- **Güvenlik (2026-12-28'de bulundu):** resmî 0.0.12 deb'inde `/opt/awPDF` altındaki dosyalar 0666, programlar 0777:
  bilgisayardaki herkes awPDF'i değiştirebilir (ortak kullanılan tahtalarda açık). Neden: kilitli Electron 44.10.1'in
  resmî zip'i izinleri böyle dağıtıyor (44.9.0, 44.10.2, 44.11.3 doğru). `after-pack-linux.cjs` artık uygulama
  klasöründen grup/herkes yazma iznini kaldırır. Bu bilgisayardaki kurulum da (`/opt/awPDF`) böyle. Düzeltme yeni
  sürümle gelir; kurulu tahtalarda yeni sürüm kurulunca düzelir.
- Sonra: yalnız Electron'un iki hatası kalır (`/opt`'a kurulum, gömülü Chromium kitaplıkları). Kullanıcı kararı
  (2026-12-28): olduğu gibi kalır; Pardus deposundaki ~32 Electron uygulaması da böyle. Paketlenmiş uygulama
  denetlendi (açılış, temel işlevler).
- Bir sonraki sürümle GitHub paketlerine girer.

## İlk sürüm (2026-11-02)

Hazır olanlar: PDF açma (dosya seçici, sürükle-bırak, "Birlikte aç"), son dosyalar, kalınan sayfadan
devam, parolalı PDF, sekmeler (masaüstü ve web), içindekiler, sunum modu, ekran klavyesi (tahta), Android
geri düğmesi, sayfa düğmeleri, sayfaya gitme, PDF içi ve dış bağlantılar,
yakınlaştırma (iki parmak, ctrl+tekerlek), genişliğe/yüksekliğe/sayfaya sığdırma, tek ve iki sayfa görünümü,
görünümü döndürme, tam ekran, koyu tema, sayfa önizleme paneli, metin seçme, Türkçe uyumlu metin arama,
yazdırma, paylaşma (Android), 200 MB uyarısı.

**Yayın (2026-11-02, kullanıcı):** web sürümü `madematik.com/awPDF/` adresine yüklendi. 0.0.2 ile Linux,
Windows ve imzalı Android paketleri GitHub Releases'te yayımlandı (imza doğrulandı).

## Google Play yayını (2026-11-03, kullanıcı isteği)

Android uygulamaları Google Play'de yayımlanacak; sıra awPDF, drAW, drAW2D, drAW3D. Önce yalnız awPDF;
ötekilere awPDF yayına girince geçilir. Süreç adım adım yürür, kullanıcı bir adımı bitirince sonrakine
geçilir. Kullanıcının henüz geliştirici hesabı yok.

1. Google Play geliştirici hesabı (kişisel hesap, 25 $, kimlik doğrulaması)
   **Bitti (2026-11-03):** hesap onaylandı (ilk adres belgesi okunamadığı için reddedildi, ikincisi kabul edildi).
2. Play'e uygun paket: imzalı AAB (`bundleRelease`) ve iş akışına eklenmesi; Play App Signing kararı.
   **Bitti (2026-11-03):** iş akışı `play-Android` artifact'ı olarak imzalı AAB üretir (dört depoda);
   anahtar `madematik-release.jks` olarak yeniden adlandırıldı. Karar: bu anahtar Play'de hem uygulama
   imza anahtarı (PEPK ile verilir) hem yükleme anahtarı olur.
3. Gizlilik politikası sayfası (madematik.com'da) ve mağaza metinleri, görseller.
   **Bitti (2026-11-03):** `public/gizlilik.html` canlıda (madematik.com/awPDF/gizlilik.html),
   `docs/play/magaza.md`, `docs/play/` görselleri (`scripts/play/` ile üretilir). Herkese açık destek
   adresi destek@madematik.com. Uygulama telefonda denendi, bulunan hatalar düzeltildi.
4. Play Console'da uygulama: mağaza kaydı, uygulama içeriği beyanları (veri güvenliği, içerik derecesi,
   hedef kitle, reklam yok)
5. Dahili test: ilk AAB'yi yükleyip kendi telefonunda denemek
   Play uygulama oluşturulurken kendi anahtarını atamıştı; ilk AAB'den önce "Anahtarı değiştir" → PEPK ile
   bizim anahtar yüklendi (2026-11-03), Play'deki SHA-256 `84:F7:8D:F0:…` doğrulandı.
   İlk dahili test sürümü (0.0.3, sürüm kodu 3) 2026-11-03'te yayımlandı. Play'in "kod gösterme dosyası yok"
   uyarısı yok sayıldı: `minifyEnabled false`, yüklenecek eşleme dosyası yok.
   **Bitti (2026-11-03):** kullanıcının telefonuna Play'den kuruldu (yükleyen `com.android.vending`, imza
   SHA-256 `84f78df0…`, izin yok), PDF açılıyor.
6. Kapalı test: en az 12 test kullanıcısı, kesintisiz 14 gün (2023-11-13'ten sonra açılan kişisel
   hesaplarda her yeni uygulama için şart)
   Kapalı test – Alpha açıldı (2026-11-03): ülke Türkiye, "awPDF" listesinde 13 testçi, sürüm 3 (0.0.3)
   Google incelemesine gönderildi. Katılma bağlantısı testçilere inceleme bitince gönderilecek.
   2026-11-04: inceleme bitti (bekleyen değişiklik yok), bağlantı 16 testçiye gönderildi. 14 gün her testçinin
   katıldığı andan sayılır; en erken 2026-11-18 civarı dolar. Test sırasında yeni sürüm yüklenebilir, süre
   sıfırlanmaz; üretim başvurusunda "geri bildirimle neyi değiştirdiniz" sorusu için değişiklikler not edilir.
   Geri bildirimler testçilerden kullanıcıya doğrudan geliyor; Google'ın görmesi gerekmez, başvuruda özetlenir.
   Testçi geri bildirimleri (2026-11-04): belgeyi kapatıp ilk ekrana dönmek (Android geri düğmesi,
   "Belgeyi Kapat" düğmesi); arama vurgusunun renkleri; Word → PDF ve PDF → Word dönüştürme.
   0.0.4 (sürüm kodu 4) 2026-11-04'te yayımlandı: ilk iki geri bildirim ve sistem çubuğu rengi düzeltmesi.
   GitHub sürümü, web (madematik.com/awPDF/) ve Projelerim sayfası güncel; AAB kapalı teste yüklendi, telefonda
   denendi.
   0.0.5 (sürüm kodu 5) 2026-11-06: sayfa aralığıyla yazdırma, form doldurma, Sayfaları Düzenle, görsel ↔ PDF;
   testçinin bildirdiği menü-bağlantı hatası düzeltildi; Android'de görsele çevirme ve yazdırma hızlandı.
   AAB kapalı teste yüklendi (2026-11-06), Google incelemesinde. Üretim başvurusunda "geri bildirimle neyi
   değiştirdiniz" için: menü-bağlantı düzeltmesi, belgeyi kapatma, arama renkleri, görsel ↔ PDF, sayfa işlemleri.
   Kısa açıklama 2026-11-06'da "… koyu tema. Tamamen reklamsız." oldu (kullanıcı isteği; "Sade ve hızlı" → "Sade,
   hızlı", 80 karakter sınırı için). Mağaza metni sürümden bağımsız: Play Console → Kullanıcı sayısını artırın → Play Store'daki varlığı →
   Mağaza girişleri → Varsayılan girişi düzenle; sonra İleri ve incelemeye gönder.
   Satıcı statüsü (AB Dijital Hizmetler Yasası) 2026-11-07'de "tacir değil" olarak beyan edildi. Reklam, ücretli
   sürüm ya da uygulama içi satın alma gelmeden önce Hesabı yönetme'den "tacir" olarak güncellenmeli; o zaman
   adres, telefon ve e-posta Play'de herkese açık olur.
   0.0.6 (sürüm kodu 6) 2026-11-08: işaretleme, imza, PDF küçültme, parola, PDF → Word, Türkçe OCR (ve Word → PDF,
   menü ✕, giriş ekranında yalnız logo). AAB kapalı teste yüklendi, kullanıcı incelemeye gönderdi; aynı gün 14:57'de
   test kullanıcılarına sunuldu. Tam açıklamaya "PDF araçları" bölümü eklendi ve incelemeye gönderildi (yapay zekâ
   beyanında "öğeleri etiketleme" seçildi). Web sürümü güncel. GitHub sürümü: etiketin CI'ında OCR testi düştü
   (Vite `public/ocr`'ı sunmadı, bkz. CLAUDE.md); düzeltildi, main'den "Run workflow" ile 0.0.6 sürümü çıkarıldı (apk, deb, AppImage, exe).
   Yeni araçlar telefonda ve tahtada henüz denenmedi; testçi geri bildirimi beklenir.
   0.0.7 (sürüm kodu 7) 2026-11-09: ilk ekranda PDF → Word / Word → PDF / Görsel → PDF (kalın oklar); telefon
   testinde bulunan altı hatanın düzeltmesi (metin kutusu, fosforlu kalem, imza kipi, vurgu düğmeleri, OCR, yatay
   ilk ekran); PDF → Word'de tasarım ağırlıklı sayfalar düzeni korunarak. Web, GitHub sürümü (apk, deb, AppImage,
   exe) güncel; AAB kapalı teste yüklendi ve incelemeye gönderildi (Claude, kullanıcı yetkisiyle).
   Dahili test 0.0.3'te kalmıştı; aynı paket (7) 2026-11-09'da dahili teste de yayınlandı (inceleme yok,
   hemen yayında). Her sürümde dahili test de kapalı testle birlikte güncellenir.
7. Üretim erişimi başvurusu ve yayın

## Belgeyi kapatıp ilk ekrana dönmek (2026-11-04, kullanıcı isteği)

**Yapıldı (2026-11-04, 0.0.4 için):** ikisi de; testler `android.spec.ts` ve `reading.spec.ts`'te.

**Kaynak: kapalı test kullanıcılarının geri bildirimi** (kullanıcıya doğrudan söylediler).

Şu an masaüstünde ve web'de belge sekmedeki küçük ✕ ya da Ctrl+W ile kapanıyor, son belge kapanınca ilk
ekran ("PDF Aç" ve son dosyalar) geliyor. Android'de (tek belge, sekme yok) kapatmanın yolu yok: geri
düğmesi açık olanları kapatıp en sonda uygulamayı arka plana alıyor, belge açık kalıyor. Sırayla:

1. **Android geri düğmesi belgeyi kapatsın:** önce pencere, sunum, menü, arama, yan panel, tam ekran
   kapanır; sonra belge kapanır ve ilk ekran gelir; uygulama ancak ilk ekranda arka plana gider (Adobe
   Reader ve Google'ın görüntüleyicisi de böyle). Yanlışlıkla basmanın zararı küçük: belge Son Dosyalar'da
   kalır, kalınan sayfadan açılır. Kısıt: "Birlikte aç" ile gelen dosyaların çoğu listeden yeniden
   açılamaz (izin bitiyor), dosya yöneticisinden yeniden açılır.
2. **"Belgeyi Kapat" düğmesi, bütün platformlarda:** geri düğmesi görünmez bir yol, sekmedeki ✕ de tahtada
   parmakla zor. Araç çubuğunun sonunda durur, dar ekranda ☰ menüsüne düşer.

## Arama vurgusunun renkleri (2026-11-04, kullanıcı kararı)

**Yapıldı (2026-11-04, 0.0.4 için).**

**Kaynak: kapalı test kullanıcılarının geri bildirimi** (kullanıcıya doğrudan söylediler).

Şu an pdf.js'in varsayılanları: bulunanlar yarı saydam mor (kırmızı-pembe görünüyor), aktif olan yarı saydam
koyu yeşil. Karar: **bulunanlar sarı (fosforlu kalem gibi), aktif olan turuncu ve çevresinde ince koyu turuncu
çerçeve**; harfler okunur kalacak kadar saydam. Chrome ve Edge'in sayfa içi aramasıyla aynı renkler; mavi metin
seçimiyle karışmaz, kitapların mavi, kırmızı, pembe kutularında da seçilir, renk körlüğünde de ayırt edilir
(yeşil-kırmızı edilmez). Mavi düşünüldü, metin seçimiyle karıştığı için seçilmedi. Değişiklik `app.css`'te
pdf.js'in `--highlight-bg-color` ve `--highlight-selected-bg-color` değişkenleri (ve çerçeve).

## Word ↔ PDF dönüştürme (2026-11-04, kullanıcı isteği)

**Sıra (2026-11-04, kullanıcı kararı):** 0.0.5 Word → PDF, 0.0.6 PDF → Word; kapalı test sırasında, yetişmeyen
yayından sonraki ilk güncellemeye kalır.

**Kaynak: kapalı test kullanıcılarının geri bildirimi** (kullanıcıya doğrudan söylediler).

Her şey cihazda yapılır; internetteki dönüştürme servisleri kullanılmaz (PDF cihazdan çıkmaz kararı ve Play'deki
"veri gönderilmez" beyanı). Denemeler kullanıcının iki dosyasıyla, yalnız yerelde yapıldı; kod değişmedi.

**PDF → Word (karar: awPDF yolu, gerekirse sonra düzeltme ekranı):**

1. **Otomatik dönüştürücü:** metin düzenlenebilir metin olur (satır, paragraf, kalın, punto, üs ve alt simge);
   formüller, şekiller, fotoğraflar ve tablolar sayfadan kesilip resim olarak aynı yere konur. pdf.js'ten metin,
   konum ve yazı tipi; çizimlerin yeri işlem listesinden (kırpma sınırları dahil); Word dosyasını `docx`
   kütüphanesi (MIT) yazar. Sonuç "Farklı kaydet" ile yeni dosyadır, PDF'e dokunulmaz.
   Deneme (MATEMATİK_12, 6 sayfa, 7 sn): yaklaşım çalışıyor. Bu kitapta formül işaretleri MathMagic yazı
   tiplerinde (MM…) ve yanlış kodlanmış ("≥" → "2", "≠" → "!"), bu yüzden formülü resim yapmak şart; x, f(x),
   rakamlar düz yazı tipinde, formül sınırı tahminle bulunuyor. Sağlamlaştırılacaklar: bölünen formüller, üst
   üste kesirler, iki sütunlu sayfada sıra, kutu zeminleri ve yazı renkleri. Sade PDF'lerde sonuç daha iyi olur.
   LibreOffice'in PDF → Word çevirisi kullanılamaz: her satır ayrı metin kutusu (6 sayfada 2.800'den fazla),
   LibreOffice dosyayı açarken takılıyor.
2. **Düzeltme ekranı, gerekirse (FineReader benzeri):** dönüştürmeden önce sayfanın üstünde bölgeler renkli
   kutularla gösterilir; kullanıcı kutu siler, yeni kutu çizer, boyutunu değiştirir, sonra dönüştürür. İsteğe
   bağlı adım ("Doğrudan dönüştür" kalır). 1. adım gerçek kullanımda denendikten sonra karar verilir.
   Düzenlenebilir tablo ve taranmış sayfalar (OCR) bu planın dışında, ayrı adımlar.

**Word → PDF:** kelime işlemci gerekmez; belge sayfa sayfa çizilip PDF olarak kaydedilir. Deneme (1 ÜNİTE 11
EKİM.docx, Word'de 90 sayfa): LibreOffice 7 sn'de 92 sayfa, Word'e çok yakın. docx-preview (Apache 2.0,
tarayıcıda çalışır, web ve Android'e de girer) 6 sn'de 95 sayfa; metin, tablolar, denklemler, resimler doğru;
grafik ve SmartArt boş, madde işaretleri yok, sayfa bölünmeleri farklı. Öneri: her yerde docx-preview (awPDF
Word dosyasını açıp gösterir, "PDF olarak kaydet" bir düğme olur); masaüstünde LibreOffice kuruluysa onu kullanmak.
Yazı tipleri için Carlito/Caladea gibi ölçüsü aynı serbest yazı tipleri uygulamaya konabilir.

**Word → PDF yapıldı (2026-11-07, kullanıcı isteği; sürüm bekliyor).** Araç çubuğunda ve ilk ekranda "Word'den PDF";
pencereye bırakılan Word belgesi de dönüştürülür; Sayfaları Düzenle'deki "Dosya Ekle" Word belgesi de alır. Sonuç
"Word'den PDF" başlığıyla düzenleyicide açılır, orada sıralanıp kaydedilir.
- **Masaüstünde LibreOffice kuruluysa (Pardus, tahtalar) PDF'i o yazar:** düzen Word'deki gibi, yazı gerçek metin
  (seçilir, aranır), eski .doc da olur. Kullanıcının denemesi (2026-11-07): iki sütunlu, metin kutulu sınav kâğıdı
  Word'deki gibi 2 sayfa, CV.doc ve kompozisyon doğru; süre 1-16 sn. LibreOffice açıkken de çalışır (ayrı profil).
- **Telefonda, web'de ve LibreOffice olmayan bilgisayarda** belge docx-preview ile çizilir, her sayfa 150 DPI görsel
  olarak PDF'e girer. Yazı seçilemez, aranamaz. Yazı tipleri cihazınkiler (Calibri, Verdana yoksa benzeri);
  satır aralığı Word'e göre ayarlandı (LibreOffice'le aynı sayfada %1 fark). Biraz uzayan sayfa küçültülür,
  sayfa sonu işareti olmayan uzun belge sütun sütun, satır bölünmeden sayfalanır. Symbol ve Wingdings işaretleri
  (≤ ≥ ≠ ± × ÷ π α, ☑ ✓, madde işaretleri) sıradan karakterlere çevrilir. Eski .doc açılmaz (uyarı çıkar).
  **Bilinen sınır:** yüzen metin kutuları (sınav başlığındaki kutu, dikey yazılar) Word'deki yerinde durmaz;
  kullanıcının sınav kâğıdı telefonda 3 sayfa oldu (Word'de 2), sorular doğru sırada ve okunur.
- **Telefonda denendi (2026-11-07, "awPDF Deneme"):** dosya seçicide yalnız .docx seçilebiliyor (.doc soluk),
  sınav kâğıdı 4 sn'den kısa, kompozisyon 1 sn; kaydet ekranı PDF'i yazdı.
- İleride: telefonda metnin seçilebilmesi için sayfaların altına görünmez metin; metin kutularını yerine koymak.

## Sonraki araçlar (önerilen sıra)

1. İşaretleme, not ve kalem — **yapıldı (2026-11-08)**, aşağıda
2. Form doldurma — **yapıldı (2026-11-06)**
3. Sayfa işlemleri: birleştirme, bölme, silme, sıralama, kalıcı döndürme — **yapıldı (2026-11-06)**
4. Görsel ↔ PDF dönüştürme — **yapıldı (2026-11-06)**; küçültme ayrı iş olarak kaldı
5. Taranmış PDF'ler için Türkçe OCR — **yapıldı (2026-11-08)**, aşağıda
6. İmza ve parola koyma — ikisi de **yapıldı (2026-11-08)**, aşağıda

**Kolaydan zora sıra (2026-11-06, kullanıcıya önerildi):** 1. sayfa aralığıyla yazdırma, 2. form doldurma (ilk
kez kaydetme gelir), 3. sayfa işlemleri, 4. görsel ↔ PDF, 5. Word → PDF, 6. işaretleme/not/kalem, 7. imza,
8. PDF küçültme, 9. parola koyma, 10. PDF → Word, 11. Türkçe OCR (dil verisi uygulamaya girer, APK büyür). Hepsi
cihazda çalışır, internet ve yeni izin gerektirmez. Kapalı test sırasında her sürüm tek bir araç getirir ve okuma
akışına dokunmaz. Kullanıcı ilk üçünü istedi (2026-11-06). 6-11 hepsi **2026-11-08'de yapıldı** (aşağıdaki karar).

**Karar (2026-11-08, kullanıcı):** sürüm yükseltmeden önce kalan bütün araçlar eklenir (işaretleme/not/kalem,
imza, küçültme, parola, PDF → Word, OCR). Word → PDF, menü ✕ ve giriş ekranı commit'lenip gönderildi; 0.0.6 araçlar
bitince çıkar. Bu süreçte her biten adım commit + push edilir (kullanıcı izni). **Durum (2026-11-08):** araçların
hepsi yapıldı ve gönderildi; 0.0.6 için sürüm, canlıya alma, AAB ve mağaza metinleri kaldı.

## İşaretleme, not ve kalem (2026-11-08, kullanıcı kararı: bütün araçlar)

**Yapıldı (2026-11-08), sürüm bekliyor.** Araç çubuğunda "İşaretle" (kalem simgesi); altında bir çubuk açılır:
**Kalem** (serbest çizim), **Fosforlu** (metni seçerek ya da sürükleyerek vurgulama), **Metin** (sayfaya dokununca metin
kutusu). Kalem ve metin için siyah, mavi, kırmızı, yeşil; fosforlu için sarı, yeşil, mavi, pembe. Kalem kalınlığı
ince/orta/kalın, yazı küçük/orta/büyük. Geri Al ve Yinele çizgi çizgi çalışır, Seçileni Sil seçilen işareti siler,
**Bitti** (ya da Esc, Android'de geri) okumaya döner. Seçilen bir işaretin rengi ve boyutu da sonradan değişir; işaret
sürüklenerek taşınır.
- pdf.js'in kendi düzenleme katmanı kullanıldı (Firefox'un PDF görüntüleyicisindeki); işaretler PDF'e standart not
  (annotation) olarak yazılır, başka PDF okuyucularda da görünür. Kaydetme yine "Farklı Kaydet": ad "… (işaretli).pdf".
- Yazdırma, görsel olarak kaydetme ve Sayfaları Düzenle işaretleri taşır. Sekme değiştirip dönünce işaretler yerinde
  durur. Kaydedilmemiş işaret varken kapatırken sorulur.
- Kalem veya fosforlu açıkken tek sayfa görünümünde parmakla yana çekmek sayfa çevirmez, çizer; iki parmakla
  yakınlaştırma çalışır.
- Telefonda çubuk iki satır, yalnız simgeler.
- **Denenecek:** tahtada gerçek kalem ve parmakla çizim (ETAP), telefonda parmakla çizim.
- İleride (istenirse): silgi (şimdilik seçip silme), şekiller (ok, dikdörtgen), yapışkan not (yorum).

## İmza (2026-11-08, kullanıcı kararı: bütün araçlar)

**Yapıldı (2026-11-08), sürüm bekliyor.** "İşaretle" çubuğunda "İmza" (araç çubuğu dizüstü ekranında dolu olduğu
için ayrı düğmesi yok; saklanmış imza yoksa doğrudan yeni imza penceresi açılır). Yeni imza
penceresinde üç yol: **Çiz** (parmak, tahta kalemi, fare), **Yaz** (ad el yazısına benzer bir yazı tipiyle; cihazda
yoksa eğik yazı), **Görsel** (beyaz kâğıttaki imzanın fotoğrafı; imza çizgilere çevrilir, zemin alınmaz). İmza
sayfaya resim olarak değil çizgi olarak konur: keskin kalır, dosyayı büyütmez. Konan imza taşınır, köşesinden
boyutlandırılır, silinir.
- "Bu cihazda sakla" (varsayılan açık): imza yalnız bu cihazda (tarayıcının yerel deposu) durur, en çok 5;
  çubukta küçük resmiyle görünür. Düğmeye dokununca sayfanın ortasına, imza kipinde sayfada bir yere dokununca
  oraya konur. Saklanan imzalar "Yeni İmza" penceresinden silinir.
- PDF'e pdf.js'in imza biçimiyle yazılır (çizgi görünümlü damga notu); bu bir **elektronik imza değildir**
  (sertifikalı, e-İmza gibi doğrulanan imza ayrı ve büyük bir iş).
- **Denenecek:** tahtada ve telefonda parmakla imza.

## Türkçe yazı tanıma (OCR) (2026-11-08, kullanıcı kararı: bütün araçlar)

**Yapıldı (2026-11-08), sürüm bekliyor.** "Metni Tanı (OCR)" (dizüstünde ☰ menüsünde): taranmış (yalnız resim olan)
sayfaların yazısı Türkçe tanınır, sayfanın üstüne görünmez bir metin katmanı konur. Kopya "… (metinli).pdf" olarak
kaydedilir ve açılır: içinde arama yapılır, yazı seçilip kopyalanır. Zaten yazısı olan sayfalara dokunulmaz.
- Her şey cihazda: tesseract.js ve Türkçe model uygulamanın içinde, internet gerekmez, sayfa hiçbir yere gitmez
  (gizlilik metni ve Play beyanı değişmez). Test: "Işık", "gölge", "çalışması", "Öğrenciler", "şimdi", "Ağaçların"
  doğru tanınıyor; A4 sayfa bilgisayarda ~5-10 sn.
- **Uygulama yaklaşık 6 MB büyüdü** (tanıma çekirdeği 4 MB, Türkçe model 2 MB); web sitesinde bu dosyalar yalnız OCR
  kullanılınca indirilir. Çok eski WebView'larda (Chrome 91'den önce, 2021) "desteklemiyor" denir.
- **Denenecek:** telefonda gerçek taranmış belgeyle (süre, bellek); tahtada.
- İleride (istenirse): PDF → Word'de taranmış sayfanın yazısını da tanımak.

## PDF → Word (2026-11-08, kullanıcı kararı: bütün araçlar)

**Yapıldı (2026-11-08), sürüm bekliyor.** "Word'e Dönüştür" (dizüstünde ☰ menüsünde): belge cihazda Word'e
(.docx) çevrilir, "Farklı Kaydet" ile "<ad>.docx". 2026-11-04'te kararlaştırılan 1. adım (otomatik dönüştürücü):
- Yazı düzenlenebilir metin olur: satırlar paragraflara birleşir (satır sonunda tireyle bölünmüş kelime birleşir),
  kalın, eğik, altı çizili, punto, yazı tipi (LiberationSerif → Times New Roman gibi), üs ve alt simge, ortalama /
  sağa / iki yana yaslama, ilk satır girintisi. İki sütunlu sayfa Word'de iki sütun olur; üstteki başlık ve alttaki
  yazılar boydan boya kalır.
- Fotoğraf, şekil, tablo, formül (MathType, MathMagic, Symbol yazı tipleri) ve eğik yazılar sayfadan kesilip resim
  olarak aynı yere konur (144 DPI). Sayfa numaraları alınmaz (Word kendi numaralar). Her sayfa Word'de ayrı sayfa,
  boyutu ve kenar boşlukları PDF'teki gibi.
- Kullanıcının dosyalarıyla denendi (yalnız yerelde, LibreOffice çıktısı PDF'ler): kompozisyon neredeyse aynı
  (başlık, 3 paragraf, sağa yaslı imza), sınav kâğıdı 2 sayfa ve 2 sütun (sorular resim olduğu için resim kaldı).
  Süre 2-6 sn.
- **Bilinmeyen:** MathMagic formüllü 410 sayfalık kitap (dosya artık bilgisayarda yok); düzenlenebilir tablo ve
  taranmış sayfalar (OCR) bu adımın dışında. 2. adım (düzeltme ekranı) gerçek kullanımdan sonra kararlaştırılır.
- Yazı rengi şimdilik alınmıyor (hepsi siyah); işaretleme notları yalnız resim olan yerlerde görünür.

## Parola koyma (2026-11-08, kullanıcı kararı: bütün araçlar)

**Yapıldı (2026-11-08), sürüm bekliyor.** "Parola Koy" (dizüstünde ☰ menüsünde): parola iki kez yazılır (en az 4
karakter, "Parolayı göster" seçeneği), kopya "… (parolalı).pdf" olarak kaydedilir; açık belge değişmez. Belge
parolalıysa pencere "Parolayı değiştir" olur: yeni parola ya da **parolasız kaydet** ("… (parolasız).pdf").
- Şifreleme AES-256 (PDF 2.0'ın en güçlü yöntemi; Adobe Reader, tarayıcılar, telefonlar açar). Türkçe harfli
  parola olur. Parola yalnız belgeyi açmayı korur; yazdırma/kopyalama yasağı konmaz (okuyucuların çoğu zaten
  saymaz).
- pdf.js ve bilgisayardaki poppler (`pdfinfo`) ile doğrulandı: parolasız açılmıyor, parolayla açılıyor.
- Parolalı belgeden yapılan kopyada (parola değiştirme/kaldırma, küçültme) pdf.js'in sayfa kopyalama yolu
  kullanılıyor; içindekiler korunuyor (test). Açılırken parola sormayan ama kısıtlı (şifreli) kitaplar da bu yoldan
  geçer.

## PDF küçültme (2026-11-08, kullanıcı kararı: bütün araçlar)

**Yapıldı (2026-11-08), sürüm bekliyor.** "PDF'i Küçült" (dizüstü ekranında ☰ menüsünde, tahtada satırda): Az (baskı
kalitesi), Orta (ekran, e-posta), Çok (en küçük). Belgedeki fotoğraf ve taranmış sayfa görselleri küçültülüp JPEG
olarak yeniden yazılır; yazılar, yazı tipleri, içindekiler ve formlar olduğu gibi kalır, yazı seçilir ve aranır.
Önce eski ve yeni boyut gösterilir, sonra "Farklı Kaydet" ("… (küçültülmüş).pdf"); açık belge değişmez.
İşaretler ve doldurulmuş alanlar küçük kopyaya girer.
- Kullanıcının dosyalarında denendi (yalnız yerelde): sınav kâğıdı 543 → 367 KB (%32, 1 sn), kompozisyon
  158 → 112 KB.
- Parolalı belgenin küçük kopyası **parolasız** olur (kullanılan kütüphane parola yazamaz); parola koyma aracı
  gelince küçük kopyaya yeniden parola konabilir.
- Dokunulmayan görseller: CMYK, 16 bit, maskeli, JBIG2/JPEG 2000 (taranmış siyah-beyaz belgeler çoğunlukla
  JBIG2/CCITT'tir, onlar zaten küçüktür). Büyük kitapla (70 MB) denenmedi: dosya artık bilgisayarda yok.

## Görsel ↔ PDF (2026-11-06, kullanıcı isteği)

**Yapıldı (2026-11-06), 0.0.5'te.** Telefonda denendi.

- **Görsellerden PDF** (araç çubuğu ve ilk ekrandaki düğme; pencereye görsel bırakmak da olur): sayfa boyutu
  sorulur (A4 kenar boşluklu, A4 kenarsız, görselin kendi boyutunda). Geniş görselde A4 yan döner. Oluşan PDF
  "Sayfaları Düzenle" ekranında açılır; orada sıralanır, döndürülür, silinir, sonra kaydedilir; kaydetmeden
  çıkmak sorulur. Telefonun yan kaydedip EXIF ile "dik" işaretlediği fotoğraf dik sayfa olur. Görseller
  JPEG olarak, en uzun kenarı 3508 piksel (A4, 300 DPI) olacak kadar küçültülerek girer. Okunamayan görsel
  (ör. HEIC) adıyla bildirilir.
- **Düzenleyicide "PDF / Görsel Ekle":** var olan bir PDF'e fotoğraf da eklenir.
- **Görsel Olarak Kaydet:** bu sayfa, tüm sayfalar ya da aralık; PNG ya da JPG; 150 ya da 300 DPI. Tek sayfa
  görsel dosyası, birden çok sayfa tek ZIP olur (telefonun kaydet ekranı tek dosya alır). Form alanlarının
  doldurulmuş hâli görsele çıkar.
- **Bölgeyi Görsel Al:** belgenin üstüne bir katman açılır, parmakla ya da fareyle dikdörtgen çizilir; o bölüm
  300 DPI görsel olur, önizlemeyle Kaydet, Kopyala (tarayıcı izin verirse) ve Android'de Paylaş (WhatsApp'a
  soru göndermek için) sunulur. Bölge almak Esc, Vazgeç ya da geri düğmesiyle biter; kaydırmak için önce
  kapatılır. Görünümün döndürmesi görsele de uygulanır.
- **Telefonda denendi (2026-11-06, Xiaomi, "awPDF Deneme" kopyası):** Android'in fotoğraf seçicisi açılıyor
  (izin istemiyor), çoklu seçim çalışıyor; A4 sayfalar doğru; kaydet ekranı PDF, PNG ve ZIP'i yazıyor;
  bölgeyi paylaşınca PNG olarak paylaşma ekranı açılıyor (WhatsApp listede; gönderilmedi); Kopyala
  "kopyalandı" diyor (başka uygulamaya yapıştırmak denenmedi). Bulunup düzeltilenler: fotoğraf seçicinin
  verdiği adlar numara olduğu için PDF "Görseller <tarih>.pdf" adını alıyor; bölge çevrilirken "Bölge
  hazırlanıyor…" yazıyor.
- **WebView'de `toBlob` yavaş (2026-11-06, telefonda ölçüldü):** `canvas.toBlob` PNG ve JPEG'i boş zamana
  bırakıyor, her sayfa ~4 sn bekliyordu (WebP 0,5 sn); `toDataURL` 0,1-0,2 sn. Artık her yerde `toDataURL`
  (`app/images.ts` `canvasBytes`): 5 sayfayı görsele çevirmek 17 sn'den 0,8 sn'ye indi. Android'de yazdırma
  hazırlığı da aynı yoldan geçtiği için o da hızlandı.

## Sayfa aralığıyla yazdırma, form doldurma, sayfa işlemleri (2026-11-06, kullanıcı isteği)

**Yapıldı (2026-11-06), 0.0.5'te.**

- **Yazdırma:** "Yazdır" önce sorar: tüm sayfalar, bu sayfa ya da "1-5, 8, 11-" gibi bir aralık (`core/page-range.ts`).
  Okunamayan aralıkta pencere açık kalır, nedenini söyler. Doldurulmuş form alanları kâğıda çıkar. 410
  sayfalık kitabın birkaç sayfası artık bütün kitabı hazırlamadan yazdırılır.
- **Form doldurma:** pdf.js alanları zaten çiziyordu; eklenen "Farklı Kaydet" (ctrl+s) doldurulmuş kopyayı
  yeni bir dosyaya yazar ("ad (doldurulmuş).pdf"). Kaydedilmemiş değişikliği olan sekmenin adında nokta çıkar;
  kapatırken (✕, Belgeyi Kapat, geri düğmesi, telefonda yeni belge açma) "Kaydet / Kaydetmeden kapat /
  Vazgeç" sorulur; pencereyi kapatırken tarayıcı ve Electron da sorar. Alana yazılan harfler kısayol olmaz;
  tahtada ekran klavyesi çok satırlı alanlarda da açılır, onay kutusunda açılmaz.
- **Sayfaları Düzenle:** tam ekran sayfa kartları. Dokununca seçilir; Sola/Sağa Döndür, Sola/Sağa Taşı, Sil,
  PDF Ekle (birleştirme), Seçilenleri Kaydet (bölme), Kaydet. Fareyle sürükleyip bırakma; parmakla bir an
  basılı tutup sürükleme. Kaydedilen yeni dosya açılır (masaüstünde yeni sekme, telefonda belgenin yerine).
  Değişiklik varken çıkmak (Kapat, Esc, geri düğmesi) sorulur.
- **Kaydetme:** her zaman yeni dosya, açık dosyanın üzerine yazılmaz. Web'de Chromium sorar, ötekilerde
  İndirilenler'e iner; Electron kendi kaydet penceresini açar, açık bir dosya seçilirse reddeder; Android
  sistemin "kaydet" ekranını açar (izin gerekmez).
- **Parola:** pdf.js'in kuralı: yalnız açık belgenin sayfaları kaydedilirse aynı parola kalır; başka PDF
  eklenince yeni dosya parolasız olur (düzenleyici bunu parolalı belgede yazar). Parolalı ek dosya parolası
  sorularak eklenir.
- **Telefonda denendi (2026-11-06):** kaydet ekranı, parmakla basılı tutup sürükleme, form doldurup geri
  düğmesinde "Kaydet" ile kaydetme (değerler dosyada doğru), sayfa aralığı. **Elle bakılacak:** Electron'un
  kaydet penceresi ve pencereyi kapatırken sorusu.

## Menü düğmesi açıkken ✕ olsun (2026-11-06, kullanıcı isteği)

**Yapıldı (2026-11-07), sürüm bekliyor.** Araç çubuğundaki ☰ düğmesi menü açıkken ✕'e dönüşsün; menü kapanınca (✕'e
dokunmak, dışarıya dokunmak, Esc, geri düğmesi, bir madde seçmek) yeniden ☰ olsun. Düğmenin adı da
"Menüyü Aç" / "Menüyü Kapat" olarak değişsin.

## Giriş ekranında yalnız logo (2026-11-08, kullanıcı isteği)

**Yapıldı (2026-11-08), 0.0.6'da.** İlk ekranda logonun altındaki "awPDF" yazısı kaldırıldı; logoda ad
zaten yazıyor. Ekran okuyucular adı logonun alt metninden ("awPDF") okur.

## İlk ekranda dönüştürme düğmeleri (2026-11-08, kullanıcı isteği; sonraki sürüm)

**Yapıldı (2026-11-08), sürüm bekliyor.** Kullanıcı öneriyi onayladı: düğmeler PDF Aç, PDF → Word, Word → PDF,
Görsel → PDF; ilk ekrandan PDF → Word seçilen PDF'i açar ve dönüştürür. Seçiciden vazgeçilirse bekleyen dönüştürme
3 sn içinde düşer (sonra açılan PDF dönüştürülmez). Araç çubuğundaki adlar değişmedi.


Kullanıcı: ilk ekranda Word'e dönüştürme düğmesi de olsun; düğmeler "PDF Aç", "PDF → Word", "Word → PDF" biçiminde.
Görsellerden PDF için kısa bir ad bulamadı.
- **Öneri (Claude):** sıra PDF Aç (ana düğme), **PDF → Word**, **Word → PDF**, **Görsel → PDF** ("görsel" uygulamanın
  öbür yerlerinde de kullanılıyor: "Görsel Olarak Kaydet"; "Fotoğraf" taranmış sayfa ve ekran görüntüsü için dar).
- İlk ekranda PDF → Word: önce PDF seçilir, belge açılır, sonra dönüştürülüp .docx kaydedilir (kullanıcı neyi
  dönüştürdüğünü görür; parolalı PDF'te parola sorulmuş olur).
- Ekran okuyucu için düğmelere açık ad ("PDF'i Word'e dönüştür" gibi); "→" "sağa ok" diye okunur.
- İsteğe bağlı: araç çubuğundaki adlar da aynı kalıba ("Word'e Dönüştür" → "PDF → Word" gibi).

## Araç çubuğunda Tam Ekran ve Belgeyi Kapat'ın yeri (2026-11-09, kullanıcı isteği; 2026-12-13'te gruplamayla uygulandı)

- **Tam Ekran** düğmesi **Ara**'nın hemen önüne gelsin (şimdi Sunum'dan sonra, sırada 17.).
- **Belgeyi Kapat** en sona gelsin (şimdi Paylaş'tan sonra; arkasında Küçült, Parola, PDF → Word, Yazı Tanıma,
  Sayfaya Git ve Sonraki Sekme var).
- Sıra `src/tools/index.ts`'teki `TOOLS` dizisinde. Dikkat: satır dolunca düğmeler sondan başlayarak ☰ menüsüne
  geçer; Belgeyi Kapat sonda olunca dar ekranda (dizüstü, telefon) menüye ilk o geçer. Kapatma bir sekmede
  ayrıca sekme çubuğundaki ✕ ile de yapılabilir. Uygularken `tests/toolbar.spec.ts`'teki sıra ve sığma
  denetimleri güncellenir.

## Telefon testi: 0.0.6 araçları (2026-11-08, "awPDF Deneme", Xiaomi, Android 13)

Gerçek parmak dokunuşuyla (adb) ve kullanıcının telefonundaki dosyalarla denendi:
- **Çalışanlar:** ilk ekranın dört düğmesi; ilk ekrandan PDF → Word (kompozisyon 6 sn, 41 sayfalık 3,9 MB'lık
  kitapçık 35 sn, bellek ~320 MB); Word → PDF (4 sn); Görsel → PDF (Google Fotoğraflar seçicisi); kalem, geri al /
  yinele (çubuk kapanıp açılınca da); imza (parmakla çizme, saklama, dokunarak yerleştirme, sürükleyerek taşıma);
  küçültme (3,3 MB → 150 KB, 2 sn); parola (telefon klavyesiyle; dosya AES-256, poppler açıyor); OCR (taranmış
  sayfa 16 sn, Türkçe harfler doğru, kopyada arama buluyor); Android'in kaydetme ekranı.
- **Bulunan ve düzeltilen hatalar** (hepsi telefonda yeniden denendi):
  1. Metin kipinde dokunulan yerde metin kutusu açılmıyordu: klavye açılınca görünüm "genişliğe sığdır"a yeniden
     ayarlanıyor, odağı kaybeden boş kutuyu pdf.js siliyordu. Artık yalnız genişlik değişince yeniden sığdırılır.
  2. Fosforlu kalem parmakla yazının üstünden geçince boyamıyordu (dokunuş metin seçimine gidiyordu). Dokunmatik
     ekranlarda artık parmağın geçtiği yer boyanır (serbest vurgu); farede metin seçerek vurgulama sürer.
  3. Seçili bir işaret varken imza eklenince çubuk "Fosforlu"ya geçiyordu (pencere kapanınca odak işarete dönüyordu).
  4. OCR telefonda "hazırlanıyor"da takılıyordu: Android paketi `.gz` dosyalarını açıp uzantıyı siliyor; Türkçe
     model artık hangisi varsa ondan okunur. Tanıma 60 sn'de başlamazsa hata söylenir, beklemez.
  5. Yatay tutulan telefonda ilk ekran sığmıyordu: kısa ekranda logo ve aralıklar küçülür.
  6. Vurgunun renk/sil düğmeleri dar ekranda sol kenardan taşıyordu: taşan düğmeler işaretin kenarına alınır.
- **PDF → Word, tasarım ağırlıklı belgeler** (kullanıcı kararı 2026-11-08: "otomatik seçsin"): broşür, kapak gibi
  sayfalar (arka plan resmi, yazının yanında büyük resimler ya da çoğu yaygın olmayan yazı tipinde) artık
  "düzen korunarak" yazılır: yazı sayfadaki yerinde metin kutularında (Word çerçevesi), resimler ve arka plan
  (yazısız çizilmiş) yerinde; yazı rengi sayfadan okunur. Yaygın olmayan yazı tipi yerine Arial / Times New Roman
  konur ve yazı yerine sığacak kadar küçültülür. Düz belgeler (kompozisyon, sınav) eskisi gibi paragraf olur.
  Deneme: 41 sayfalık spor kitapçığı 75 yerine 49 sayfa (LibreOffice ile bakıldı; çoğu sayfa aslının aynı, bazı
  sayfalardan sonra LibreOffice boş sayfa açıyor; Word'de bakılmalı). Kapaktaki dar ve büyük başlık hâlâ tam
  sığmıyor (yazısı çizim olarak gelen başlık resmin içinde kalıyor).
- İlk ekrandaki oklar kalın çizimli ok oldu (kullanıcı isteği, 2026-11-08).
- Tahtada (Pardus ETAP) henüz denenmedi.

## Denenmesi gerekenler

- **Menünün altındaki bağlantı (2026-11-04, testçi bildirdi; 2026-11-06 düzeltildi, 0.0.5'te):** içindekiler
  sayfası açıkken ☰ menüsündeki bir maddeye dokununca madde değil, altındaki PDF bağlantısı çalışıyordu (video:
  menüden Yakınlaştır seçilince sayfa 27-28'e atladı). Neden: pdf.js her bağlantıya ve form alanına artan bir
  z-index veriyor (o belgede 64'e kadar); belge alanı bunları içine almadığı için saydam bağlantılar menünün
  (z-index 20) üstüne çıkıyordu. Yalnız Yakınlaştır değil, menünün bütün maddeleri, dar ekranda belgenin üstüne
  açılan sayfa paneli ve sunumdan çıkış düğmesi de etkileniyordu; bağlantı sayısı çok olan sayfalarda olur.
  Düzeltme: `.document-area { isolation: isolate }`. Test: `toolbar.spec.ts` "belgedeki bağlantılar…" (düzeltme
  olmadan düşüyor). Telefonda testçinin PDF'iyle denendi: bağlantının üstündeki menü maddesi çalışıyor.

- **Arama vurgusu (2026-11-03, düzeltildi):** vurgu sözcüğün sağına ve altına kayıyordu, telefonda çok
  belirgindi. Asıl neden bizim stilimizdi: `* { box-sizing: border-box }` pdf.js'in sayfasına da uyuyor,
  çizim kenarlığın içine sığmak için küçülüyor, metin katmanı tam boyda kalıyordu (telefonda %5). Artık
  pdf.js'in sayfası `content-box`; test: "işaretin oturduğu metin katmanı…". Kalan küçük fark pdf.js'in:
  satırı tarayıcının yedek yazı tipiyle ölçüp genişliğe uyduruyor, satır ortasında vurgu biraz kayabilir.
- **Sistem çubuklarının rengi (2026-11-04, düzeltildi, 0.0.4):** derleme açık temanın rengini `#ffffff` yerine
  `#fff` yazıyor, Android `Color.parseColor` bunu okumuyordu; 0.0.3'te koyu temadan açık temaya dönünce çubuklar
  koyu kalmış olmalı (telefonda bakılmalı). Renk artık altı haneli gönderiliyor; derlenmiş sürümün testi
  (`TEST_PREVIEW=1`) bunu yakaladı.
- **Telefon testi (2026-11-03, Android 13, Xiaomi):** izinsiz açılış, "Birlikte aç", sistemin dosya
  seçicisi, dış bağlantı (onaydan sonra tarayıcı) ve iç bağlantı, Türkçe arama, geri düğmesi, sayfa paneli,
  parolalı PDF, 410 sayfalık kitap (2 sn'de açılıyor, kaldığı sayfa hatırlanıyor), yazdırma, paylaşma,
  sunum, koyu tema denendi, çalışıyor. Düzeltilenler: sunumda dik ekranda sayfa üste yapışıyordu (artık
  dikeyde ortada); koyu temada durum ve gezinme çubukları beyaz kalıyordu (artık araç çubuğunun rengini
  alıyor, telefon çevrilince de).
- **İzlenecek (2026-11-03):** kitap ilk açılışta bir kez kendiliğinden 2. sayfaya geçti, sayfa turuncu
  odak çerçevesiyle göründü; üç denemede tekrarlanmadı.
- **Sunumda kamera deliği (2026-11-03):** tam ekranda Android içeriği kamera deliğinin şeridine taşırmıyor;
  sayfa web görünümünde ortada, ekranın tamamına göre durum çubuğu yüksekliğinin yarısı kadar aşağıda.
  İstenirse `layoutInDisplayCutoutMode` ile yalnız sunumda şerit de kullanılabilir.

- **Android:** büyük dosyayı dosya seçiciden okumak yavaş olabilir; gerekirse yerel okuma eklenir
  (`PdfFile.read`). Yazdırma, paylaşma, tam ekran ve "Birlikte aç" kullanıcının telefonunda denendi, sorun görülmedi
  (2026-11-02). Geri düğmesi denenmeli.
- **200 MB eşiği:** tahta ve düşük güçlü tablet testlerinden sonra gözden geçirilir; gerekirse
  platforma göre ayrılır.
- **Son dosyalar:** Android'de "Birlikte aç" ile gelen dosyaların çoğu listeden yeniden açılamaz (izin o
  ziyaretle bitiyor), dosya yeniden seçilir; kendi seçicisinden açılanlar açılır. Cihazda denenmeli.
- **Birlikte aç (masaüstü):** Linux ve Windows'ta dosya yöneticisinden denenmeli; Windows varsayılan
  uygulamayı değiştirmez, kullanıcı "Birlikte aç" listesinden seçer.
- **Tahta:** sunum modu ve ekran klavyesi (ETA Klavye, Onboard) gerçek tahtada denenmeli; burada klavye
  servisi sahte komutlarla sınandı.
- **Uzun kitap yazdırma:** 410 sayfalık 70 MB'lık kitabın tamamı (2026-11-02, Electron) yaklaşık 1 dakikada
  hazırlanıyor, bellek 1,9 GB'a çıkıyor. Öneri: sayfa aralığı seçerek yazdırma.
- **Masaüstü yazdırma:** sistem yazdırma penceresi otomatik testle denenemiyor; elle bakılmalı.
- **Eski tabletler:** en eski WebView'da açılış ve bellek kullanımı.

## Ortak araç çubuğu stili (2026-11-10, kullanıcı isteği; awCELL, awPDF, drAW, drAW2D, drAW3D; awPDF'te 2026-12-13'te uygulandı)

Kullanıcı: "Bu menü sistemini awPDF ve drAW kardeşlerde de uygulayabileceğimiz bir şey olmalı. Aynı stile çekebilmek
için." awCELL'de araç çubuğu 39 düğmeden 13 düğmeye indirilirken kararlaştırıldı.

**Ortak kurallar** (beş projenin yol haritasında aynı; birinde değişirse ötekiler de güncellenir; ayrıntılı not ve
gerekçeler `awCELL/docs/yol-haritasi.md`'de):

1. **Taşma menüsü ☰ / ✕:** Sığmayan düğmeler sondan başlayarak ☰ menüsüne geçer; açıkken düğme ✕ olur ("Menüyü Aç" /
   "Menüyü Kapat"). "⋯" ve kaydırma okları kullanılmaz; pencere boyutu değişince yeniden hesaplanır. Örnek: awPDF
   `src/ui/toolbar.ts` (`mountOverflowMenu`).
2. **Kapanma:** ✕, dışarıya dokunma, Esc, Android geri düğmesi, menüden bir iş seçme (art arda seçim yapılan gruplar
   hariç).
3. **Gruplar:** Çubukta grup başına tek düğme ve ▾; tıklayınca açılır, üstüne gelince değil; aynı anda tek pencere.
4. **Son kullanılan:** Grup düğmesi son seçilen aracı/işi gösterir (drAW2D'deki gibi).
5. **Durum gösterimi:** Grubun içindeki etkin seçim grup düğmesinden de anlaşılır.
6. **☰ menüsünün içi:** Grup başlıkları simge ve etiketle görünür, yerinde (akordeon gibi) açılır, aynı anda tek grup
   açık. Herkesin tanıdığı simgeler grup içinde yalnız simge olarak yan yana; yanlış anlaşılabilecekler simge ve
   etiketle. Tek düğmeler simge ve etiketle, doğrudan iş yapar. Gerekçe: dokunmatikte ipucu (`title`) çıkmaz.
7. Dokunma alanları çubukta ve menüde aynı büyüklükte kalır.

Ortak kod paketi yok; her proje kendi kopyasını yazar, davranış aynı tutulur. Önce awCELL'de uygulanacak; bu proje
sonra, kullanıcı onayıyla.

**awPDF'e uyarlama (öneri, açık sorular):**
- ☰ / ✕ menüsü zaten var (2026-11-07). Eksik olan gruplar: çubukta 33 araç tek tek duruyor.
- Önerilen gruplar: **Yakınlaştırma ▾** (Uzaklaştır, Yakınlaştır, Genişliğe / Yüksekliğe / Sayfaya Sığdır),
  **Görünüm ▾** (Tek Sayfa, İki Sayfa, Döndür, Sunum Modu, Tam Ekran, Koyu Tema), **Dönüştür ▾** (Görsellerden PDF,
  Word → PDF, PDF → Word, Görsel Olarak Kaydet, Bölgeyi Görsel Al, Metni Tanı), **Belge ▾** (Sayfaları Düzenle,
  Küçült, Parola Koy, Farklı Kaydet, Yazdır, Paylaş). Tek kalacaklar: PDF Aç, Sayfa Paneli, Önceki / Sonraki Sayfa,
  Metinde Ara, İşaretle, Son Dosyalar, Belgeyi Kapat.
- Gruplanırsa 2026-11-09'daki "Tam Ekran ve Belgeyi Kapat'ın yeri" notu yeniden düşünülür (Tam Ekran Görünüm grubuna
  girer). `tests/toolbar.spec.ts`'teki sıra ve sığma denetimleri güncellenir.

## Hakkında penceresi (2026-11-10, kullanıcı kararı; awPDF'te uygulandı)

Kullanıcı: "Hakkında yardım gibi ayrı pencerede açılsa nasıl olur?" → "tamam öyle yapalım. Diğer kardeşlere de bunu not et
(özellikle hakkında kısmı hepsinde olmalı)." Aile kuralı: drAW, drAW2D, drAW3D, awPDF ve awCELL'in **hepsinde** Hakkında olur.

- **Ayrı küçük pencere:** uygulamanın yardım/diyalog pencereleriyle aynı görünüş (başlık şeridi, ×). Kapanma: ×, dışarıya
  dokunma, Esc, Android geri tuşu.
- **İçerik:** uygulamanın simgesi, adı ve sürümü (`package.json`'dan otomatik), bir satırlık açıklama; mADEMatik Solutions ve
  madematik.com bağlantısı; indirme bağlantısı madematik.com'daki proje sayfasının indirme bölümüne (`https://madematik.com/projelerim/awpdf#indirmeler`; kullanıcı kararı 2026-11-10); lisans MIT; "İletişim: ademvarol@madematik.com" (seçilebilir düz yazı; e-posta bağlantıları tahtada ve telefonda çoğu zaman bir şey açmaz).
- **Bağlantılar** sistemin tarayıcısında açılır (Electron: `shell.openExternal`; Android: uygulamanın içinde değil, tarayıcıda).
- **Yer:** Dosya menüsünün en altı (drAW2D kararı); Yardım da hem çubukta hem Dosya menüsünde kalır.
- **awPDF'e uyarlama (öneri):** Hakkında, ☰ ("Diğer Araçlar") menüsünün en altına girer ya da varsa Dosya menüsünün
  sonuna; gizlilik politikası bağlantısı (`gizlilik.html`) da Hakkında penceresine eklenir.
- **Uygulandı (2026-11-10, kullanıcı isteği: "üç çizgidekilerin en sonuna"):** `aboutTool` (`inMenu: true`) ☰ menüsünün hep en
  sonunda; bu yüzden ☰ geniş ekranda da görünür (içinde yalnız Hakkında). Ayrı küçük pencere (`#aboutDialog`): simge, awPDF ve
  sürüm (`package.json`'dan, `__APP_VERSION__`), "PDF görüntüleyici ve araçları", mADEMatik Solutions / madematik.com,
  İndir → madematik.com/projelerim/awpdf#indirmeler, Lisans MIT, Gizlilik politikası, İletişim (seçilebilir yazı). Bağlantılar
  platformun `openExternal`'ıyla açılır. Kapanma: ×, Esc, dışarıya tıklama, Android geri tuşu. Test: `tests/about.spec.ts`.

## Yayın 0.0.8 (2026-11-10, kullanıcı izniyle)

GitHub sürümü v0.0.8 ve madematik.com/awPDF canlıda; içinde Hakkında penceresi. Play için imzalı AAB ve sürüm notu masaüstünde (`awPDF-0.0.8-android.aab`, `awPDF-0.0.8-surum-notu.txt`); bu oturumda tarayıcı aracı olmadığı için Play Console'a yüklemeyi kullanıcı yaptı (kapalı test → Yeni sürüm oluştur; 2026-11-11, kullanıcı: "play console işleri de tamam").

## Android'de yazdırma boş sayfa çıkarıyordu (2026-11-12, kullanıcının bildirimi; düzeltildi, 0.0.9)

**Sorun:** Telefonda (Xiaomi, Android 13, Varsayılan Yazdırma Hizmeti, HP Smart Tank 510) önizleme dolu görünüyor,
kâğıt boş çıkıyordu. Telefonun yazdırma kayıtlarında yazıcıya giden işler 778 baytlık boş PDF'ti.
**Neden:** awPDF hazırladığı sayfa görsellerini `afterprint`'te siliyordu. Android'in WebView'i bu olayı önizleme
geçişinden sonra da gönderiyor; yazdırma servisi "Yazdır"a basınca sayfayı yeniden okuyunca boş buluyordu.
**Düzeltme:** Android'de görseller bir sonraki yazdırmaya kadar kalır (`Platform.printReadsLater`); bilgisayar ve
web aynı. Test: `tests/android.spec.ts`. "awPDF Deneme" ile aynı belge (10 sayfa) 1-2, 3-4, 5-6, 7-9, 10 olarak
renkli yazdırıldı, hepsi doğru çıktı.
**Telefon tarafı (awPDF dışı):** Bir iş Android'in kuyruğunda takıldı, ardından gelen iş "Yazdırma hizmeti etkin
değil" diye düştü. Yazdırma kuyruğu ve hizmeti yeniden başlatılınca (`am force-stop com.android.printspooler`,
`com.android.bips`) düzeldi. Yeniden olursa: Ayarlar → Yazdırma → takılan işi iptal et, olmazsa telefonu yeniden başlat.

## Yayın 0.0.9 (2026-11-12, kullanıcı onayıyla)

Android yazdırma düzeltmesi. GitHub sürümü v0.0.9 (dört paket) ve madematik.com/awPDF canlıda. Play için imzalı AAB ve
sürüm notu masaüstünde (`awPDF-0.0.9-android.aab`, `awPDF-0.0.9-surum-notu.txt`); kullanıcı 2026-11-12'de Play Console'a (kapalı test) yükleyip incelemeye gönderdi. Kullanıcının USB belleğindeki Linux `.deb`'i de 0.0.9 yapıldı.

## Kaydedilmemiş değişiklikler penceresi her yerde aynı (2026-11-18, kullanıcı isteği)

Kullanıcı: "kaydedilmemiş değişiklikler var ekranı hepsinde farklı farklı sanırım. bütün hepsinde awCELL deki gibi çıksın bu ekran", "sadece Kaydetme butonu hafif kırmızı olsun" (kırmızımsı). awCELL, awDOC ve awPDF'te uygulandı (drAW ailesinde bu pencere yok, otomatik kaydederler):

- Pencere awCELL'deki gibi küçük ve sade: başlık "Kaydedilmemiş değişiklikler", ileti `"<ad>" içinde kaydedilmemiş değişiklikler var.`, tek satırda **Vazgeç · Kaydetme · Kaydet** (Kaydet uygulamanın ana rengiyle, Kaydetme açık kırmızı; telefonda da tek satır).
- Masaüstünde (Electron) pencere kapatılırken artık sistemin kendi soru kutusu değil, uygulamanın bu penceresi çıkar (`will-prevent-unload` → `window:close-requested`; sayfa sorar, sonra `window:close-now`). awPDF'te kapanışta Kaydet seçeneği de böylece geldi; birden çok kaydedilmemiş sekme varsa her biri sırayla gösterilip sorulur.
- Tarayıcıda sekme/pencere kapatılırken tarayıcının kendi uyarısı çıkar; o değiştirilemez.

## Yayın 0.0.10 (2026-11-18, kullanıcı isteği)

Kullanıcı: "değişen uygulamaların hepsini github a gönder, yeni versiyon yayınla, play consola da yeni sürümle yükle." GitHub sürümü v0.0.10 (apk, deb, AppImage, exe; imza 84:F7:8D:F0… denetlendi). Play için imzalı AAB ve sürüm notu `~/Belgeler/Play/awPDF/0.0.10/`; bu oturumda tarayıcı aracı olmadığı için Play Console'a yüklemeyi kullanıcı yapar. Site indirme kayıtları için SQL: `~/Masaüstü/madematik_indirmeler_2026-11-18.sql` (yerel veritabanında iki kez denendi). Web sürümü madematik.com'a bu yayınla yüklenmedi; kullanıcıya soruldu.

## Yayın 0.0.11 (2026-11-18, kullanıcı isteği)

Kullanıcı: "bütün değişiklikler bittikten sonra değişenlerin hepsini playde ve githubda yeni sürüme geçirelim." İçinde
masaüstü düzeltmesi: Vazgeç'ten hemen sonra ✕ yeniden sorar (awDOC'taki düzeltme taşındı). GitHub sürümü v0.0.11; Play için
imzalı AAB ve sürüm notu `~/Belgeler/Play/awPDF/0.0.11/` (aynı günün önceki sürümünün yerine yüklenir; tarayıcı aracı yoktu,
yüklemeyi kullanıcı yapar). Site SQL'i: `~/Masaüstü/madematik_projelerim_2026-11-18.sql` (awDOC proje sayfası dahil,
yerelde iki kez denendi). Web sürümü bu küçük masaüstü düzeltmesi için yeniden yüklenmedi.

## Araç çubuğu grupları ve son dosyalar (2026-12-13, kullanıcı isteği; 0.0.12)

Kullanıcı: "menüyü awCELL'deki gruplama gibi yapsak güzel olacak. Bu gruplamaya göre de tam ekran ve belgeyi kapatın yerini
sen ayarlarsın. son dosyalar değişikliği ile birlikte kodla ve her yerde değiştirelim sürümleri."

**Araç çubuğu (yapıldı):** Ortak araç çubuğu stiline göre dört grup: **Yakınlaştırma ▾** (Uzaklaştır, Yakınlaştır, Genişliğe /
Yüksekliğe / Sayfaya Sığdır), **Görünüm ▾** (Tek Sayfa, İki Sayfa, Döndür, Sunum Modu, Koyu Tema), **Dönüştür ▾** (Word'e
Dönüştür, Word'den PDF, Görsellerden PDF, Görsel Olarak Kaydet, Bölgeyi Görsel Al, Metni Tanı), **Belge ▾** (Farklı Kaydet,
Yazdır, Paylaş, Sayfaları Düzenle, PDF'i Küçült, Parola Koy). Satır: PDF Aç, Sayfa Paneli, Önceki / Sonraki Sayfa, **Tam Ekran**,
Metinde Ara, İşaretle, Son Dosyalar, dört grup, **Belgeyi Kapat**, sayfa bilgisi, ☰. Tam Ekran gruba girmedi: tahtada sık
kullanılıyor ve 2026-11-09'da Ara'nın önüne istenmişti. Belgeyi Kapat satırın sonunda; dar ekranda menüye ilk o geçer (sekmenin
✕'i ve Android geri düğmesi de kapatır). Grup penceresi düğmenin altında açılır, aynı anda tek pencere; seçim, dışarıya dokunma,
Esc ve geri düğmesi kapatır. Grup düğmesi son kullanılan aracın simgesini gösterir, içindeki bir araç açıksa (iki sayfa, koyu
tema, bölge alma) yanında mavi nokta çıkar; işi kalmayan grup kapalıdır. ☰ menüsünde gruplar başlık olur, yerinde açılır.
Kural 6'dan küçük bir sapma: grup içinde bütün araçlar simge ve adla duruyor (dokunmatikte ad okunur; yakınlaştırma simgeleri
yalnız simge de olabilirdi). Dokunmatikte dokunulan düğmenin gri kalması da düzeldi (yalnız fareyle üstüne gelince gri olur).

**Son dosyalar (yapıldı):** Yeniden açılamayan kayıt (yeri hiç kaydedilmemiş ya da dosya taşınmış/silinmiş) "Dosyanın yeri
bulunamadı, listeden kaldırıldı." uyarısıyla listeden kalkar; dosya seçici açılmaz. Neden (telefonda bakıldı, 2026-12-12):
Android'de Chrome'un indirme bildiriminden ya da WhatsApp gibi uygulamalardan "Birlikte aç" ile gelen dosyaya o ziyaretlik izin
verilir, yeri kaydedilemez; dosya yöneticisinden ve "PDF Aç"tan açılanların yeri kalıcıdır. Önerilen ama yapılmayan: listedeki
her dosyanın yanında ✕ (kullanıcı isterse).

Denendi: bütün testler (yeni: gruplar, menüde gruplar, geri düğmesi, son dosyalar iki durum), Electron denetimi, telefonda
(Xiaomi, Android 13, "awPDF Deneme"): dik ekranda menüde gruplar, yatayda satırda gruplar, grup penceresi, geri düğmesi, silinen
dosyanın listeden kalkması.


## Yayın 0.0.12 (2026-12-13, kullanıcı isteği)

Kullanıcı: "her yerde değiştirelim sürümleri". İçinde araç çubuğu grupları ve son dosyalar değişikliği (yukarıda). GitHub sürümü
v0.0.12 (apk, deb, AppImage, exe; AAB imzası 84:F7:8D:F0… denetlendi), madematik.com/awPDF canlıda (web de artık 0.0.12; 0.0.10'da
kalmıştı). Play: AAB ve sürüm notu `~/Belgeler/Play/awPDF/0.0.12/`; Claude telefondaki Chrome'dan üretime yükledi (%100, hedeflenen
bütün ülkeler, yalnız her zamanki mapping uyarısı) ve incelemeye gönderdi; aynı gün onaylanıp yayına çıktı (178 ülke). Mağaza görselleri yeni araç çubuğuyla yeniden üretildi (`npx playwright test -c scripts/play`) ve Play'de telefon, 7" ve 10" tablet ekran görüntüleri ile öne çıkan görsel değiştirildi (sıralar korundu), incelemeye gönderildi. DEB paketi kullanıcının isteğiyle
`~/Masaüstü/DEBLER/awPDF_0.0.12_amd64.deb` (öteki uygulamalarınki değişikliklerden sonra eklenecek).

**Eşitleme (2026-12-13, kullanıcı isteği; sonraki sürümlerde yayınlanır):** Beş uygulamada (awCELL, drAW2D, drAW3D, awDOC,
awPDF) ☰ düğmesinin adı aynı: kapalıyken **"Menüyü Aç"**, açıkken **"Menüyü Kapat"** (ipucu ve ekran okuyucu; önce awCELL
"Menüyü aç/kapat", drAW2D, drAW3D ve awPDF "Diğer Araçlar" diyordu). Araç çubuğu ve menü düğmelerinin üstüne gelince
grileşmesi yalnız fareyle olur (`@media (hover: hover)`): dokunmatikte dokunulan düğme gri kalıyordu. drAW'da ☰ hâlâ
"Diğer Araçlar" (kullanıcı drAW'ı bu eşitlemenin dışında tuttu).

## Yorumlar ve yorum araçları, Adobe Reader'daki gibi (2026-12-24, kullanıcı isteği; yalnız not — kullanıcı: "kodlama yapma", "yol haritasına not et sadece")

Kullanıcı: "awPDF'ye Adobe Reader'daki gibi yorum/yorum araçları ekleyebilir miyiz? Örnek pdf dosyası masaüstünde."
Örnek: `~/Belgeler/DENEME-DOSYALARI/awPDF/YORUMLU DENEME.pdf` (2026-12-24 masaüstünden taşındı; kişi adları içerir, hiçbir depoya girmez) (7 sayfa; 1. sayfada Adobe ile eklenmiş vurgu ×2, altı çizili, üstü çizili,
dikdörtgen, çizgi, metin kutusu; altısının açılır notu var, yazar "Adem Varol").

**Bugün (0.0.12):** var olan yorumlar çiziliyor, tıklayınca yazar, tarih ve not açılıyor (pdf.js'in açıklama katmanı;
dosyayla denendi). Yeni yorum eklenemiyor, yorum listesi yok, var olan yorum düzenlenemiyor/silinemiyor.

**pdf.js 6.5'te hazır olan:** fosforlu kalem, kalem, metin kutusu (İşaretle'de zaten var) ve bunlara yorum ekleme
(`enableComment`, `commentManager`: işaretin yorum düğmesi, yorum penceresi, `Contents` + açılır not olarak kaydetme).
`CommentManager` pdf.js'in tam görüntüleyicisinde, bizim kullandığımız bileşenlerde dışa açılmıyor
(`types/web/comment_manager.d.ts`: `showDialog`, `addComment`, `updateComment`, `toggleCommentPopup`, `showSidebar`…);
imzadaki gibi pencereyi ve listeyi biz yazarız, işi pdf.js yapar.

**pdf.js'te olmayan (pdf-lib ile biz yazarız; standart PDF açıklaması olarak, Adobe'da da yorum görünür):** yapışkan
not (Text açıklaması), altını/üstünü çiz (Underline/StrikeOut, seçilen metnin dörtgenleri), şekiller (dikdörtgen,
elips, çizgi, ok; Square/Circle/Line), yorumlara yanıt (`IRT`).

**Önerilen sıra (Claude):**
1. **Yorumlar paneli:** yan panelde "Yorumlar" sekmesi; bütün yorumlar sayfa sırasıyla (yazar, tarih, metin), dokununca
   o yere gidilir. Var olan yorumları okumak için de; en kolay ve en yararlı adım.
2. **İşaretlere yorum:** fosforlu kalem, kalem ve metin kutusuna yorum yazma (pdf.js desteği, pencere bizim). Yazar adı
   bir kez sorulur, cihazda saklanır.
3. **Yapışkan not, altını/üstünü çizme:** İşaretle çubuğuna yeni düğmeler.
4. **Şekiller ve yanıtlar:** dikdörtgen, elips, çizgi, ok; yanıt; yorumu düzenleme ve silme (başka programın eklediği
   Square/Line gibi yorumlar pdf.js'te düzenlenemez, ancak kendi kodumuzla silinir).

**Sınırlar:** kaydetme her zaman yeni dosya (asıl dosyanın üstüne yazılmaz). Adobe'daki "metni değiştir/ekle" (Caret)
ve dosya ekleme ilk planda yok. Telefonda ve tahtada dokunmatik için büyük düğmeler gerekir; işin zor kısmı bu.
Kullanıcı hangi adımları istediğini sonra söyleyecek.

## Pardus Yazılım Merkezi başvurusu (2026-12-29)

Kullanıcı: "evet hazırla, sürümleri de çıkar. her yerde de yayınla. her birinin pardusa gönderme mesajlarını da hazırla
göreyim. benden onay almadan pardusa gönderme." drAW'ın başvurusu 2026-12-29'da webden gönderildi (ayrıntılar drAW'ın
yol haritasında); bu uygulamanınki hazırdı; kullanıcı onayıyla ("diğer uygulamaların formlarını da gönderelim beklemeyelim") **2026-12-29 09:13 webden gönderildi**, sunucu "Başarılı !" yanıtı verdi. Pardus art arda gönderimi sınırlıyor; formlar 15 dakika arayla gönderildi. Gönderilen öneriler hiçbir yerde listelenmez; yanıt ademvarol@madematik.com'a gelir.

- README: indirme bağlantıları (Google Play, web dahil) ve "Pardus'ta kurulum ve kaldırma" bölümü eklendi.
- Paket: awPDF 0.0.13 zaten bu düzeltmeleri içeriyordu, yeni sürüm gerekmedi. GitHub deb'inde izinler 0755/0644, Türkçe açıklama, telif dosyası var; lintian'da yalnız
  `dir-or-file-in-opt` ve `embedded-library` kaldı (kullanıcı kararıyla kalıyor).
- Kaldırma denemesi (bu bilgisayarda): `apt remove awpdf` ve `apt purge awpdf` programı, komutu ve menü kaydını siler;
  `~/.config/awPDF` yerinde kalır; son sürüm temiz kuruldu, yazılabilir dosya yok, `.desktop` geçerli.
- Öneri formu (apps.pardus.org.tr/suggestapp, webden): Uygulama Adı awPDF; Web Sitesi madematik.com; Adınız Adem VAROL;
  E-Posta ademvarol@madematik.com (telefon formda yok, yazılmaz). "Neden" taslağı (431 karakter, sınır 500;
  drAW'ın onaylanan metniyle aynı kalıpta, kullanıcıya gösterilecek):
  "awPDF, ücretsiz ve açık kaynaklı (MIT) bir PDF görüntüleme uygulamasıdır; sekmeler, metin arama, form doldurma, kalemle işaretleme, imza, sayfaları düzenleme ve birleştirme, PDF'ten Word'e dönüştürme ve Türkçe yazı tanıma (OCR) gibi özellikler sunar. Reklam ve veri toplama yoktur. Android sürümü Google Play'de, web sürümü madematik.com/awPDF adresinde yayınlanmıştır. Kaynak kodu ve deb paketi: https://github.com/200709078/awPDF"
