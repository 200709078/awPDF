# awPDF

Web, masaüstü ve Android için **PDF görüntüleme** uygulaması.

**mADEMatik Solutions** — [madematik.com](https://madematik.com)

## İndir

Uygulamanın son sürümü (bağlantılar her zaman en yeni sürümü indirir):

- **Linux DEB (Pardus, Debian, Ubuntu):** [awPDF-linux-amd64.deb](https://github.com/200709078/awPDF/releases/latest/download/awPDF-linux-amd64.deb)
- **Linux AppImage:** [awPDF-linux-x86_64.AppImage](https://github.com/200709078/awPDF/releases/latest/download/awPDF-linux-x86_64.AppImage)
- **Windows 10/11 (64-bit):** [awPDF-win-x64.exe](https://github.com/200709078/awPDF/releases/latest/download/awPDF-win-x64.exe)
- **Android:** [Google Play](https://play.google.com/store/apps/details?id=com.madematik.awpdf) ya da [awPDF-android.apk](https://github.com/200709078/awPDF/releases/latest/download/awPDF-android.apk)
- **Web:** [madematik.com/awPDF](https://madematik.com/awPDF/) (kurulum gerektirmez)

Bütün sürümler, sürüm notları ve SHA-256 değerleri: [Releases](https://github.com/200709078/awPDF/releases).

## Pardus'ta kurulum ve kaldırma

```bash
sudo apt install ./awPDF-linux-amd64.deb   # kurar; bağımlılıkları depodan tamamlar
sudo apt remove awpdf                      # kaldırır
sudo apt purge awpdf                       # kaldırır, paket ayarlarıyla birlikte
```

Paketin adı ve komutu `awpdf`; uygulama menüde **Ofis** ve **Eğitim** altında çıkar. Program `/opt/awPDF`
klasörüne kurulur. Yeni sürüm, eskisinin üstüne aynı komutla kurulur.

Ayarlar ve uygulamanın kendi kayıtları (son açılan dosyalar gibi) her kullanıcının `~/.config/awPDF`
klasöründe tutulur; paketi kaldırmak bunları silmez. PDF dosyalarınız kaydettiğiniz yerde kalır.

## Özellikler

- PDF açma, sürükle-bırak, "Birlikte aç", masaüstü ve web'de sekmeler
- Son dosyalar, kalınan sayfadan devam, parolalı PDF'ler
- Sayfa önizleme paneli, içindekiler, sayfaya gitme, PDF içi ve dış bağlantılar
- Yakınlaştırma (iki parmakla da), genişliğe, yüksekliğe ve sayfaya sığdırma
- Tek ve iki sayfa görünümü, görünümü döndürme, tam ekran, koyu tema
- Türkçe harflere uyumlu metin arama, metin seçme ve kopyalama
- Akıllı tahta için sunum modu ve ekran klavyesi
- Yazdırma (bütün belge, bu sayfa ya da "1-5, 8" gibi bir aralık), Android'de paylaşma
- Form doldurma: PDF'teki alanlar doldurulur, doldurulmuş hâli yeni bir dosyaya kaydedilir
- İşaretleme: kalemle çizme, fosforlu kalemle vurgulama, metin kutusu; renk ve kalınlık seçimi, geri al/yinele;
  işaretler PDF'e not (annotation) olarak kaydedilir, yazdırılır, parmakla ve tahta kalemiyle çizilir
- İmza: çizerek, adını yazarak ya da kâğıttaki imzanın fotoğrafından; çizgi olarak (resim değil) sayfaya konur,
  taşınır, boyutlandırılır; istenirse yalnız bu cihazda saklanır (en çok 5)
- Sayfaları düzenleme: silme, döndürme, taşıma, başka PDF'lerle birleştirme, seçilen sayfaları ayrı kaydetme
- Görsellerden PDF (fotoğraflar A4 ya da kendi boyutunda sayfalar olur), PDF'e görsel ekleme
- Word'den PDF: masaüstünde LibreOffice kuruluysa onunla (Word'deki düzen, seçilebilir metin, .doc da olur);
  telefonda ve web'de kendi çizimiyle (.docx, sayfalar görsel olarak girer). PDF'e Word belgesi ekleme
- PDF'ten Word: yazı düzenlenebilir metin olur (paragraf, kalın/eğik, punto, üs/alt simge, iki sütun); resim,
  şekil, tablo ve formüller sayfadan kesilip resim olarak yerine konur
- Türkçe yazı tanıma (OCR): taranmış sayfalara görünmez metin katmanı; kopya aranır, yazısı seçilip kopyalanır
- Parola koyma (AES-256), parolalı belgenin parolasını değiştirme ya da kaldırma
- PDF küçültme (az / orta / çok): fotoğraf ve taranmış sayfalar küçültülür, yazı yazı olarak kalır
- Sayfaları PNG/JPG olarak kaydetme (birden çok sayfa tek ZIP), sayfadan bir bölgeyi görsel olarak alma
  (kaydetme, kopyalama, Android'de paylaşma)
- Kaydetme her zaman "Farklı Kaydet"tir; açık dosyanın üzerine yazılmaz
- Büyük dosyalar parça parça okunur; dosya bütünüyle belleğe alınmaz
- Tamamen yerel çalışır: PDF hiçbir sunucuya gönderilmez, internet gerekmez

Planlanan özellikler: [docs/yol-haritasi.md](docs/yol-haritasi.md).

## Geliştirme

Node.js 22.13 veya üstü gerekir.

```sh
npm ci
npm run dev
npm test
```

Komutların tamamı `package.json` dosyasındadır.

## Lisans

[MIT](LICENSE). PDF motoru [pdf.js](https://github.com/mozilla/pdf.js) ve Word belgelerini çizen
[docx-preview](https://github.com/VolodymyrBaydalka/docxjs) Apache 2.0, [JSZip](https://github.com/Stuk/jszip) MIT,
[pdf-lib](https://github.com/Hopding/pdf-lib) MIT, [docx](https://github.com/dolanmiu/docx) MIT,
[tesseract.js](https://github.com/naptha/tesseract.js) ve Türkçe tanıma modeli ([tessdata](https://github.com/tesseract-ocr/tessdata_best)) Apache 2.0 lisanslıdır.
