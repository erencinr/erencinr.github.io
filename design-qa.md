# Design QA

final result: passed

Scope: Kullanıcının istediği bağımsız marka uyarlaması ve açıkça izin verdiği nötr placeholder ilk sürüm. Gerçek proje medyasının görsel kalitesi veya oynatılması bu sonucun kapsamında değildir.

## Kaynak ve kanıt

- Kaynak: `/Users/erencinar/erencinar.com/screenshot.png`, 2936 × 1432 px. Kaynağın gerçek DPR değeri bilinmiyor.
- Karşılaştırma: `/Users/erencinar/erencinar.com/docs/comparison.jpg`. Kaynak orantılı olarak 1200 × 585'e normalize edildi; uygulama 1200 × 585 CSS viewport ile 1200 × 585 screenshot. İki görüntü aynı karşılaştırma dosyasında açılıp incelendi.
- Uygulama: `/Users/erencinar/erencinar.com/docs/desktop.png`, WORK, menü kapalı, hover yok. Grid başlangıcı y=52, toplam yüksekliği 533, dört sütun ve sıfır gap. Taşma yok.
- Tablet: `docs/tablet.png`, 768 × 1024, 384 px × 2 sütun, yatay taşma yok.
- Mobil: `docs/mobile.png`, 390 × 844, tek sütun, 60 px header, alt köşede başlıklar.
- İlgili bölgeler normal viewport screenshot içinde okunabilecek büyüklükte; ek bölgesel crop gerekmedi.

## Beş görsel kontrol

- Tipografi: yerel Work Sans, harf aralıklı küçük uppercase menü; wordmark Ç/ı karakterleri doğru. Sans proje başlıkları kullanıcı tercihi; referanstaki serif başlıklardan bilinçli farklı.
- Düzen: header altında doğrudan başlayan dört sütunlu, iki sıralı boşluksuz grid korunuyor. Yeni header 52 px, kaynak CSS 40 px; tam wordmark ve beş link nedeniyle kabul edilen uyarlama. Responsive 4/2/1 kullanıcı talebi.
- Renk: kullanıcı paleti; cream arka plan, koyu mor navigasyon. Referansın mavi/pembe renklerinin kopyalanması istenmedi.
- Görseller: gerçek projeler verilmediği için nötr renk dosyaları. Bunlar açıkça placeholder etiketli; gerçek karelere eşdeğer bir sinematik sonuç iddia edilmiyor. Gerçek medya `object-fit:cover` ve `position` ayarıyla eklenebilir.
- İçerik: sekiz istenen proje, About metni, çalışma alanları, Contact kanalları mevcut. Bilinmeyen yıllar uydurulmadı; açıklamalar örnek. Nötr kartlarda isimlerin sürekli görünmesi boş ekran hissini önleyen bilinçli uyarlama.

## Etkileşim ve teknik doğrulama

Tarayıcıda: METRUK açılışı, sonraki projeye geçiş, FILMS (3 kart), AI / EXPERIMENTS (2 kart), About ve Contact navigasyonu kontrol edildi. Mobil menü açılıyor, aria-expanded güncelleniyor; Escape menüyü kapatıyor. Contact bağlantılarının örnek olduğu görünür. Hover computed opacity=1 ve scale=1.025. Kontrol edilen sayfalarda error/warn konsol kaydı yok. Dört otomatik test, 13 sayfanın HTML/SEO, asset, iç link, filtre, sonraki proje, sitemap ve 404 doğrulamalarını geçti.

## Karşılaştırma geçmişi

İlk tam sayfa screenshot aracı çıktısı yanlış ölçekli olduğundan kanıt olarak kullanılmadı. Viewport screenshot ile 1200 × 585 eşleşen görüntü yeniden alındı. Bu bir uygulama layout hatası değil, yakalama artefaktıydı. Geçerli karşılaştırmada açık P0/P1/P2 bulunmadı.

## Kalan sınırlamalar

Gerçek MP4/WebM dosyası verilmediğinden video oynatma uçtan uca test edilmedi. Gerçek görsel kırpması medya yüklendikten sonra tekrar gözden geçirilmeli. Canlı alan adı/hosting yayını yapılmadı. Tüm platform ve ekran okuyucu kombinasyonları test edilmedi.
