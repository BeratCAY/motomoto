// Varsayılan ürün ve duyuru verileri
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
    ozet: "Mağazamızdan alınan veya mevcut Cardo ve Knmaster interkomlarınız için ücretsiz montaj desteği.",
    icerik: "Her Cumartesi teknik birimimizde kask içi kulaklık yerleşimi, mikrofon kalibrasyonu ve güncel firmware yazılım yükleme işlemleri ücretsiz olarak yapılmaktadır. Randevu için iletişim sayfamızdan bize ulaşabilirsiniz.",
    dosyaAdi: "interkom-servis-takvimi.docx",
    dosyaTipi: "Word Belgesi"
  },
  {
    id: 104,
    baslik: "ECE 22.06 Yeni Nesil Kask Koleksiyonu Stoklarda",
    tarih: "2026-11-10",
    tarihMetin: "10 Kasım 2026",
    ozet: "Shoei NXR2 ve AGV K6 S modellerinin yeni renk seçenekleri vitrinimizde yerini aldı.",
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
  return JSON.parse(kayitli);
}

function duyurulariGetir() {
  const kayitli = localStorage.getItem("motomoto_duyurular");
  if (!kayitli) {
    localStorage.setItem("motomoto_duyurular", JSON.stringify(varsayilanDuyurular));
    return varsayilanDuyurular;
  }
  return JSON.parse(kayitli);
}