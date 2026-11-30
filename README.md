# Eren Çınar — erencinar.com

Referansın boşluksuz, görsel odaklı yapısından uyarlanan statik portfolyo. HTML, CSS ve vanilla JavaScript. React, CMS, üçüncü taraf script veya çalışma zamanı bağımlılığı yok. Node yalnızca içerikten HTML üretir ve yerel önizlemeyi çalıştırır.

## Yerelde çalıştırma

Node.js 20 veya üzeri yeterli. Paket yüklemek gerekmez.

```sh
cd /Users/erencinar/erencinar.com
npm run dev
```

http://127.0.0.1:4173 adresini açın. Dosya değişikliklerinde HTML yeniden üretilir; tarayıcıyı yenileyin. Başka port: `npm run dev -- --port 8080`.

```sh
npm run build   # Yayına hazır dosyaları dist/ içine üretir
npm test        # Derlenen sayfalar, bağlantılar ve SEO kontrolleri
npm run preview
```

## Dosya düzeni

```text
js/projects.js     Projeler, kategoriler, açıklamalar, yıl ve medya blokları
js/site.js         Marka, SEO, About metni, portre ve iletişim adresleri
js/main.js         Mobil menü, erişilebilirlik, isteğe bağlı video önizleme
css/style.css      Renkler, ölçüler, responsive düzen ve hover
assets/images/     Proje görselleri, yer tutucular ve paylaşım görseli
assets/videos/     MP4/WebM dosyaları ve isteğe bağlı VTT altyazılar
assets/fonts/      Yerel Work Sans ve SIL OFL lisansı
scripts/build.mjs  Ortak HTML şablonları ve statik sayfa üretimi
scripts/serve.mjs  Yerel önizleme sunucusu
scripts/site.test.mjs  Derleme doğrulaması
dist/              Yalnızca bu klasörün içeriğini yayınlayın
sample/            Orijinal referans (yayına dahil edilmez)
docs/              Referans incelemesi ve ekran görüntüleri
```

`dist/` otomatik üretilir, burada içerik düzenlemeyin. Kaynak HTML şablonları `scripts/build.mjs` içindedir. Her sayfa gerçek HTML olarak üretilir; navigasyon ve içerik JavaScript olmadan da çalışır (JavaScript yoksa mobil menü açık bağlantı listesine dönüşür).

## Proje görseli değiştirme

Dosyayı `assets/images/` içine koyup `js/projects.js` içindeki projeyi güncelleyin:

```js
image: '/assets/images/metruk.webp',
alt: 'Terk edilmiş bir yapının içinden METRUK film karesi',
placeholder: false,
position: '50% 40%',
year: '2026',
```

`placeholder: false` yer tutucu etiketini kaldırır ve masaüstünde başlık yalnızca hover/klavye odağında görünür. Dokunmatik ekranda başlıklar sürekli görünür. Gerçek görsel gelene kadar nötr kartlarda proje isimleri görünür tutulur. Yıllar bilinmediği için başlangıçta `null`; yıl girildiğinde otomatik gösterilir. Açıklamalar örnek metindir.

İsteğe bağlı format/çözünürlük seçenekleri:

```js
avif: '/assets/images/metruk.avif',
webp: '/assets/images/metruk.webp',
srcset: '/assets/images/metruk-640.jpg 640w, /assets/images/metruk-1280.jpg 1280w',
```

AVIF/WebP `picture` kaynaklarıdır; `image` fallback olur. `srcset` fallback görsele uygulanır. Kartlar `object-fit: cover` kullanır; `position` kırpma merkezini ayarlar. İlk görsel hızlı ilk çizim için eager, diğerleri lazy yüklenir.

## Video ve detay sayfası

Kart/hero için sessiz kısa önizleme:

```js
previewVideo: '/assets/videos/metruk-preview.mp4',
```

