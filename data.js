/* ============================================================
   RGN — site verisi. Yeni içerik eklemek için sadece bu dosyayı düzenle.
   Düzen (layout) değişikliği gerekmez.
   ============================================================ */
window.SITE = {
  // --- Profil -------------------------------------------------
  profile: {
    brand: "RGN",
    name: "Hamza Irgın",
    tagline: "Oyunlar, yazılım ve 3D üzerine üretiyorum.",
    bio: "Merhaba, ben Hamza. Tarayıcıda çalışan 3D oyunlar, mühendislik simülasyonları ve web projeleri geliştiriyorum. Bu site yaptıklarımın ve öğrendiklerimin kısa bir kaydı.",
    // Odak alanları (istediğin kadar ekle)
    focus: ["Oyun Geliştirme", "Yazılım Mühendisliği", "3D Modelleme", "Gerçek Zamanlı Ağ (WebRTC)"],
    // Hızlı erişim kartları: tab = hash adı
    highlights: [
      { title: "Plan & Push Soccer 3D", text: "Çok oyunculu 3D futbol oyunu — yayında.", tab: "oyunlar" },
      { title: "VSgame", text: "3D sıra tabanlı roguelike kılıç oyunu — geliştiriliyor.", tab: "oyunlar" },
      { title: "Notlar", text: "Devlog ve teknik notlar.", tab: "notlar" }
    ]
  },

  // --- Oyunlar ------------------------------------------------
  // status: "live" (Yayında) | "dev" (Geliştiriliyor)
  games: [
    {
      title: "Plan & Push Soccer 3D",
      status: "live",
      description: "Planla, it, gol at. WebRTC ile eşler arası çok oyunculu oynanan 3D futbol oyunu.",
      tags: ["3D", "Çok Oyunculu", "WebRTC"],
      url: "https://hamzairgin.github.io/plan-and-push-soccer/",
      embed: true,        // "Sayfa İçinde Önizle" butonu
      featured: true
    },
    {
      title: "VSgame",
      status: "dev",
      description: "3D sıra tabanlı roguelike kılıç dövüşü oyunu. Şu an geliştirme aşamasında.",
      tags: ["3D", "Roguelike", "Sıra Tabanlı"],
      url: null
    }
  ],

  // --- Projeler -----------------------------------------------
  // category: filtre butonları otomatik oluşturulur
  projects: [
    {
      title: "Örnek: Mühendislik Simülasyonu",
      category: "Simülasyon",
      description: "ÖRNEK KART — kendi simülasyon projenle değiştir.",
      tags: ["Python", "Fizik"],
      url: null,
      sample: true
    },
    {
      title: "Örnek: 3D Model",
      category: "3D Model",
      description: "ÖRNEK KART — Blender modellerini buraya ekle.",
      tags: ["Blender"],
      url: null,
      sample: true
    }
  ],

  // --- Notlar / Devlog ----------------------------------------
  // body: paragraflar dizisi
  notes: [
    {
      title: "RGN yayında",
      date: "2026-12-24",
      tag: "Devlog",
      body: [
        "Kişisel sitem yayına girdi. Oyunlarım, projelerim ve notlarım artık tek yerde.",
        "Yeni içerik eklemek için sadece data.js dosyasını düzenlemek yeterli."
      ]
    }
  ],

  // --- İletişim -----------------------------------------------
  contact: [
    { label: "GitHub", value: "github.com/hamzairgin", url: "https://github.com/hamzairgin" },
    { label: "E-posta", value: "hamzairgin37@gmail.com", url: "mailto:hamzairgin37@gmail.com" }
  ]
};
