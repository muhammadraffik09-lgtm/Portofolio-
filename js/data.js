/* ============ DATA PROYEK ============
   GANTI data dummy ini.
   img  : URL gambar preview ("" = pola otomatis)
   live : link "Lihat Live Project"
   code : link "Studi Kasus / Repository"                                      */
const projects = [
  { id:1, title:"Dasbor Observabilitas", cat:"Web App", year:2026, color:"#FF5722",
    img:"", // GANTI: mis. "img/dashboard.jpg"
    problem:"Tim SRE berpindah-pindah antara lima tool untuk melacak error, log, dan latensi saat insiden.",
    solution:"Satu dasbor real-time yang menggabungkan metrik dan log, dengan pencarian cepat dan alert yang bisa ditindaklanjuti.",
    role:"Frontend Lead", stack:["React","TypeScript","WebSocket","D3","Vite"],
    live:"https://example.com/observability",          // GANTI
    code:"https://github.com/username/observability" }, // GANTI
  { id:2, title:"Gerbang API Pembayaran", cat:"Backend", year:2026, color:"#1D6FE0",
    img:"",
    problem:"Integrasi tiga penyedia pembayaran membuat kode tersebar dan sulit diuji.",
    solution:"Gerbang API dengan satu antarmuka, idempotency key, dan retry otomatis. Latensi p95 turun menjadi 120 ms.",
    role:"Backend Engineer", stack:["Go","PostgreSQL","Redis","Docker","Kubernetes"],
    live:"https://example.com/payments-gateway",
    code:"https://example.com/case/payments-gateway" },
  { id:3, title:"pinjam.cli", cat:"Open Source", year:2025, color:"#2fb457",
    img:"",
    problem:"Developer lokal kesulitan membuat dokumen pinjaman dummy untuk menguji sistem fintech.",
    solution:"CLI yang menghasilkan data sintetis Indonesia (NIK, rekening, riwayat) dari satu perintah. Dipakai 40+ tim.",
    role:"Maintainer", stack:["Rust","clap","GitHub Actions"],
    live:"https://example.com/pinjam-cli",
    code:"https://github.com/username/pinjam-cli" },
  { id:4, title:"Portal Klinik Sehat", cat:"Web App", year:2025, color:"#E6B800",
    img:"",
    problem:"Pasien antre lama karena pendaftaran masih manual dan jadwal dokter sering berubah.",
    solution:"PWA pendaftaran dan jadwal dengan notifikasi push, tetap berjalan di koneksi lambat.",
    role:"Full-stack Developer", stack:["Next.js","Prisma","tRPC","PWA"],
    live:"https://example.com/klinik",
    code:"https://example.com/case/klinik" },
  { id:5, title:"Pipeline CI Hemat", cat:"Backend", year:2024, color:"#8a8a86",
    img:"",
    problem:"Build CI memakan 25 menit dan biaya runner membengkak.",
    solution:"Cache berlapis dan build paralel memangkas waktu menjadi 6 menit dan biaya sekitar 60%.",
    role:"DevOps Engineer", stack:["GitHub Actions","Bazel","Terraform","AWS"],
    live:"https://example.com/ci",
    code:"https://github.com/username/ci-pipeline" }
];
