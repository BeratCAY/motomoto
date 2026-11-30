// Varsayılan ürün ve duyuru verileri (Toplam 50 Ürün)
const varsayilanUrunler = [
  {
    id: 1,
    ad: "Shoei NXR2 Kapalı Kask - Mat Siyah",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "24.500 TL",
    eskiFiyat: "27.000 TL",
    stok: "Stokta Var",
    sliderdaGoster: true,
    sliderSlogan: "ECE 22.06 Sertifikalı Aerodinamik Koruma",
    resim: "assets/pages/img/products/kask-shoei.jpg",
    aciklama: "AIM+ çok katmanlı fiber dış kabuk, gelişmiş havalandırma kanalları ve Pinlock Evo buğu önleyici vizör ile uzun yol ve yüksek hız sürüşleri için tasarlanmıştır.",
    ozellikler: {
      "Sertifika": "ECE 22.06",
      "Kabuk Yapısı": "AIM+ Organik ve Çok Katmanlı Fiber",
      "Ağırlık": "1390 gr (±50 gr)",
      "Bağlantı Tipi": "Double D-Ring"
    }
  },
  {
    id: 2,
    ad: "Alpinestars Andes v3 Drystar Touring Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "14.800 TL",
    eskiFiyat: "16.500 TL",
    stok: "Stokta Var",
    sliderdaGoster: true,
    sliderSlogan: "4 Mevsim Su Geçirmez Touring Performansı",
    resim: "assets/pages/img/products/mont-alpinestars.jpg",
    aciklama: "Drystar %100 su geçirmez ve nefes alabilir membran, çıkarılabilir termal içlik ve Nucleon Flex Plus omuz-dirsek korumaları ile her hava koşuluna uyum sağlar.",
    ozellikler: {
      "Koruma Seviyesi": "CE Seviye 1 Omuz & Dirsek (Sırtlık Uyumlu)",
      "Membran": "%100 Su Geçirmez Drystar",
      "Havalandırma": "Doğrudan Hava Giriş Fermuarları (DVS)",
      "Mevsim": "4 Mevsim (Termal İçlikli)"
    }
  },
  {
    id: 3,
    ad: "Cardo Packtalk Edge Mesh İnterkom",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "13.200 TL",
    eskiFiyat: "14.500 TL",
    stok: "Stokta Var",
    sliderdaGoster: true,
    sliderSlogan: "2. Nesil DMC Mesh ve JBL Ses Kalitesi",
    resim: "assets/pages/img/products/interkom-cardo.jpg",
    aciklama: "Manyetik Air Mount bağlantı yuvası, IP67 su geçirmezlik sertifikası, 15 kişiye kadar grup bağlantısı ve 40 mm JBL hoparlörleri ile kesintisiz iletişim sunar.",
    ozellikler: {
      "Bağlantı": "2. Nesil Dynamic Mesh & Bluetooth 5.2",
      "Menzil": "1.6 km'ye kadar (Grup 8 km)",
      "Dayanıklılık": "IP67 Su ve Toz Geçirmez",
      "Ses Sistemi": "40 mm HD JBL Hoparlör"
    }
  },
  {
    id: 4,
    ad: "AGV K6 S Karbon-Aramid Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "21.900 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/kask-agv.jpg",
    aciklama: "Sınıfının en hafif yol kasklarından biri olan AGV K6 S, karbon-aramid fiber kabuğu ve geniş görüş açısıyla hem şehir içi hem sport-touring sürüşlerde yüksek konfor sunar.",
    ozellikler: {
      "Sertifika": "ECE 22.06",
      "Kabuk Yapısı": "Karbon-Aramid Fiber",
      "Ağırlık": "1255 gr (±50 gr)",
      "İç Ped": "Antibakteriyel Ritmo & Shalimar Kumaş"
    }
  },
  {
    id: 5,
    ad: "Five RFX1 Evo Deri Yarış Eldiveni",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "8.450 TL",
    eskiFiyat: "9.200 TL",
    stok: "Sınırlı Stok",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/eldiven-five.jpg",
    aciklama: "Tam tahıllı inek ve keçi derisi kombinasyonu, havalandırmalı TPU mafsal korumaları ve Kevlar iç astarı ile maksimum sürtünme direnci sağlar.",
    ozellikler: {
      "Malzeme": "Tam Tahıllı Deri & Kevlar Astar",
      "Koruma": "TPU Mafsal & Karbon Avuç İçi Kaydırıcı",
      "Sertifika": "CE KP1",
      "Bilek Yapısı": "Çift Cırtlı Uzun Bilek"
    }
  },
  {
    id: 6,
    ad: "Sidi Adventure 2 Gore-Tex Sürüş Botu",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "16.750 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/bot-sidi.jpg",
    aciklama: "Enduro ve uzun yol sürücüleri için geliştirilen Gore-Tex membranlı, bilek destek sistemli ve kaymaz tabanlı tam koruma botu.",
    ozellikler: {
      "Membran": "Orijinal Gore-Tex Su Geçirmez",
      "Kilit Sistemi": "Mikro Ayarlanabilir Toka & Velcro",
      "Taban": "Kaymaz Kauçuk Touring/Enduro Taban",
      "Koruma": "Poliüretan Kaval & Topuk Koruması"
    }
  },
  {
    id: 7,
    ad: "Arai Quantic Kapalı Kask - Parlak Beyaz",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "26.900 TL",
    eskiFiyat: "29.500 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/kask-agv.jpg",
    aciklama: "El işçiliği PB e-cLc fiber dış kabuğu, VAS geniş vizör mekanizması ve üstün darbe sönümleme mimarisiyle sport-touring segmentinin referans kaskıdır.",
    ozellikler: {
      "Sertifika": "ECE 22.06",
      "Kabuk Yapısı": "PB e-cLc Çok Katmanlı Fiber",
      "Vizör": "VAS-V Max Vision + Pinlock Dahil",
      "Bağlantı Tipi": "Double D-Ring"
    }
  },
  {
    id: 8,
    ad: "HJC RPHA 12 Karbon Kask - Kırmızı/Siyah",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "19.400 TL",
    eskiFiyat: "21.000 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-101.jpg",
    aciklama: "Ultra hafif karbon fiber dış kabuk, rüzgar tünelinde optimize edilmiş arka spoyler ve acil durum yanak pedi çıkarma sistemi ile yüksek hız stabilitesi sunar.",
    ozellikler: {
      "Sertifika": "ECE 22.06",
      "Kabuk Yapısı": "Saf Karbon Fiber",
      "Ağırlık": "1300 gr (±50 gr)",
      "Kutu İçeriği": "Şeffaf + Koyu Vizör ve Pinlock"
    }
  },
  {
    id: 9,
    ad: "Dainese Hydraflux 2 Air D-Dry Yazlık/Mevsimlik Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "12.600 TL",
    eskiFiyat: "13.900 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-122.jpg",
    aciklama: "Yüksek hava akışı sağlayan geniş file panelleri ve çıkarılabilir D-Dry su geçirmez iç astarıyla sıcak ve değişken bahar/yaz sürüşleri için idealdir.",
    ozellikler: {
      "Koruma Seviyesi": "CE EN 1621.1 Kompozit Omuz & Dirsek",
      "Astar": "Çıkarılabilir D-Dry Su Geçirmez Membran",
      "Kumaş": "Yüksek Mukavemetli Omega File & QuickDry",
      "Mevsim": "İlkbahar / Yaz / Sonbahar"
    }
  },
  {
    id: 10,
    ad: "REV'IT! Sand 4 H2O Adventure 4 Mevsim Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "18.900 TL",
    eskiFiyat: "20.500 TL",
    stok: "Sınırlı Stok",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-123.jpg",
    aciklama: "3 katmanlı modüler yapısı, Hydratex su geçirmez membranı, çıkarılabilir termal içliği ve SEEFLEX Seviye 2 korumalarıyla zorlu macera rotalarına hazırdır.",
    ozellikler: {
      "Koruma Seviyesi": "CE Seviye 2 SEEFLEX Omuz & Dirsek",
      "Yapı": "3 Katmanlı (Dış Kabuk + Hydratex + Termal)",
      "Sürtünme Direnci": "Ripstop Güçlendirmeli Polyester",
      "Mevsim": "4 Mevsim Adventure / Touring"
    }
  },
  {
    id: 11,
    ad: "Alpinestars SMX-1 Air v2 Yazlık Deri Eldiven",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "4.250 TL",
    eskiFiyat: "4.800 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-119.jpg",
    aciklama: "Perfore keçi derisi ve 3D file panelleri sayesinde sıcak havalarda maksimum nefes alabilirlik sağlarken sert karbon mafsal korumasıyla güvenliği korur.",
    ozellikler: {
      "Malzeme": "Perfore Keçi Derisi & 3D File",
      "Koruma": "Sert Karbon Görünümlü Polimer Mafsal",
      "Dokunmatik": "İşaret Parmağında Akıllı Ekran Uyumlu Uç",
      "Bilek Yapısı": "Kısa Bilek Ergonomik Cırt"
    }
  },
  {
    id: 12,
    ad: "TCX Street 3 WP Su Geçirmez Korumalı Şehir Botu",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "7.900 TL",
    eskiFiyat: "8.600 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/bot-sidi.jpg",
    aciklama: "Günlük sneaker görünümünün altında D3O bilek korumaları, T-Dry su geçirmez membran ve Groundtrax kaymaz taban teknolojisini birleştirir.",
    ozellikler: {
      "Koruma": "D3O Darbe Emici Bilek & Burun Takviyesi",
      "Membran": "T-Dry %100 Su Geçirmez",
      "Taban": "Groundtrax Yüksek Tutuşlu Kauçuk",
      "Konfor": "OrthoLite Nefes Alabilir İç Taban"
    }
  },
  {
    id: 13,
    ad: "Knmaster KN6100 Bluetooth 5.1 Kask İnterkom",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "3.450 TL",
    eskiFiyat: "3.950 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-105.jpg",
    aciklama: "Çift Bluetooth 5.1 çipi sayesinde aynı anda navigasyon sesi ve interkom görüşmesi yapabilen, CVC gürültü engelleyicili fiyat/performans interkom seti.",
    ozellikler: {
      "Bağlantı": "Bluetooth 5.1 (Evrensel İnterkom Eşleşme)",
      "Batarya": "900 mAh (22 Saate Kadar Konuşma)",
      "Dayanıklılık": "IP67 Suya ve Toza Dayanıklı",
      "Ek Özellik": "Müzik Paylaşımı & Sesli Asistan Desteği"
    }
  },
  {
    id: 14,
    ad: "ABUS Granit Detecto XPlus 8077 Alarmlı Disk Kilidi",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "6.850 TL",
    eskiFiyat: "7.400 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-106.jpg",
    aciklama: "13.5 mm özel sertleştirilmiş çelik pim, 3D pozisyon algılama sensörü ve 100 dB yüksek sesli alarm sistemiyle motosikletiniz için en üst düzey park güvenliği sağlar.",
    ozellikler: {
      "Güvenlik Seviyesi": "ABUS Seviye 18 / 20",
      "Pim Kalınlığı": "13.5 mm Sertleştirilmiş Çelik",
      "Alarm": "100 dB 3D Hareket Sensörlü Akıllı Alarm",
      "Silindir": "ABUS XPlus Maymuncuk Korumalı Kilit"
    }
  },
  {
    id: 15,
    ad: "LS2 Thunder GP Pro Karbon Yarış Kaskı",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "16.900 TL",
    eskiFiyat: "18.500 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-102.jpg",
    aciklama: "FIM ve ECE 22.06 homologasyonlu 6K karbon fiber dış kabuk, geniş yarış vizörü ve acil durum yanak pedi sistemi ile pist ve yüksek hız sürüşlerine uygundur.",
    ozellikler: {
      "Sertifika": "ECE 22.06 & FIM Racing",
      "Kabuk Yapısı": "6K Karbon Fiber",
      "Ağırlık": "1280 gr (±50 gr)",
      "Bağlantı Tipi": "Titanyum Double D-Ring"
    }
  },
  {
    id: 16,
    ad: "Schuberth C5 Çene Açılır Touring Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "28.400 TL",
    eskiFiyat: "31.000 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-103.jpg",
    aciklama: "P/J çift homologasyonlu çene açılır yapı, düşük rüzgar sesi izolasyonu ve entegre güneş vizörü ile uzun mesafe touring sürüşlerinde üst düzey sessizlik sunar.",
    ozellikler: {
      "Sertifika": "ECE 22.06 (P/J Çift Onaylı)",
      "Kabuk Yapısı": "DFP Cam Elyaf & Karbon Takviyeli",
      "Güneş Vizörü": "Entegre Dahili Güneş Vizörü",
      "Ses İzolasyonu": "85 dB(A) @ 100 km/s"
    }
  },
  {
    id: 17,
    ad: "Nolan N80-8 Güneş Vizörlü Kapalı Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "11.200 TL",
    eskiFiyat: "12.400 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-104.jpg",
    aciklama: "Lexan polikarbonat dış kabuk, ayarlanabilir VPS güneş vizörü, AirBooster havalandırma teknolojisi ve NERS acil durum ped çıkarma sistemi içerir.",
    ozellikler: {
      "Sertifika": "ECE 22.06",
      "Kabuk Yapısı": "Yüksek Dayanımlı Lexan Polikarbonat",
      "Vizör": "Ultra Geniş Vizör + Pinlock",
      "Bağlantı Tipi": "Microlock2 Çift Kollu Toka"
    }
  },
  {
    id: 18,
    ad: "Scorpion EXO-R1 Evo Air Karbon Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "17.800 TL",
    eskiFiyat: "19.200 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/kask-shoei.jpg",
    aciklama: "Airfit şişirilebilir yanak pedi sistemi ile yüz formuna tam uyum sağlayan Ultra TCT karbon kompozit kabuklu hafif spor kask.",
    ozellikler: {
      "Sertifika": "ECE 22.06",
      "Kabuk Yapısı": "Ultra TCT Karbon Kompozit",
      "Özel Sistem": "Airfit Şişirilebilir Yanak Pedi",
      "Bağlantı Tipi": "Titanyum Double D-Ring"
    }
  },
  {
    id: 19,
    ad: "Bell Moto-9S Flex Enduro / Cross Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "19.600 TL",
    eskiFiyat: "",
    stok: "Sınırlı Stok",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/kask-agv.jpg",
    aciklama: "3 katmanlı Flex darbe yönetim astarı, manyetik Magnefusion yanak pedleri ve geniş gözlük açıklığı ile arazi ve enduro sürüşleri için üretilmiştir.",
    ozellikler: {
      "Sertifika": "ECE 22.06 & DOT",
      "Kabuk Yapısı": "3K Karbon & Kompozit Fiber",
      "Havalandırma": "Velocity Flow Havalandırma Kanalları",
      "Kullanım": "Enduro / Motocross / Off-Road"
    }
  },
  {
    id: 20,
    ad: "Shark Spartan RS Karbon Kapalı Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "16.400 TL",
    eskiFiyat: "17.900 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-101.jpg",
    aciklama: "4 noktadan kilitlenen VZ300 optik sınıf 1 vizörü, çok eksenli karbon/cam elyaf kabuğu ve dahili UV380 güneş vizörü ile yüksek sürüş konforu sunar.",
    ozellikler: {
      "Sertifika": "ECE 22.06",
      "Kabuk Yapısı": "Çok Eksenli Karbon & Fiber",
      "Vizör": "Optik Sınıf 1 + Pinlock 120 Max Vision",
      "Güneş Vizörü": "UV380 Çizilmez Dahili Vizör"
    }
  },
  {
    id: 21,
    ad: "MT Helmets KRE+ Karbon FIM Onaylı Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "14.900 TL",
    eskiFiyat: "16.200 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-102.jpg",
    aciklama: "MotoGP standartlarında FIM yarış sertifikasına sahip karbon fiber dış kabuk, hızlı vizör değişim mekanizması ve yüksek aerodinamik denge.",
    ozellikler: {
      "Sertifika": "ECE 22.06 & FIM FRHPhe-01",
      "Kabuk Yapısı": "100% Karbon Fiber",
      "Ağırlık": "1320 gr (±50 gr)",
      "Bağlantı Tipi": "Double D-Ring"
    }
  },
  {
    id: 22,
    ad: "Kabuto F-17 Aerodinamik Sport Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "18.200 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-103.jpg",
    aciklama: "Japon mühendisliği Wake Stabilizer hava yönlendirici kanatçıklar ve A.C.T.-EVO yüksek mukavemetli fiber kabuk ile rüzgar direncini minimuma indirir.",
    ozellikler: {
      "Sertifika": "ECE 22.06 & JIS",
      "Kabuk Yapısı": "A.C.T.-EVO Kompozit Fiber",
      "İç Astar": "Coolmax Nem Emici Çıkarılabilir Ped",
      "Bağlantı Tipi": "Double D-Ring"
    }
  },
  {
    id: 23,
    ad: "Airoh Commander 2 Dual-Sport Enduro Kask",
    kategori: "kask",
    kategoriAdi: "Kasklar",
    fiyat: "15.750 TL",
    eskiFiyat: "17.100 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-104.jpg",
    aciklama: "Hem terekli enduro hem tereksiz naked/touring formunda kullanılabilen 3'ü 1 arada modüler yapı, A3S buğu önleme sistemi ve geniş görüş açısı.",
    ozellikler: {
      "Sertifika": "ECE 22.06",
      "Kabuk Yapısı": "HPC Kompozit Fiber",
      "Modülerlik": "Çıkarılabilir Terek & Vizör",
      "Güneş Vizörü": "Entegre Güneş Vizörü"
    }
  },
  {
    id: 24,
    ad: "Alpinestars GP Plus R v4 Deri Racing Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "23.900 TL",
    eskiFiyat: "26.000 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/mont-alpinestars.jpg",
    aciklama: "1.3 mm yarış sınıfı tam tahıllı sığır derisi, dış omuz DFS sürtünme kaydırıcıları ve Tech-Air hava yastığı uyumlu esnek panellerle donatılmıştır.",
    ozellikler: {
      "Malzeme": "1.3 mm Tam Tahıllı Sığır Derisi",
      "Koruma": "Nucleon Flex Plus & Dış DFS Kaydırıcı",
      "Uyumluluk": "Tech-Air 5 Airbag Sistemi Uyumlu",
      "Sertifika": "CE AAA Sınıfı Koruma"
    }
  },
  {
    id: 25,
    ad: "Dainese Racing 4 Perforated Deri Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "24.500 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-120.jpg",
    aciklama: "Lazer delikli havalandırmalı Tutu sığır derisi, değiştirilebilir alüminyum omuz plakaları ve S1 bi-elastik kumaş paneller ile sportif ergonomi sağlar.",
    ozellikler: {
      "Malzeme": "Perfore Tutu Sığır Derisi",
      "Omuz Koruma": "Değiştirilebilir Alüminyum Plaka",
      "İç Astar": "Nefes Alabilir Nanofeel Gümüş İyon Astar",
      "Sertifika": "CE EN 17092 AA"
    }
  },
  {
    id: 26,
    ad: "REV'IT! Eclipse 2 Yazlık Fileli Korumalı Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "7.450 TL",
    eskiFiyat: "8.200 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-121.jpg",
    aciklama: "Ön, arka ve kol bölgelerindeki geniş polyester file panelleriyle en sıcak yaz günlerinde bile maksimum hava sirkülasyonu sağlayan hafif şehir montu.",
    ozellikler: {
      "Koruma Seviyesi": "SEESMART CE Seviye 1 Omuz & Dirsek",
      "Kumaş": "600D Polyester & Yüksek Hava Geçirgen File",
      "Mevsim": "Yazlık",
      "Görünürlük": "Lamine Reflektif Logolar"
    }
  },
  {
    id: 27,
    ad: "Spidi Warrior H2Out 4 Mevsim Touring Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "16.200 TL",
    eskiFiyat: "17.800 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-122.jpg",
    aciklama: "Su geçirmez ve rüzgar kesici H2Out membran, çıkarılabilir 100 gr termal astar ve dış Warrior omuz korumaları ile dört mevsim kullanıma uygundur.",
    ozellikler: {
      "Membran": "Su Geçirmez Nefes Alabilir H2Out",
      "Koruma": "Force-Tech CE Omuz & Dirsek + Warrior Shield",
      "Mevsim": "4 Mevsim (Çıkarılabilir Termal Astar)",
      "Ayar": "Ergofit Bel ve Kol Sıkılaştırma Kayışları"
    }
  },
  {
    id: 28,
    ad: "Klim Carlsbad Gore-Tex Adventure Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "34.500 TL",
    eskiFiyat: "37.900 TL",
    stok: "Sınırlı Stok",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-123.jpg",
    aciklama: "2 katmanlı Gore-Tex Performance Shell dış katman, omuz ve dirseklerde 630D Cordura® takviyeler ve D3O Seviye 2 tam koruma paketi ile kıtalararası rotalar için tasarlandı.",
    ozellikler: {
      "Membran": "Gore-Tex Guaranteed To Keep You Dry",
      "Koruma Seviyesi": "D3O CE Seviye 2 Omuz, Dirsek & Sırt Dahil",
      "Kumaş": "FPL400 & 630D Cordura Takviyeli",
      "Havalandırma": "8 Adet Fermuarlı Hava Kanalı"
    }
  },
  {
    id: 29,
    ad: "Furygan Titan D3O Korumalı Softshell Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "9.850 TL",
    eskiFiyat: "10.900 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-124.jpg",
    aciklama: "Günlük şehir kullanımına uygun rüzgar ve yağmur dirençli 3 katmanlı softshell dış kumaş, esnek D3O korumalar ve çıkarılabilir kapüşon.",
    ozellikler: {
      "Koruma": "D3O Omuz & Dirsek Korumaları",
      "Kumaş": "3 Katmanlı Su İtici Softshell",
      "İç Astar": "Çıkarılabilir Termal Yelek",
      "Tarz": "Urban / Şehir İçi Kullanım"
    }
  },
  {
    id: 30,
    ad: "Bering Lady Odyssée 4 Mevsim Kadın Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "11.400 TL",
    eskiFiyat: "12.500 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/mont-alpinestars.jpg",
    aciklama: "Kadın anatomisine özel kesim, BWTECH Classic su geçirmez membran, Shelltech termal içlik ve ayarlanabilir Protect Flex Alpha dirsek korumaları.",
    ozellikler: {
      "Kalıp": "Body Fit Kadın Ergonomik Kesim",
      "Membran": "BWTECH Su Geçirmez & Nefes Alabilir",
      "Koruma": "CE Seviye 1 Alpha Omuz & Dirsek",
      "Mevsim": "4 Mevsim"
    }
  },
  {
    id: 31,
    ad: "IXON Cooler Yazlık Yüksek Hava Akışlı Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "6.900 TL",
    eskiFiyat: "7.600 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-120.jpg",
    aciklama: "Hafif yapısı, IX-Profex Seviye 1 nefes alabilir ince korumaları ve geniş file yüzeyleri ile yaz aylarında konforlu şehir sürüşleri sunar.",
    ozellikler: {
      "Koruma": "IX-Profex CE Seviye 1 Omuz & Dirsek",
      "Kumaş": "600D Polyester & Hard Mesh File",
      "Ağırlık": "Ultra Hafif Tasarım",
      "Mevsim": "Yazlık"
    }
  },
  {
    id: 32,
    ad: "Macna Vosges RTX Su Geçirmez Kışlık Mont",
    kategori: "mont",
    kategoriAdi: "Korumalı Montlar",
    fiyat: "13.750 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-121.jpg",
    aciklama: "Raintex su geçirmez membran, çıkarılabilir kalın termal astar, Night Eye gece görüş reflektör panelleri ve Easy Cuff bilek bağlantı sistemi.",
    ozellikler: {
      "Membran": "Raintex Su Geçirmez Nefes Alabilir",
      "Görünürlük": "Night Eye Yüksek Reflektif Teknoloji",
      "Koruma": "CE Seviye 1 RISC Omuz & Dirsek",
      "Mevsim": "Sonbahar / Kış / İlkbahar"
    }
  },
  {
    id: 33,
    ad: "Dainese Full Metal 6 Karbon-Titanyum Eldiven",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "14.200 TL",
    eskiFiyat: "15.600 TL",
    stok: "Sınırlı Stok",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-117.jpg",
    aciklama: "MotoGP sürücülerinin kullandığı karbon fiber ve titanyum mafsal korumaları, keçi derisi avuç içi ve Aramid elyaf dikişleriyle zirve koruma sunar.",
    ozellikler: {
      "Koruma": "Karbon Fiber & Titanyum Mafsal Plakaları",
      "Malzeme": "Keçi Derisi & Aramid Fiber Dikiş",
      "Parmak Yapısı": "DCP Serçe Parmak Burkulma Önleyici",
      "Sertifika": "CE Cat. II - EN 13594 Seviye 1 KP"
    }
  },
  {
    id: 34,
    ad: "REV'IT! Sand 4 Yazlık Adventure Eldiven",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "4.650 TL",
    eskiFiyat: "5.100 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-118.jpg",
    aciklama: "TPR esnek parmak eklem korumaları, yüksek hava akışlı 3D air mesh üst yüzey ve dokunmatik ekran uyumlu parmak uçlarıyla sıcak hava maceralarına uygundur.",
    ozellikler: {
      "Malzeme": "Keçi Derisi & 3D Air Mesh",
      "Koruma": "Enjekte TPR Mafsal & Avuç İçi Kaydırıcı",
      "Mevsim": "İlkbahar / Yaz",
      "Dokunmatik": "Connect Finger Tip Uyumlu"
    }
  },
  {
    id: 35,
    ad: "Held Air n Dry II Gore-Tex Çift Bölmeli Eldiven",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "9.900 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-119.jpg",
    aciklama: "2-in-1 teknolojisi sayesinde tek eldivende hem serin tutan astarsız yazlık bölme hem de %100 su geçirmez Gore-Tex kışlık bölme sunar.",
    ozellikler: {
      "Teknoloji": "Gore-Tex 2-in-1 Çift Bölme Sistemi",
      "Avuç İçi": "Aşınmaya Dayanıklı Kanguru Derisi",
      "Koruma": "Sert Plastik Mafsal & SuperFabric Takviye",
      "Ek Özellik": "Sol İşaret Parmağında Vizör Sileceği"
    }
  },
  {
    id: 36,
    ad: "Alpinestars WR-2 v2 Gore-Tex Kışlık Eldiven",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "6.450 TL",
    eskiFiyat: "7.100 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/eldiven-five.jpg",
    aciklama: "Gore-Tex su geçirmez membran ve Primaloft Silver termal yalıtım dolgusu ile dondurucu kış sürüşlerinde elleri sıcak ve kuru tutar.",
    ozellikler: {
      "Membran": "Gore-Tex %100 Su Geçirmez",
      "Yalıtım": "Primaloft Silver Termal Dolgu",
      "Koruma": "SP Lite Mafsal Koruması",
      "Mevsim": "Kışlık"
    }
  },
  {
    id: 37,
    ad: "Five WFX Skin GTX Su Geçirmez Deri Eldiven",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "7.200 TL",
    eskiFiyat: "7.900 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-115.jpg",
    aciklama: "Yumuşak tam tahıllı Nappa keçi derisi, Gore-Tex nefes alabilir su geçirmez zar ve Thinsulate termal astarı zarif şehir tasarımıyla buluşturur.",
    ozellikler: {
      "Malzeme": "Tam Tahıllı Nappa Keçi Derisi",
      "Membran": "Gore-Tex + Thinsulate Termal Astar",
      "Koruma": "Deri Kaplı PU Mafsal & TPR Avuç Kaydırıcı",
      "Mevsim": "Sonbahar / Kış"
    }
  },
  {
    id: 38,
    ad: "Alpinestars Supertech R Yarış Çizmesi",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "21.800 TL",
    eskiFiyat: "23.500 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-111.jpg",
    aciklama: "Çıkarılabilir biyomekanik iç patik sistemi, değiştirilebilir magnezyum burun kaydırıcıları ve yüksek esnekliğe sahip mikrofiber gövde.",
    ozellikler: {
      "Koruma": "Çıkarılabilir Biyomekanik İç Patik",
      "Malzeme": "Yüksek Teknoloji Mikrofiber Gövde",
      "Kaydırıcı": "Değiştirilebilir TPU/Alüminyum Burun Slider",
      "Sertifika": "CE EN 13634:2017"
    }
  },
  {
    id: 39,
    ad: "Dainese Torque 3 Out Air Spor Sürüş Botu",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "17.400 TL",
    eskiFiyat: "18.900 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-112.jpg",
    aciklama: "D-Axial mafsallı bilek burkulma önleme sistemi, değiştirilebilir magnezyum topuk ve burun plakaları ile sıcak havalarda ferahlık sağlayan perfore yapı.",
    ozellikler: {
      "Koruma": "D-Axial TPU Bilek Koruma Sistemi",
      "Havalandırma": "Perfore Mikrofiber & Hava Kanalları",
      "Kaydırıcı": "Değiştirilebilir Magnezyum Slider",
      "Kapanış": "Arka Fermuar & Hızlı Bağcık Sistemi"
    }
  },
  {
    id: 40,
    ad: "Forma Adventure Low Gore-Tex Kısa Enduro Botu",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "11.850 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-113.jpg",
    aciklama: "Yağlı tam tahıllı deri dış yüzey, Drytex su geçirmez membran, çift ayarlanabilir GH plastik tokalar ve arazi tutuşlu taban.",
    ozellikler: {
      "Malzeme": "Yağlı Tam Tahıllı Sığır Derisi",
      "Membran": "Su Geçirmez Nefes Alabilir Drytex",
      "Taban": "Çift Yoğunluklu Kaymaz Enduro Taban",
      "Koruma": "TPU Bilek & Vites Pedi Takviyesi"
    }
  },
  {
    id: 41,
    ad: "Sidi Performer Mid Spor Kısa Sürüş Botu",
    kategori: "eldiven-bot",
    kategoriAdi: "Eldiven & Botlar",
    fiyat: "9.600 TL",
    eskiFiyat: "10.500 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-114.jpg",
    aciklama: "Orta bilek yüksekliği sayesinde hem spor sürüşlerde koruma hem de motosikletten indikten sonra yürüyüş konforu sunan Technomicro bot.",
    ozellikler: {
      "Malzeme": "Suya Dayanıklı Technomicro Mikrofiber",
      "Koruma": "İç ve Dış Bilek Pedleri & Topuk Koruma",
      "Kaydırıcı": "Değiştirilebilir Naylon Burun Slider",
      "Taban": "Kaymaz Kauçuk Spor Taban"
    }
  },
  {
    id: 42,
    ad: "Sena 50S Harman Kardon Mesh İnterkom",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "14.600 TL",
    eskiFiyat: "15.900 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/interkom-cardo.jpg",
    aciklama: "SOUND BY Harman Kardon hoparlör ve mikrofon mimarisi, tek tıkla Open Mesh ve Group Mesh iletişimi, 20 dakikada 3.5 saatlik hızlı şarj desteği.",
    ozellikler: {
      "Ses Sistemi": "SOUND BY Harman Kardon HD Hoparlör",
      "Bağlantı": "Mesh 2.0 & Bluetooth 5.0",
      "Menzil": "2 km (6+ Sürücü ile 8 km'ye Kadar)",
      "Kontrol": "Eldiven Dostu Jog Dial Tekerlek & Sesli Komut"
    }
  },
  {
    id: 43,
    ad: "Cardo Freecom 4X JBL 4 Kişilik İnterkom",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "10.400 TL",
    eskiFiyat: "11.500 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-105.jpg",
    aciklama: "4 sürücüye kadar canlı Bluetooth interkom bağlantısı, 40 mm JBL ses profilleri, doğal sesli komut algılama ve su geçirmez ince gövde.",
    ozellikler: {
      "Kapasite": "4 Sürücüye Kadar (1.2 km Menzil)",
      "Ses Sistemi": "40 mm JBL Hoparlör & Otomatik Ses Ayarı",
      "Dayanıklılık": "Tam Su Geçirmez Gövde",
      "Güncelleme": "Kablosuz OTA Yazılım Güncelleme"
    }
  },
  {
    id: 44,
    ad: "Interphone U-Com 16 Ultra İnce Mesh İnterkom",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "9.800 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-106.jpg",
    aciklama: "Piyasadaki en ince Mesh 2.0 iletişim ünitelerinden biri olup tüm kask tasarımlarına aerodinamik olarak uyum sağlar ve 24 kişiye kadar grup sürüşünü destekler.",
    ozellikler: {
      "Bağlantı": "Mesh 2.0 & Bluetooth 5.0",
      "Grup Kapasitesi": "24 Kişiye Kadar Mesh İletişim",
      "Hoparlör": "40 mm HD Bass Hoparlör",
      "Dayanıklılık": "IP67 Su Geçirmezlik"
    }
  },
  {
    id: 45,
    ad: "SW-Motech PRO Daypack Manyetik Depo Üstü Çanta",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "7.650 TL",
    eskiFiyat: "8.300 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-107.jpg",
    aciklama: "1680D balistik naylon gövde, 5 litreden 8 litreye genişleyebilen hacim, su geçirmez yağmurluk kılıfı ve güçlü manyetik taban sabitleme.",
    ozellikler: {
      "Hacim": "5 - 8 Litre Genişleyebilir",
      "Malzeme": "1680D Balistik Naylon & EVA Taban",
      "Bağlantı": "Güçlü Mıknatıslı Çelik Depo Uyumu",
      "Aksesuar": "Su Geçirmez Yağmurluk & Kablo Çıkışı"
    }
  },
  {
    id: 46,
    ad: "Givi Trekker Outback 42L Alüminyum Arka Çanta",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "16.900 TL",
    eskiFiyat: "18.400 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-108.jpg",
    aciklama: "1.5 mm kalınlığında doğal alüminyum gövde, güçlendirilmiş teknopolimer köşe korumaları ve 1 adet tam kapalı kask alabilen 42 litre iç hacim.",
    ozellikler: {
      "Hacim": "42 Litre (1 Kapalı Kask Kapasiteli)",
      "Malzeme": "1.5 mm Eloksallı Alüminyum",
      "Sistem": "Monokey® Cam-Side Sabitleme",
      "Kilit": "Security Lock Güvenlik Silindiri"
    }
  },
  {
    id: 47,
    ad: "Kriega US-30 Drypack Su Geçirmez Kuyruk Çanta",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "8.950 TL",
    eskiFiyat: "",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-109.jpg",
    aciklama: "420D Cordura® Lite dış kabuk, çıkarılabilir beyaz su geçirmez iç astar ve tüm motosiklet selelerine bağlanabilen evrensel kanca sistemi.",
    ozellikler: {
      "Hacim": "30 Litre %100 Su Geçirmez",
      "Malzeme": "420D Cordura Lite & Hypalon Takviye",
      "Modülerlik": "Diğer US Serisi Çantalarla Birleşebilir",
      "Taşıma": "Omuz Askısı ve El Tutamağı Dahil"
    }
  },
  {
    id: 48,
    ad: "Oxford Boss Alarm 14mm Disk Kilidi ve Hatırlatıcı",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "3.250 TL",
    eskiFiyat: "3.700 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/interkom-cardo.jpg",
    aciklama: "Sold Secure Gold onaylı 14 mm sertleştirilmiş çelik kelepçe, 100 dB titreşim duyarlı alarm modülü ve gidon hatırlatma kablosu kutuya dahildir.",
    ozellikler: {
      "Güvenlik": "Sold Secure Gold Sertifikalı",
      "Pim Çapı": "14 mm Sertleştirilmiş Çelik",
      "Alarm": "100 dB Darbe ve Hareket Sensörlü",
      "Kutu İçeriği": "3 Anahtar + Hatırlatma Kablosu + Pil"
    }
  },
  {
    id: 49,
    ad: "Motul C2+ Chain Lube Road Zincir Bakım Spreyi Seti",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "1.150 TL",
    eskiFiyat: "1.350 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-105.jpg",
    aciklama: "O-Ring, X-Ring ve Z-Ring zincirlerle tam uyumlu PTFE katkılı beyaz zincir yağı (400 ml), C1 zincir temizleyici ve 3 taraflı zincir temizleme fırçası seti.",
    ozellikler: {
      "Set İçeriği": "Motul C2+ Yağ (400ml) + C1 Temizleyici + Fırça",
      "Uyumluluk": "O-Ring / X-Ring / Z-Ring Zincirler",
      "Özellik": "Yüksek Hızda Sıçrama Yapmayan PTFE Formül",
      "Kullanım": "Yol, Touring ve Naked Motosikletler"
    }
  },
  {
    id: 50,
    ad: "Quad Lock Motosiklet Gidon Telefon Tutucu + Titreşim Modülü",
    kategori: "interkom",
    kategoriAdi: "İnterkom & Aksesuar",
    fiyat: "4.450 TL",
    eskiFiyat: "4.950 TL",
    stok: "Stokta Var",
    sliderdaGoster: false,
    sliderSlogan: "",
    resim: "assets/pages/img/products/ekipman-106.jpg",
    aciklama: "Çift kademeli patentli kilitleme mekanizması, 22-32 mm gidon uyumlu CNC alüminyum bağlantı ayağı ve telefon kamerasını koruyan titreşim sönümleyici modül.",
    ozellikler: {
      "Kilit Sistemi": "Patentli Çift Kademeli Mekanik Kilit",
      "Koruma": "Yüksek Frekanslı Titreşim Sönümleyici Dahil",
      "Malzeme": "CNC İşlenmiş Eloksallı Alüminyum",
      "Gidon Uyumu": "22mm, 25mm, 28mm ve 32mm Ara Parçalar"
    }
  }
];

