export const profile = {
  name: "Oğuzhan Sancar",
  title: "Software Developer",
  focus: ["Django", "React", "REST API"],
  location: "Manisa, TR",
  openTo: "Junior backend / full-stack",
  email: "sancarhanyazilim@gmail.com",
  phone: "+90 531 496 4765",
  github: "https://github.com/sancarhan",
  githubUser: "sancarhan",
  cv: "/Oguzhan_Sancar_CV.pdf",
  about:
    "Django ve React ile web uygulamaları geliştiriyorum. REST API, kimlik doğrulama, veritabanı yönetimi ve modern frontend mimarileri üzerine çalışıyorum. Yazılıma gelmeden önce yıllarca insanlarla, ekiplerle ve disiplinle çalıştım; kodumu da aynı şekilde sade ve sorumluluk alarak yazarım.",
  skills: [
    { group: "Diller", items: ["Python", "JavaScript"] },
    { group: "Backend", items: ["Django", "Node.js", "Express", "REST API", "JWT"] },
    { group: "Frontend", items: ["React", "Vite", "React Router", "HTML5", "CSS3", "Bootstrap"] },
    { group: "Veritabanı", items: ["SQLite", "MongoDB Atlas"] },
    { group: "Araçlar", items: ["Git", "GitHub", "VS Code"] },
  ],
  experience: [
    {
      period: "2024 – 2025",
      role: "Kısım Komutanı (Bölük Astsb. Vekili)",
      org: "Türk Silahlı Kuvvetleri",
      points: ["Personel koordinasyonu ve disiplin takibi", "Operasyonel süreçlerde sorumluluk alma"],
    },
    {
      period: "2019 – 2024",
      role: "Trainer ve Teknik Destek Uzmanı",
      org: "Arena Fitness Center, Manisa",
      points: [
        "Bireysel ve grup antrenmanları, üye gelişim takibi",
        "Salon içi teknik altyapının (ses sistemi, cihazlar) kurulumu ve bakımı",
        "Müşteri memnuniyeti ve iletişim süreçleri",
      ],
    },
    {
      period: "2017",
      role: "Bilgi İşlem Sorumlusu Stajyeri",
      org: "Elginkan Vakfı, Manisa",
      points: ["Donanım ve yazılım kurulumlarında teknik destek", "Ağ bağlantıları ve yazıcı sistemleri"],
    },
  ],
  education: [
    { period: "2022 – 2023", name: "Neos Yazılım Akademi", detail: "Front-End & Back-End" },
    { period: "2019 – 2021", name: "Celal Bayar Üniversitesi", detail: "Mimari Restorasyon" },
    { period: "2013 – 2017", name: "Mesleki Teknik Anadolu Lisesi", detail: "Web Tasarım" },
  ],
};

export const projects = [
  {
    id: "car-rental",
    title: "Araba Kiralama Platformu",
    summary:
      "React (Vite) ve Node.js (Express) ile full stack araç kiralama sitesi. JWT ile giriş ve yetkilendirme, araç listeleme, detay ve rezervasyon, ImageKit ile görsel yükleme.",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT", "REST API"],
    featured: true,
  },
  {
    id: "react-ecommerce",
    title: "E-Ticaret Sitesi",
    summary: "Ürün gösterimi, kategori filtreleme, React Router ile sayfa yapısı ve ayrı bir back-end. Responsive arayüz.",
    tags: ["React", "Vite", "React Router"],
    featured: true,
  },
  {
    id: "blog",
    title: "Blog Sitesi",
    summary: "Yazı paylaşma ve kategori filtreleme. Yazı ekleme ekranında yapay zeka desteği var.",
    tags: ["React", "Vite", "AI"],
    featured: true,
  },
  {
    id: "django-ecommerce",
    title: "Django E-Ticaret",
    summary: "Modüler Django mimarisi (kullanıcı ve e-ticaret uygulamaları), SQLite, medya dosyası yönetimi.",
    tags: ["Django", "SQLite"],
  },
  {
    id: "netflix-auth",
    title: "Netflix Klonu: Kimlik Doğrulama",
    summary: "Kayıt ve giriş sistemi, güçlü parola politikası, yetkilendirme ve güvenli oturum yönetimi.",
    tags: ["Django", "Auth"],
  },
  {
    id: "quizapp",
    title: "QuizApp Eğitim Platformu",
    summary: "Soru çözme ve video içerikle desteklenen quiz tabanlı eğitim platformu. Django ORM ile veri yönetimi.",
    tags: ["Django", "SQLite"],
  },
];
