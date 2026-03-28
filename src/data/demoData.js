export const SEKTORLER = [
  {
    id: "yazilim",
    ad: "Yazılım Geliştirme",
    ikon: "💻",
    aciklama: "Backend, frontend, mobil uygulama geliştirme",
    beklenenYetkinlikler: ["problem-çözme", "algoritmik-düşünme", "takım-çalışması", "öğrenme-hızı", "iletişim"],
  },
  {
    id: "veri-analizi",
    ad: "Veri Analizi & BI",
    ikon: "📊",
    aciklama: "Veri madenciliği, raporlama, karar destek",
    beklenenYetkinlikler: ["analitik-düşünme", "dikkat-ayrıntı", "iletişim", "problem-çözme", "zaman-yönetimi"],
  },
  {
    id: "pazarlama",
    ad: "Dijital Pazarlama",
    ikon: "📣",
    aciklama: "SEO, sosyal medya, içerik pazarlama",
    beklenenYetkinlikler: ["yaratıcılık", "iletişim", "analitik-düşünme", "takım-çalışması", "uyum-yeteneği"],
  },
  {
    id: "finans",
    ad: "Finans & Muhasebe",
    ikon: "💰",
    aciklama: "Finansal analiz, bütçeleme, raporlama",
    beklenenYetkinlikler: ["analitik-düşünme", "dikkat-ayrıntı", "zaman-yönetimi", "iletişim", "dürüstlük"],
  },
  {
    id: "insan-kaynaklari",
    ad: "İnsan Kaynakları",
    ikon: "🤝",
    aciklama: "İşe alım, eğitim, performans yönetimi",
    beklenenYetkinlikler: ["iletişim", "empati", "takım-çalışması", "zaman-yönetimi", "problem-çözme"],
  },
];

export const ADU_DERSLER = [
  // Yazılım
  { kod: "BİL-301", ad: "Algoritma Tasarımı", kredi: 3, bolum: "Bilgisayar Müh.", yetkinlikler: ["algoritmik-düşünme", "problem-çözme"] },
  { kod: "BİL-402", ad: "Yazılım Proje Yönetimi", kredi: 3, bolum: "Bilgisayar Müh.", yetkinlikler: ["takım-çalışması", "zaman-yönetimi"] },
  { kod: "BİL-315", ad: "İnsan-Bilgisayar Etkileşimi", kredi: 3, bolum: "Bilgisayar Müh.", yetkinlikler: ["iletişim", "yaratıcılık"] },
  // Veri
  { kod: "İST-301", ad: "Uygulamalı İstatistik", kredi: 3, bolum: "İstatistik", yetkinlikler: ["analitik-düşünme", "dikkat-ayrıntı"] },
  { kod: "EKO-402", ad: "Ekonometri", kredi: 3, bolum: "İktisat", yetkinlikler: ["analitik-düşünme", "problem-çözme"] },
  { kod: "MAN-410", ad: "Veri Analitiği ve Karar Destek", kredi: 3, bolum: "İşletme", yetkinlikler: ["analitik-düşünme", "iletişim"] },
  // Pazarlama
  { kod: "PAZ-305", ad: "Dijital Pazarlama Stratejileri", kredi: 3, bolum: "İşletme", yetkinlikler: ["yaratıcılık", "analitik-düşünme"] },
  { kod: "İLT-302", ad: "Kurumsal İletişim", kredi: 3, bolum: "İletişim", yetkinlikler: ["iletişim", "uyum-yeteneği"] },
  // Finans
  { kod: "FİN-301", ad: "Finansal Analiz", kredi: 3, bolum: "İşletme", yetkinlikler: ["analitik-düşünme", "dikkat-ayrıntı"] },
  { kod: "MUH-402", ad: "Maliyet Muhasebesi", kredi: 3, bolum: "İşletme", yetkinlikler: ["dikkat-ayrıntı", "zaman-yönetimi"] },
  // Genel
  { kod: "KİŞ-101", ad: "Kişisel Gelişim ve Kariyer Planlaması", kredi: 2, bolum: "Genel", yetkinlikler: ["öğrenme-hızı", "uyum-yeteneği", "empati"] },
  { kod: "EKİP-201", ad: "Takım Dinamikleri ve Liderlik", kredi: 2, bolum: "Genel", yetkinlikler: ["takım-çalışması", "iletişim", "empati"] },
  { kod: "ZMN-201", ad: "Zaman ve Stres Yönetimi", kredi: 2, bolum: "Genel", yetkinlikler: ["zaman-yönetimi", "uyum-yeteneği"] },
];

export const YETKINLIK_ETIKETLERI = {
  "problem-çözme": "Problem Çözme",
  "algoritmik-düşünme": "Algoritmik Düşünme",
  "takım-çalışması": "Takım Çalışması",
  "öğrenme-hızı": "Hızlı Öğrenme",
  "iletişim": "İletişim",
  "analitik-düşünme": "Analitik Düşünme",
  "dikkat-ayrıntı": "Ayrıntıya Dikkat",
  "yaratıcılık": "Yaratıcılık",
  "zaman-yönetimi": "Zaman Yönetimi",
  "uyum-yeteneği": "Uyum Yeteneği",
  "empati": "Empati",
  "dürüstlük": "Dürüstlük & Etik",
};