Video görünür olduğunda yüklenir, `muted`, `playsinline`, `loop` kullanır. Hareket azaltma tercihinde otomatik oynatılmaz. Görünümden veya sekmeden çıkınca durur; duraklatma düğmesi bulunur. Ana film her zaman kullanıcı kontrolüyle oynar.

`media` dizisinde bloklar sıralı gösterilir:

```js
media: [
  { type: 'image', src: '/assets/images/metruk-still.webp', alt: 'Film karesi', caption: 'Selected still' },
  { type: 'pair', items: [
    { src: '/assets/images/still-a.webp', alt: 'Birinci kare' },
    { src: '/assets/images/still-b.webp', alt: 'İkinci kare' }
  ] },
  { type: 'video', src: '/assets/videos/metruk.mp4', poster: '/assets/images/metruk.webp', title: 'METRUK', captions: '/assets/videos/metruk-en.vtt' }
]
```

METRUK sayfasında tam genişlik ve iki kolonlu blokların çalışan yer tutucu örneği vardır. Gerçek video verilmediği için sahte oynatıcı eklenmemiştir. `slug` değişirse sayfa adresi değişir; önceki adres için hosting tarafında yönlendirme ekleyin. Başlık/kategori/açıklama değişikliği için sadece veri dosyasını düzenlemek yeterlidir. Yeni proje eklemek için aynı şemada bir nesne ekleyin. `group`: `films`, `experiments` veya `work`; WORK tüm projeleri gösterir.

## About ve Contact

`js/site.js` içindeki `about`, `disciplines`, `portrait` ve `contacts` alanlarını değiştirin. İletişim adresleri açıkça örnektir; gerçek adresler girildiğinde her kaydın `placeholder` alanını `false` yapın. Portre için de aynı yaklaşım geçerlidir.

## erencinar.com için yayınlama

`npm run build` sonrası **yalnızca `dist/` içeriğini** statik hosting köküne yükleyin. Proje URL'leri fiziksel `project/<slug>/index.html` dosyalarıdır; SPA fallback gerekmez. Sunucu dizinler için `index.html` sunmalı, olmayan sayfalarda `404.html` dosyasını HTTP 404 ile dönmelidir. Netlify/Vercel yapılandırmaları eklendi; build komutu `npm run build`, çıktı dizini `dist`. Hosting hesabında özel alan adını `erencinar.com` olarak ekleyin; sağlayıcının verdiği DNS kayıtlarını kullanın ve HTTPS'yi etkinleştirin. `www` adresini ana alana yönlendirin.

SEO canonical, sitemap ve Open Graph tabanı `js/site.js` içindeki `url` alanından gelir. Test alan adında yayınlayacaksanız bu değeri değiştirin. SEO başlığı, açıklamalar, sitemap, robots.txt, OG PNG, SVG/PNG favicon ve Apple touch icon hazırdır. Proje sayfaları başlangıçta ortak marka paylaşım görselini kullanır.

Bu çalışma **yayına hazırlıktır**; DNS veya canlı hosting değiştirilmemiştir. Yayın öncesi kendi görsel/video içeriklerinizi, doğru açıklamaları ve iletişim bağlantılarınızı girin. Referans sanatçının proje görselleri yeni portfolyoda kullanılmamıştır.

## Kategoriler ve menü

Üstte ortada düz linkler: Tümü, kategoriler ve Hakkımda. Sağ üstte e-posta, Instagram ve LinkedIn ikonları (`js/site.js` içindeki `contacts`). Kategoriler `js/projects.js` başındaki `categories` listesinde tanımlıdır: Animasyon, Reklam & Video, Oyun & Simülasyon, Web & Uygulama, Sosyal Medya, Yapay Zekâ Eğitimi. Bir projenin `formats` dizisine bu anahtarlardan bir veya birkaçı yazılır. Hiç projesi olmayan kategori menüde görünmez ve sayfası üretilmez; ilk proje eklendiğinde kendiliğinden çıkar. Ana sayfadaki sıra `projects` dizisindeki sıradır.
