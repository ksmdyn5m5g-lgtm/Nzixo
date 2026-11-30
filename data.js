// FICTIONAL DEMO DATA — no real organisations, prices or schedules.
window.NZIXO = {
  parent: { name: "Puan Aisyah", city: "Shah Alam, Selangor",
    kids: [
      { id: "adam", name: "Adam", age: 9, stage: "Year 3 (SK)", interests: ["coding", "robotics"] },
      { id: "nur", name: "Nur", age: 14, stage: "Form 2 (SMK)", interests: ["art", "science"] }
    ] },
  tags: ["coding", "robotics", "art", "science", "language", "sport"],
  offers: [
    { id: 1, title: "Scratch Jr. Saturdays", org: "Demo Community Hub", tag: "coding", ages: [7, 11], area: "Shah Alam", lang: ["BM", "EN"], day: "Sat", time: "10:00", rm: 0, support: true },
    { id: 2, title: "Robot Builders Club", org: "Demo Science Centre", tag: "robotics", ages: [8, 12], area: "Petaling Jaya", lang: ["EN"], day: "Sun", time: "09:30", rm: 60, support: false },
    { id: 3, title: "Python for Teens", org: "Demo University Outreach", tag: "coding", ages: [13, 17], area: "Shah Alam", lang: ["EN", "BM"], day: "Sat", time: "14:00", rm: 0, support: true },
    { id: 4, title: "Watercolour & Batik Basics", org: "Demo Arts Collective", tag: "art", ages: [10, 17], area: "Kuala Lumpur", lang: ["BM", "EN", "中文"], day: "Sun", time: "11:00", rm: 45, support: false },
    { id: 5, title: "Weekend Science Lab", org: "Demo Polytechnic", tag: "science", ages: [12, 17], area: "Shah Alam", lang: ["BM"], day: "Sat", time: "09:00", rm: 20, support: true },
    { id: 6, title: "Bahasa Tamil Story Circle", org: "Demo Library", tag: "language", ages: [6, 12], area: "Klang", lang: ["தமிழ்", "BM"], day: "Sun", time: "15:00", rm: 0, support: true },
    { id: 7, title: "Futsal Juniors", org: "Demo Sports Club", tag: "sport", ages: [9, 15], area: "Shah Alam", lang: ["BM", "EN"], day: "Wed", time: "17:30", rm: 35, support: false }
  ],
  i18n: {
    EN: { tag: "Extracurricular learning guide for Malaysia", sub: "One place for children, teens, parents and institutions to find clubs, classes and programmes — free, low-cost or sponsored — near home.",
      demo: "Parent demo", who: "Choose a child", area: "Area", any: "Anywhere", free: "Free / sponsored only", results: "matches", add: "Add to plan", added: "In plan ✓",
      plan: "This week's plan", empty: "Nothing yet — add a programme.", month: "Est. monthly cost", fake: "Demo uses fictional data.",
      principles: "Built for Malaysia", p1: "Bahasa Malaysia, English, 中文, தமிழ்", p2: "Free and sponsored options shown first", p3: "Nationwide: from Peninsular towns to Sabah & Sarawak", p4: "No chatbot for children — parents and teachers stay in control",
      aud: "Who it is for", a1: "Children 6–12", a2: "Teens 13–17", a3: "Parents & guardians", a4: "Schools, libraries & institutions", age: "yrs", sponsored: "Free / sponsored" },
    BM: { tag: "Panduan pembelajaran luar kurikulum untuk Malaysia", sub: "Satu tempat untuk kanak-kanak, remaja, ibu bapa dan institusi mencari kelab, kelas dan program — percuma, murah atau tajaan — berhampiran rumah.",
      demo: "Demo ibu bapa", who: "Pilih anak", area: "Kawasan", any: "Mana-mana", free: "Percuma / tajaan sahaja", results: "padanan", add: "Tambah ke pelan", added: "Dalam pelan ✓",
      plan: "Pelan minggu ini", empty: "Belum ada — tambah satu program.", month: "Anggaran kos sebulan", fake: "Demo menggunakan data rekaan.",
      principles: "Dibina untuk Malaysia", p1: "Bahasa Malaysia, English, 中文, தமிழ்", p2: "Pilihan percuma dan tajaan dipaparkan dahulu", p3: "Seluruh negara: dari pekan Semenanjung hingga Sabah & Sarawak", p4: "Tiada chatbot untuk kanak-kanak — ibu bapa dan guru kekal mengawal",
      aud: "Untuk siapa", a1: "Kanak-kanak 6–12", a2: "Remaja 13–17", a3: "Ibu bapa & penjaga", a4: "Sekolah, perpustakaan & institusi", age: "thn", sponsored: "Percuma / tajaan" }
  }
};