const varsayilanDuyurular = [
  {
    id: 106,
    baslik: "Kış Sezonu Termal Ekipmanlarda %20 İndirim Başladı",
    tarih: "2026-11-25",
    tarihMetin: "25 Kasım 2026",
    ozet: "Drystar ve Gore-Tex serisi tüm 4 mevsim mont ve eldivenlerde geçerli sezon indirimi mağazamızda.",
    icerik: "Soğuk ve yağışlı hava koşullarında sürüş güvenliğini artırmak amacıyla seçili Alpinestars, Dainese ve Sidi kışlık ekipmanlarında %20 net indirim kampanyamız başlamıştır. Kampanya stoklarla sınırlı olup hem İzmit mağazamızda hem de online siparişlerde geçerlidir.",
    dosyaAdi: "kis-kampanya-katalogu.pdf",
    dosyaTipi: "PDF Belgesi"
  },
  {
    id: 105,
    baslik: "Ücretsiz İnterkom Montaj ve Yazılım Güncelleme Günleri",
    tarih: "2026-11-18",
    tarihMetin: "18 Kasım 2026",
    ozet: "Mağazamızdan alınan veya mevcut Cardo, Sena ve Knmaster interkomlarınız için ücretsiz montaj desteği.",
    icerik: "Her Cumartesi teknik birimimizde kask içi kulaklık yerleşimi, mikrofon kalibrasyonu ve güncel firmware yazılım yükleme işlemleri ücretsiz olarak yapılmaktadır. Randevu için iletişim sayfamızdan bize ulaşabilirsiniz.",
    dosyaAdi: "interkom-servis-takvimi.docx",
    dosyaTipi: "Word Belgesi"
  },
  {
    id: 104,
    baslik: "ECE 22.06 Yeni Nesil Kask Koleksiyonu Stoklarda",
    tarih: "2026-11-10",
    tarihMetin: "10 Kasım 2026",
    ozet: "Shoei, Arai, Schuberth, AGV ve HJC modellerinin yeni sezon koleksiyonu vitrinimizde yerini aldı.",
    icerik: "Avrupa Birliği güncel darbe emilim standartlarını karşılayan ECE 22.06 sertifikalı yeni sezon kasklarımız tüm beden seçenekleriyle mağazamızda denenebilir durumdadır. Kask alımlarında Pinlock buğu önleyici cam kutu içeriğine dahildir.",
    dosyaAdi: "ece-22-06-guvenlik-tablosu.pdf",
    dosyaTipi: "PDF Belgesi"
  },
  {
    id: 103,
    baslik: "Kocaeli Motosiklet Kulüplerine Özel Grup İndirimi",
    tarih: "2026-10-28",
    tarihMetin: "28 Ekim 2026",
    ozet: "Üniversite ve şehir kulüplerine üye sürücülere tüm koruma ekipmanlarında %15 sabit indirim.",
    icerik: "Kocaeli bölgesindeki motosiklet toplulukları ve üniversite kulübü üyeleri, üyelik kartlarını göstererek kask, mont, dizlik ve eldiven alışverişlerinde %15 kurumsal indirim avantajından yararlanabilirler.",
    dosyaAdi: "kulup-anlasma-formu.docx",
    dosyaTipi: "Word Belgesi"
  },
  {
    id: 102,
    baslik: "İzmit Merkez Mağazamız Pazar Günleri de Hizmetinizde",
    tarih: "2026-10-15",
    tarihMetin: "15 Ekim 2026",
    ozet: "Hafta sonu sürüş rotası öncesinde ekipman ihtiyaçlarınız için Pazar 11:00 - 18:00 arası açığız.",
    icerik: "Hafta içi yoğunluktan dolayı mağazamıza gelemeyen sürücülerimiz için Yahya Kaptan şubemiz Pazar günleri 11:00 - 18:00 saatleri arasında hizmet vermeye başlamıştır.",
    dosyaAdi: "calisma-saatleri-afis.jpg",
    dosyaTipi: "Görsel (JPG)"
  },
  {
    id: 101,
    baslik: "2.500 TL ve Üzeri Siparişlerde Aynı Gün Ücretsiz Kargo",
    tarih: "2026-10-02",
    tarihMetin: "02 Ekim 2026",
    ozet: "Saat 15:00'e kadar verilen ekipman siparişleriniz aynı gün sigortalı kargo ile yola çıkıyor.",
    icerik: "Türkiye'nin tüm illerine 2.500 TL ve üzeri alışverişlerde ücretsiz ve sigortalı kargo gönderimi yapılmaktadır. Beden değişimlerinde ilk kargo ücreti firmamız tarafından karşılanmaktadır.",
    dosyaAdi: "kargo-ve-iade-kosullari.pdf",
    dosyaTipi: "PDF Belgesi"
  }
];

function urunleriGetir() {
  const kayitli = localStorage.getItem("motomoto_urunler");
  if (!kayitli) {
    localStorage.setItem("motomoto_urunler", JSON.stringify(varsayilanUrunler));
    return varsayilanUrunler;
  }
  const liste = JSON.parse(kayitli);
  let degisti = false;
    varsayilanUrunler.forEach(function (v) {
    const mevcut = liste.find(function (u) { return Number(u.id) === Number(v.id); });
    if (!mevcut) {
      liste.push(v);
      degisti = true;
    } else if (mevcut.resim !== v.resim) {
      mevcut.resim = v.resim;
      degisti = true;
    }
  });
  if (degisti) {
    localStorage.setItem("motomoto_urunler", JSON.stringify(liste));
  }
  return liste;
}

function duyurulariGetir() {
  const kayitli = localStorage.getItem("motomoto_duyurular");
  if (!kayitli) {
    localStorage.setItem("motomoto_duyurular", JSON.stringify(varsayilanDuyurular));
    return varsayilanDuyurular;
  }
  return JSON.parse(kayitli);
}



