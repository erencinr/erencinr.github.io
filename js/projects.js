// All project content lives here. Paths start at the site root (/assets/...).
// Optional: avif, webp, srcset, position (e.g. '60% 50%'), previewVideo.
// Media blocks: image, video, pair. See README.md for complete examples.
// formats: one or more category keys from the list below. A category with no project is hidden from the menu.
// A fourth value (a project slug) makes the menu and home links open that project page directly.
export const categories = [
  ['animasyon', 'Animasyon', '/animasyon/'],
  ['video', 'Reklam & Video', '/reklam-video/'],
  ['oyun', 'Oyun & Simülasyon', '/oyun-simulasyon/'],
  ['web', 'Web & Uygulama', '/web-uygulama/'],
  ['sosyal', 'Sosyal Medya', '/sosyal-medya/'],
  ['egitim', 'Yapay Zekâ Eğitimi', '/yapay-zeka-egitimi/', 'yapay-zeka-egitimleri']
];
// Görseller şimdilik yer tutucu; gerçek görsel eklenince placeholder: false yapın.
const ph = n => `/assets/images/placeholder-0${n}.svg`;

// draft: true keeps a project out of the built site until it is ready to show.
const allProjects = [
  {
    formats: ['animasyon'], slug: 'edu-animasyon-serisi', title: 'Educat Bilim Animasyonları', category: 'Animasyon / Bilim Eğitimi',
    group: 'films', year: '2026', tags: ['Karakter tasarımı', 'Seedance', 'Yapay zekâ görsel', 'Kurgu'], role: 'Yaratıcı Yönetmenlik · Yapay Zekâ ile Animasyon',
    tools: ['Seedance 2.0', 'Seedance 2.5', 'ElevenLabs', 'Adobe Premiere Pro'],
    description: 'EduCatHUB’ın maskotu Edu’nun anlattığı bilim animasyonları. Anaokulundan 5. sınıfa sıcak bir çizgi dili, 6–8. sınıflar için anime tarzı bir Edu; sahneler yapay zekâ ile üretilip kurguda birleştiriliyor.',
    image: '/assets/images/projects/edu-animasyon-serisi.jpg', alt: 'Edu Animasyon Serisi’nden kare: kedi maskot Edu bilim anlatıyor', placeholder: false, previewVideo: '/assets/videos/edu-animasyon-serisi-onizleme.mp4', video: '/assets/videos/edu-animasyon-serisi-film.mp4', videoPoster: '/assets/images/projects/edu-animasyon-serisi-poster.jpg', media: []
  },
  {
    formats: ['animasyon'], slug: 'stembox-can', title: 'Educat StemBOX Animasyonları', category: 'Animasyon / STEM Kitleri',
    group: 'films', year: '2026', tags: ['Senaryo', 'Dreamina', 'Karakter tutarlılığı'], role: 'Senaryo · Görsel Üretim',
    tools: ['Seedance 2.0', 'Seedance 2.5', 'ElevenLabs', 'Adobe Premiere Pro'],
    description: 'Ahşap STEM kitlerini (T-129 helikopter, top fırlatıcı, topaç) tanıtan videolar. Sunucu karakter Can, sahne sahne yapay zekâ ile görselleştirildi.',
    image: '/assets/images/projects/stembox-can.jpg', alt: 'STEMBOX videosundan kare: sunucu karakter Can atölyede', placeholder: false, previewVideo: '/assets/videos/stembox-can-onizleme.mp4', video: '/assets/videos/stembox-can-film.mp4', videoPoster: '/assets/images/projects/stembox-can-poster.jpg', media: []
  },
  {
    formats: ['animasyon'], slug: 'doping-sosyal-bilgiler', title: 'Doping Hafıza 5. Sınıf Dodi’nin Harikalar Diyarı', category: 'Animasyon / 5. Sınıf Sosyal Bilgiler',
    group: 'films', year: '2023', tags: ['Animasyon serisi', 'Yapay zekâ ile animasyon', 'Harita animasyonu', 'Yeni müfredat'], role: 'İçerik Üretimi · Yapay Zekâ ile Animasyon',
    tools: ['Adobe Premiere Pro', 'Kling', 'ElevenLabs'],
    description: 'Doping Hafıza için 5. sınıf Sosyal Bilgiler müfredatının her konusuna bir video hazırladığımız animasyon serisi. Mezopotamya ve Anadolu medeniyetleri haritalarla anlatılıyor; Dodi’nin Harikalar Diyarı bölümleri öğrenciyi konunun geçtiği yere, örneğin Yunanistan’da demokrasinin doğduğu sahnelere götürüyor.',
    image: '/assets/images/projects/doping-sosyal-bilgiler.jpg', alt: 'Dodi’nin Harikalar Diyarı serisinden bir sahne', placeholder: false, previewVideo: '/assets/videos/doping-sosyal-bilgiler-onizleme.mp4', video: '/assets/videos/doping-sosyal-bilgiler-film.mp4', videoPoster: '/assets/images/projects/doping-sosyal-bilgiler-poster.jpg', media: []
  },
  {
    formats: ['animasyon'], slug: 'doping-okul-oncesi', title: 'Doping Hafıza Okul Öncesi Animasyonları', category: 'Animasyon / Okul Öncesi Bilim',
    group: 'films', year: null, tags: ['Yapay zekâ ile animasyon', 'Bilim', 'Okul öncesi'], role: 'İçerik Üretimi · Yapay Zekâ ile Animasyon',
    tools: ['Seedance 2.0', 'GPT Image 2.0', 'ElevenLabs', 'Adobe Premiere Pro'],
    description: 'Okul öncesi çocuklar için merak sorularıyla açılan bilim animasyonları: Gökkuşağı neden oluşur, neden yay şeklindedir? Uzayda ses var mı?',
    image: '/assets/images/projects/doping-okul-oncesi.jpg', alt: 'Gökkuşağı animasyonundan sevimli bir su damlası karakteri', placeholder: false, previewVideo: '/assets/videos/doping-okul-oncesi-onizleme.mp4', video: '/assets/videos/doping-okul-oncesi-film.mp4', videoPoster: '/assets/images/projects/doping-okul-oncesi-poster.jpg', media: []
  },
  {
    formats: ['animasyon'], slug: 'doping-way-modeli', title: 'Doping Hafıza Way Öğrenme Modeli Animasyonları', category: 'Dallanan Hikâye / Etkileşimli Animasyon',
    group: 'films', year: null, tags: ['Dallanan senaryo', 'Yapay zekâ ile animasyon', 'Karar anları'], role: 'Senaryo · Yapay Zekâ ile Animasyon',
    tools: ['Seedance 1.5', 'Adobe Premiere Pro'],
    description: 'Öğrencinin seçimleriyle ilerleyen dallanan animasyon hikâyeleri. Mahalle Kupası, Korsan Adası ve Şövalye Takımı; her hikâyede A, B ve C rotaları farklı sonlara çıkıyor.',
    image: '/assets/images/projects/doping-way-modeli.jpg', alt: 'Korsan Adası hikâyesinden bir sahne', placeholder: false, previewVideo: '/assets/videos/doping-way-modeli-onizleme.mp4', video: '/assets/videos/doping-way-modeli-film.mp4', videoPoster: '/assets/images/projects/doping-way-modeli-poster.jpg', media: []
  },
  {
    formats: ['video', 'animasyon'], slug: 'atomica-reklam-filmi', title: 'Atomica Matematik Atölyesi Reklam Filmi', category: 'Reklam Filmi / Matematik Eğitimi',
    group: 'work', year: '2026', tags: ['Reklam filmi', 'Yapay zekâ ile animasyon', 'Kurgu'], role: 'Kurucu Ortak · Reklam Filmi',
    tools: ['Seedance 2.0', 'GPT Image 2.0', 'ElevenLabs', 'Adobe Premiere Pro'],
    description: 'Atomica Matematik Atölyesi’nin 5. sınıf matematiği için reklam filmi. Matematik, çocuğun içine girdiği 3B görevlere ve 2B hikâyelerde verdiği kararlara dönüşüyor.',
    image: '/assets/images/projects/atomica-reklam-filmi.jpg', alt: 'Atomica reklam filminden kare: matematik bir göreve dönüşüyor', placeholder: false, previewVideo: '/assets/videos/atomica-reklam-filmi-onizleme.mp4', video: '/assets/videos/atomica-reklam-filmi-film.mp4', videoPoster: '/assets/images/projects/atomica-reklam-filmi-poster.jpg', media: []
  },
  {
    formats: ['animasyon', 'sosyal'], slug: 'atomica-animasyonlari', title: 'Atomica Matematik Atölyesi Animasyonları', category: 'Animasyon / Sosyal Medya',
    group: 'films', year: '2026', tags: ['Dikey video', 'Motion grafik', 'Matematik'], role: 'Senaryo · Animasyon',
    tools: ['Seedance 2.0', 'GPT Image 2.0', 'ElevenLabs', 'Adobe Premiere Pro'],
    description: 'Atomica Matematik Atölyesi için sosyal medyaya hazırlanan dikey animasyonlar. Matematik kavramlarını kısa, grafik sahnelerle anlatıyor.',
    image: '/assets/images/projects/atomica-animasyonlari.jpg', alt: 'Atomica animasyonundan kare: 30 öğrenci simgesi ve “20 yanlış” yazısı', placeholder: false, previewVideo: '/assets/videos/atomica-animasyonlari-onizleme.mp4', video: '/assets/videos/atomica-animasyonlari-film.mp4', videoPoster: '/assets/images/projects/atomica-animasyonlari-poster.jpg',
    media: [{ type: 'video', src: '/assets/videos/atomica-animasyonlari-hata-araci.mp4', poster: '/assets/images/projects/atomica-animasyonlari-hata-araci-poster.jpg', title: 'Atomica hata aracı animasyonu' }]
  },
  {
    formats: ['video'], slug: 'ted-bursluluk-sinavi', title: 'TED Alanya ve Mersin Bursluluk Sınavı', category: 'Reklam Filmi / Okul Tanıtımı',
    group: 'work', year: '2026', tags: ['Reklam filmi', 'Yapay zekâ ile video', 'Kurgu'], role: 'Yapay Zekâ ile Görsel ve Video Üretimi · Kurgu',
    tools: ['GPT Image 2.5', 'Seedance 2.5', 'Adobe Premiere Pro'],
    description: 'TED Alanya ve TED Mersin kolejlerinin kabul ve bursluluk sınavı için iki reklam filmi. Bir meşale öğrenciden öğrenciye geçerek okulun sınıflarını, laboratuvarını, kütüphanesini ve kampüsünü dolaşıyor; film gün batımında öğrencilerle ve sınav tarihiyle kapanıyor.',
    image: '/assets/images/projects/ted-bursluluk-kare.jpg', alt: 'TED reklam filminden kare: iki öğrenci okul bahçesinde meşaleyi devrediyor', placeholder: false, previewVideo: '/assets/videos/ted-bursluluk-onizleme.mp4',
    video: '/assets/videos/ted-bursluluk-alanya.mp4', videoPoster: '/assets/images/projects/ted-bursluluk-alanya-poster.jpg', videoCaption: 'TED Alanya Koleji',
    media: [{ type: 'video', src: '/assets/videos/ted-bursluluk-mersin.mp4', poster: '/assets/images/projects/ted-bursluluk-mersin-poster.jpg', title: 'TED Mersin Koleji reklam filmi', caption: 'TED Mersin Koleji' }]
  },
  {
    draft: true, formats: ['oyun', 'web'], slug: 'luminca', title: 'Luminca', category: 'Ürün / Sosyal-Duygusal Öğrenme',
    group: 'work', year: '2026', tags: ['Ürün tasarımı', 'Dallanan video', 'Öğretmen paneli', 'CASEL raporu'], role: 'Kurucu Ortak · Ürün ve İçerik',
    description: 'İlkokullar için sosyal-duygusal öğrenme platformu. Öğrenciler dallanan zorbalık önleme videolarında kararlar veriyor; öğretmen dersi tahtadan adım adım yönetiyor, rehber öğretmen sınıfın gelişimini CASEL çerçevesine göre raporlarda izliyor.',
    image: '/assets/images/projects/luminca-kare.jpg', alt: 'Luminca logosu ve “Her çocuk görünür olsun.” sözü', placeholder: false, previewVideo: '/assets/videos/luminca-onizleme.mp4', video: '/assets/videos/luminca-film.mp4', videoPoster: '/assets/images/projects/luminca-poster.jpg', media: []
  },
  {
    formats: ['animasyon'], slug: 'doping-inkilap-tarihi', title: 'Doping İnkılap Tarihi', category: 'Görsel Üretim / 8. Sınıf İnkılap Tarihi',
    group: 'films', year: '2025', tags: ['Yapay zekâ görsel', 'Tarih', 'Harita'], role: 'İçerik Üretimi · Yapay Zekâ ile Görsel',
    description: 'Doping Hafıza’nın 8. sınıf T.C. İnkılap Tarihi ve Atatürkçülük videolarını yenileme çalışması için yapay zekâ ile hazırlanan dönem sahneleri ve haritalar.',
    image: '/assets/images/projects/doping-inkilap-tarihi.jpg', alt: 'İnkılap Tarihi videoları için hazırlanan dönem sahnesi', placeholder: false,
    media: [
      { type: 'pair', items: [
        { src: '/assets/images/projects/doping-inkilap-1.jpg', alt: 'İnkılap Tarihi için hazırlanan harita sahnesi' },
        { src: '/assets/images/projects/doping-inkilap-2.jpg', alt: 'İnkılap Tarihi için hazırlanan sahne' }
      ] },
      { type: 'pair', items: [
        { src: '/assets/images/projects/doping-inkilap-4.jpg', alt: 'İnkılap Tarihi için hazırlanan harita' },
        { src: '/assets/images/projects/doping-inkilap-5.jpg', alt: 'İnkılap Tarihi için hazırlanan sahne' }
      ] }
    ]
  },
  {
    formats: ['animasyon'], slug: 'matematikatolye-ders-animasyonlari', title: 'Matematik Atölyesi Ders Anlatım Animasyonları', category: 'Animasyon / Ders Anlatımı',
    group: 'work', year: null, tags: ['Ders anlatımı', 'Karakter animasyonu', 'İlkokul matematiği'], role: 'Senaryo, Animasyon ve Kurgu',
    tools: ['Claude', 'ElevenLabs', 'Epidemic Sound', 'Adobe Premiere Pro'],
    description: 'matematikatolye.com için hazırladığım ders anlatım animasyonlarından üç örnek. Her biri gündelik bir sorudan yola çıkıyor: kütüphanenin okuma odasına ne kadar halı ve süpürgelik gerekir, kurabiye tepsisinin alanı neden en çarpı boy, bölmede kalan kurabiyeler ve vagonlar ne olacak.',
    image: '/assets/images/projects/mt-ders-kare.jpg', alt: 'Ders animasyonundan kare: mor karakter ve 8 cm’ye 5 cm kurabiye tepsisi', placeholder: false, previewVideo: '/assets/videos/mt-ders-onizleme.mp4',
    video: '/assets/videos/mt-ders-alan-neden-en-carpi-boy.mp4', videoPoster: '/assets/images/projects/mt-ders-alan-neden-en-carpi-boy-poster.jpg', videoCaption: 'Alan neden en çarpı boy?',
    media: [
      { type: 'video', src: '/assets/videos/mt-ders-cevre-ve-alan-problemleri.mp4', poster: '/assets/images/projects/mt-ders-cevre-ve-alan-problemleri-poster.jpg', title: 'Çevre ve alan problemleri', caption: 'Çevre ve alan problemleri' },
      { type: 'video', src: '/assets/videos/mt-ders-kalani-ne-yapmali.mp4', poster: '/assets/images/projects/mt-ders-kalani-ne-yapmali-poster.jpg', title: 'Kalanı ne yapmalı?', caption: 'Kalanı ne yapmalı?' }
    ]
  },
  {
    formats: ['oyun'], slug: 'matematikatolye-oyunlar', title: 'Matematik Atölyesi Oyunları ve Simülasyonları', category: 'Oyun / Simülasyon / Matematik',
    group: 'work', year: null, tags: ['Tarayıcı oyunu', 'Akıllı tahta simülasyonu', 'Hikâyeli simülasyon', 'Yarışma', 'İlkokul matematiği'], role: 'Oyun Tasarımı ve Geliştirme',
    description: 'matematikatolye.com’daki bütün oyunları, simülasyonları ve yarışmaları tasarlayıp geliştirdim. Burada üç oyun ve iki simülasyon var: sayıları karşılaştırmaktan açı ölçmeye, abaküsle basamak değerinden geometri şeritleriyle köprü kurmaya kadar her biri tek bir kazanımı bölüm bölüm çalıştırıyor.',
    image: '/assets/images/projects/matematikatolye-oyunlar-kare.jpg', alt: 'Açı Topçusu oyunundan kare: açıölçerli top ve turuncu karakter', placeholder: false, previewVideo: '/assets/videos/matematikatolye-oyunlar-onizleme.mp4',
    video: '/assets/videos/matematikatolye-kizak-yolu.mp4', videoPoster: '/assets/images/projects/matematikatolye-kizak-yolu-poster.jpg',
    videoCaption: 'Kızak Yolu (oyun): Karlı pistte kızakla kay, büyük ya da küçük sayının kapısından geç. Çok basamaklı sayıları karşılaştırma, 5 bölüm.',
    videoLink: { href: 'https://matematikatolye.com/oyunlar/kizak-yolu', label: 'Oyna' },
    media: [
      { type: 'video', src: '/assets/videos/matematikatolye-aci-topcusu.mp4', poster: '/assets/images/projects/matematikatolye-aci-topcusu-poster.jpg', title: 'Açı Topçusu', caption: 'Açı Topçusu (oyun): Topu açıölçerle istenen açıya çevir, ateşle, balonları vur. Kadranı okumaktan gözle tahmine, 5 bölüm.', link: { href: 'https://matematikatolye.com/oyunlar/aci-topcusu', label: 'Oyna' } },
      { type: 'video', src: '/assets/videos/matematikatolye-boncuk-atolyesi.mp4', poster: '/assets/images/projects/matematikatolye-boncuk-atolyesi-poster.jpg', title: 'Ponpon’un Boncuk Atölyesi', caption: 'Ponpon’un Boncuk Atölyesi (oyun): Siparişteki sayıyı abaküse boncukla kur. Rakamla, çözümlemeyle ve yazıyla gelen siparişler, 5 bölüm.', link: { href: 'https://matematikatolye.com/oyunlar/boncuk-atolyesi', label: 'Oyna' } },
      { type: 'video', src: '/assets/videos/matematikatolye-tontonun-koprusu.mp4', poster: '/assets/images/projects/matematikatolye-tontonun-koprusu-poster.jpg', title: 'Tonton’un Köprüsü', caption: 'Tonton’un Köprüsü (hikâyeli simülasyon): Geometri şeritleriyle köprü kur. Dik açı, 45° payanda, paralel korkuluk, köşegen ve üçgen kafes; 8 görev.', link: { href: 'https://matematikatolye.com/simulasyonlar/tontonun-koprusu', label: 'Oyna' } },
      { type: 'video', src: '/assets/videos/matematikatolye-geometri-seritleri.mp4', poster: '/assets/images/projects/matematikatolye-geometri-seritleri-poster.jpg', title: 'Geometri Şeritleri', caption: 'Geometri Şeritleri (akıllı tahta simülasyonu): Delikli şeritleri raptiyeyle birleştir; açı oluştur, açıölçerle ölç, doğruları incele, çokgen kur, çevreyi bul.', link: { href: 'https://matematikatolye.com/simulasyonlar/geometri-seritleri', label: 'Oyna' } }
    ]
  },
  {
    formats: ['oyun'], slug: 'doping-simulasyonlari', title: 'Doping Fen Simülasyonları', category: 'Etkileşimli Simülasyon / Fen',
    group: 'work', year: null, tags: ['3B simülasyon', 'Mobil', 'Fen müfredatı'], role: 'İçerik Tasarımı · Simülasyon',
    tools: ['Codex'],
    description: 'Doping Hafıza için 5–7. sınıf Fen konularında mobilde çalışan etkileşimli 3B simülasyonlar. Öğrenci deneyi kendisi kuruyor, değişkenleri değiştirip sonucu görüyor.',
    image: ph(4), alt: 'Geçici proje görseli: Doping Fen Simülasyonları', placeholder: true, media: []
  },
  {
    formats: ['egitim'], slug: 'yapay-zeka-egitimleri', title: 'Yapay Zekâ Eğitimleri', category: 'Eğitim / Atölye',
    group: 'work', year: null, tags: ['Öğretmen eğitimi', 'Öğrenci atölyeleri', 'Kurumsal eğitim', 'ChatGPT ve Gemini', 'Yapay zekâ ile içerik üretimi', 'İş akışı otomasyonu'], role: 'Yapay Zekâ Eğitmeni',
    description: 'Yapay zekâ eğitimlerine öğretmen ve öğrencilerle başladım, sonra farklı sektörlerden çalışanlara taşıdım. Habitat Derneği’nin Yapay Zekâ Yıldızları programında gönüllü eğitmenim, Perga Tech Akademi’de yapay zekâ eğitmenliği yapıyorum; T3 Vakfı’nda da öğretmen eğitimleri verdim. Öğretmenlerle derste kullanacakları içerik, görsel ve animasyonu yapay zekâyla üretmeyi; öğrencilerle bu araçları merakla ve sorumlulukla kullanmayı; çalışanlarla ChatGPT ve Gemini’yi günlük işe katmayı ve tekrar eden işleri otomasyona bağlamayı çalışıyoruz.',
    image: ph(5), alt: 'Geçici proje görseli: Yapay Zekâ Eğitimleri', placeholder: true, media: []
  },
  {
    formats: ['web'], slug: 'egitimde-degisim', home: false, title: 'Eğitimde Değişim Konferansı', category: 'Web Sitesi / Etkinlik',
    group: 'work', year: '2026', tags: ['Web sitesi', 'İçerik paneli', 'Afiş ve e-posta üretimi'], role: 'Web · İçerik Yönetimi',
    description: 'egitimdedegisim.com: salon programının bir panelden yönetildiği konferans sitesi. Program güncellenince afiş ve duyuru e-postaları aynı veriden üretiliyor.',
    image: '/assets/images/projects/egitimde-degisim-site-kare.jpg', alt: 'Eğitimde Değişim Konferansı web sitesinin açılış ekranı', placeholder: false, previewVideo: '/assets/videos/egitimde-degisim-onizleme.mp4', video: '/assets/videos/egitimde-degisim-film.mp4', videoPoster: '/assets/images/projects/egitimde-degisim-site-poster.jpg',
    media: [{ type: 'pair', items: [{ src: '/assets/images/projects/egitimde-degisim-telefon-1.jpg', alt: 'Eğitimde Değişim Konferansı sitesi telefonda: açılış' }, { src: '/assets/images/projects/egitimde-degisim-telefon-2.jpg', alt: 'Eğitimde Değişim Konferansı sitesi telefonda: ikinci bölüm' }] }]
  },
  {
    formats: ['web'], slug: 'educat-bilim-web', home: false, title: 'Educat Bilim Web Sitesi', category: 'Web Sitesi / Eğitim Markası',
    group: 'work', year: null, tags: ['Web sitesi', 'Kademe sayfaları', 'Ürün tanıtımı'], role: 'Web Tasarımı ve Geliştirme',
    description: 'educatbilim.com: okul öncesinden ortaokula bilim setlerinin ve dijital içeriklerin tanıtıldığı site. Her kademe için ayrı program sayfası, setler ve deney videoları.',
    image: '/assets/images/projects/educat-bilim-web-site-kare.jpg', alt: 'Educat Bilim web sitesinin açılış ekranı', placeholder: false, previewVideo: '/assets/videos/educat-bilim-web-onizleme.mp4', video: '/assets/videos/educat-bilim-web-film.mp4', videoPoster: '/assets/images/projects/educat-bilim-web-site-poster.jpg',
    media: [{ type: 'pair', items: [{ src: '/assets/images/projects/educat-bilim-web-telefon-1.jpg', alt: 'Educat Bilim sitesi telefonda: açılış' }, { src: '/assets/images/projects/educat-bilim-web-telefon-2.jpg', alt: 'Educat Bilim sitesi telefonda: ikinci bölüm' }] }]
  },
  {
    formats: ['web'], slug: 'atomica-web', home: false, title: 'Atomica Web Sitesi', category: 'Web Sitesi / Eğitim Platformu',
    group: 'work', year: null, tags: ['Web sitesi', 'Paket sayfaları', 'Oyun tanıtımı'], role: 'Web Tasarımı ve Geliştirme',
    description: 'atomica.com.tr: 5. sınıf matematiği için oyun temelli öğrenme platformunun sitesi. Paketler, oyunlar, 3D deneyler ve her kazanımda işleyen öğrenme döngüsü tek sayfada anlatılıyor.',
    image: '/assets/images/projects/atomica-web-site-kare.jpg', alt: 'Atomica web sitesinin açılış ekranı', placeholder: false, previewVideo: '/assets/videos/atomica-web-onizleme.mp4', video: '/assets/videos/atomica-web-film.mp4', videoPoster: '/assets/images/projects/atomica-web-site-poster.jpg',
    media: [{ type: 'pair', items: [{ src: '/assets/images/projects/atomica-web-telefon-1.jpg', alt: 'Atomica sitesi telefonda: açılış' }, { src: '/assets/images/projects/atomica-web-telefon-2.jpg', alt: 'Atomica sitesi telefonda: ikinci bölüm' }] }]
  },
  {
    formats: ['web', 'sosyal'], slug: 'sk-fen-maltepe', home: false, title: 'SK Fen Maltepe', category: 'Web Sitesi / Okul',
    group: 'work', year: null, tags: ['Web sitesi', 'Başvuru formu', 'n8n', 'WhatsApp asistanı'], role: 'Web · Başvuru Sistemi · WhatsApp Otomasyonu',
    description: 'skfenmaltepe.com: program sayfaları, çevrimiçi başvuru formu, kayıtların izlendiği yönetim paneli ve velilerin sorularını yanıtlayan WhatsApp asistanı.',
    image: '/assets/images/projects/sk-fen-maltepe-site-kare.jpg', alt: 'SK Fen Maltepe web sitesinin açılış ekranı', placeholder: false, previewVideo: '/assets/videos/sk-fen-maltepe-onizleme.mp4', video: '/assets/videos/sk-fen-maltepe-film.mp4', videoPoster: '/assets/images/projects/sk-fen-maltepe-site-poster.jpg',
    media: [{ type: 'pair', items: [{ src: '/assets/images/projects/sk-fen-maltepe-telefon-1.jpg', alt: 'SK Fen Maltepe sitesi telefonda: açılış' }, { src: '/assets/images/projects/sk-fen-maltepe-telefon-2.jpg', alt: 'SK Fen Maltepe sitesi telefonda: ikinci bölüm' }] }]
  },
  {
    formats: ['web'], slug: 'namaz-molasi', home: false, title: 'Namaz Molası', category: 'Mobil Uygulama / Android',
    group: 'work', year: '2026', tags: ['Android', 'Ürün tasarımı', 'Google Play'], role: 'Ürün Tasarımı',
    description: 'Namaz vakitlerinde telefona nazik bir mola veren, sade arayüzlü ve ücretsiz Android uygulaması. Google Play’de kapalı testte.',
    image: ph(8), alt: 'Geçici proje görseli: Namaz Molası', placeholder: true, media: []
  }
];
export const projects = allProjects.filter(p => !p.draft);
