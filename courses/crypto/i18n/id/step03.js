// Bahasa Indonesia: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Simpan hash lambat, bukan password",
    "summary": "Database berisi 1 juta user bocor. Disimpan sebagai plaintext, semua password terbuka; sebagai SHA-256, GPU menguji miliaran tebakan per detik; sebagai bcrypt, cracking merayap.",
    "nodes": {
      "atk": {
        "label": "Penyerang",
        "sub": "DB bocor · 1 GPU",
        "tag": "penyerang"
      },
      "plain": {
        "label": "Plaintext",
        "sub": "sunshine1",
        "tag": "disimpan"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "4b1a…e07c",
        "tag": "disimpan"
      },
      "bc": {
        "label": "bcrypt, cost 12",
        "sub": "$2b$12$…",
        "tag": "disimpan"
      }
    },
    "edges": {
      "a-p": "tinggal baca"
    },
    "steps": [
      {
        "title": "1 juta baris bocor",
        "text": [
          "Tabel user sebuah toko dicuri: 1 juta email beserta password. Isi kolom password menentukan seberapa parah ini.",
          "Kalau disimpan sebagai <b>plaintext</b>, tak ada yang perlu di-crack. Semua password langsung terbuka, dan banyak yang dipakai ulang di email dan akun bank."
        ],
        "metrics": [
          {
            "label": "User",
            "value": "1.000.000"
          },
          {
            "label": "Terbuka",
            "value": "100%"
          }
        ],
        "flows": [
          "1 jt password"
        ]
      },
      {
        "title": "Hash cepat hanya sedikit memperlambat",
        "text": [
          "Disimpan sebagai SHA-256, kolomnya tampak teracak. Tapi penyerang bisa meng-hash password yang mungkin dan membandingkannya.",
          "SHA-256 adalah <b>hash cepat</b>: satu GPU modern menghitung sekitar 10 miliar per detik. Daftar 1 miliar password umum makan sekitar 0,1 dtk per user."
        ],
        "metrics": [
          {
            "label": "Kecepatan GPU (kira-kira)",
            "value": "≈ 10¹⁰ / dtk"
          },
          {
            "label": "1 miliar tebakan",
            "value": "≈ 0,1 dtk"
          }
        ],
        "flows": [
          "tebak"
        ]
      },
      {
        "title": "Hash yang sengaja lambat",
        "text": [
          "bcrypt dibuat untuk lambat, dan <b>cost factor</b>-nya mengatur seberapa lambat. Pada cost 12, satu hash makan sekitar 0,25 dtk di CPU server.",
          "GPU yang sama kini hanya sanggup sekitar seribu tebakan per detik. Semua angka di sini kasar; tergantung hardware-nya."
        ],
        "metrics": [
          {
            "label": "SHA-256 (kira-kira)",
            "value": "≈ 10¹⁰ / dtk"
          },
          {
            "label": "bcrypt 12 (kira-kira)",
            "value": "≈ 10³ / dtk"
          }
        ],
        "flows": [
          "tebak"
        ]
      },
      {
        "title": "Hitung saja",
        "text": [
          "Dengan bcrypt, 1 miliar tebakan makan sekitar 11 hari untuk satu user. Untuk semua 1 juta user, sekitar 30.000 tahun-GPU.",
          "Password lemah seperti 123456 tetap jebol, karena ada di urutan teratas daftar. Tapi <b>sebagian besar</b> tabel tetap tak terjangkau."
        ],
        "subs": {
          "sha": "seluruh tabel: ≈ 1 hari",
          "bc": "seluruh tabel: ≈ 30.000 tahun-GPU"
        },
        "metrics": [
          {
            "label": "Per user, bcrypt",
            "value": "≈ 11 hari"
          },
          {
            "label": "Semua user",
            "value": "≈ 30.000 tahun-GPU"
          }
        ],
        "flows": [
          "jebol",
          "masih jalan"
        ]
      },
      {
        "title": "Kamu bayar sekali, mereka bayar per tebakan",
        "text": [
          "Login sungguhan membebani server-mu satu hash bcrypt: 0,25 dtk, sekali. Penyerang membayar harga itu untuk setiap tebakan.",
          "Saat hardware makin cepat, naikkan <b>cost</b>-nya: tiap +1 menggandakan kerja."
        ],
        "takeaway": "Simpan password dengan hash lambat yang bisa diatur, jangan plaintext atau hash cepat.",
        "metrics": [
          {
            "label": "Login-mu",
            "value": "≈ 0,25 dtk"
          },
          {
            "label": "Cost 12 → 13",
            "value": "kerja 2×"
          }
        ],
        "flows": [
          "instan",
          "cepat",
          "lambat"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah tim menyimpan SHA-512(password) dan bilang \"SHA-512 lebih kuat dari SHA-256, jadi kita aman\". Apa masalah sebenarnya?",
        "options": [
          "SHA-512 bisa dibalik",
          "Hash serbaguna apa pun itu cepat, jadi tebakan tetap murah; pakai bcrypt, scrypt, atau Argon2id",
          "Digest SHA-512 terlalu panjang untuk disimpan",
          "Tidak ada: SHA-512 aman untuk password"
        ],
        "why": "Cracking password itu menebak, bukan membalik. Hash cepat membuat penyerang bisa menguji miliaran tebakan per detik; hash password yang lambat membuat tiap tebakan mahal."
      },
      {
        "q": "bcrypt pada cost 12 makan 0,25 dtk. Kecepatan hardware berlipat dua. Apa yang harus kamu lakukan?",
        "options": [
          "Ganti ke SHA-256",
          "Naikkan cost ke 13 untuk menggandakan kerja lagi",
          "Turunkan cost ke 11 supaya login tetap cepat"
        ],
        "why": "Cost factor itu eksponensial: +1 menggandakan kerja, yang mengembalikan waktu per hash ke posisi semula."
      }
    ]
  },
  "salt": {
    "title": "Salt mematikan tabel prakomputasi",
    "summary": "Tiga user sama-sama memilih \"sunshine1\". Tanpa salt hash-nya identik dan tabel prakomputasi langsung menjebolnya; dengan salt acak masing-masing, tiap hash unik.",
    "nodes": {
      "u1": {
        "label": "Ana",
        "sub": "sunshine1"
      },
      "u2": {
        "label": "Ben",
        "sub": "sunshine1"
      },
      "u3": {
        "label": "Chen",
        "sub": "sunshine1"
      },
      "salt": {
        "label": "Salt",
        "sub": "16 byte acak per user"
      },
      "h": {
        "label": "Hash",
        "sub": "hash(password)",
        "tag": "hash"
      },
      "db": {
        "label": "Tabel user",
        "sub": "a1f9… · a1f9… · a1f9…"
      },
      "rt": {
        "label": "Tabel lookup",
        "sub": "hash prakomputasi",
        "tag": "penyerang"
      }
    },
    "edges": {
      "r-d": "cari"
    },
    "steps": [
      {
        "title": "Password sama, hash sama",
        "text": [
          "Ana, Ben, dan Chen semuanya memilih sunshine1. Situsnya menyimpan hash(password), tanpa tambahan apa pun: hash <b>tanpa salt</b>.",
          "Hashing itu deterministik, jadi ketiga baris berisi nilai yang sama."
        ],
        "metrics": [
          {
            "label": "Hash berbeda",
            "value": "1 untuk 3 user"
          }
        ],
        "flows": [
          "sunshine1",
          "sunshine1",
          "sunshine1",
          "a1f9…"
        ]
      },
      {
        "title": "Baris yang sama membocorkan informasi",
        "text": [
          "Penyerang yang memegang tabel melihat tiga user berbagi password, dan kemungkinan itu password yang umum.",
          "Jebol satu baris, jebol ketiganya. Hash identik mengubah satu tebakan jadi banyak <b>kecocokan</b>."
        ],
        "metrics": [
          {
            "label": "Tebakan perlu",
            "value": "1"
          },
          {
            "label": "Akun jebol",
            "value": "3"
          }
        ],
        "callout": "a1f9… muncul 3 kali: jebol sekali, menang 3×"
      },
      {
        "title": "Hash sekali, jebol selamanya",
        "text": [
          "Lebih buruk lagi, penyerang tak perlu meng-hash sama sekali. Ia sudah menghitung hash miliaran password umum sekali, dulu sekali.",
          "Cracking kini hanya lookup. Tabel prakomputasi, seperti <b>rainbow table</b>, bekerja terhadap setiap database tanpa salt yang memakai hash itu."
        ],
        "metrics": [
          {
            "label": "Kerja per database",
            "value": "≈ 0"
          }
        ],
        "flows": [
          "a1f9… = sunshine1"
        ]
      },
      {
        "title": "Tambahkan salt acak per user",
        "text": [
          "Saat sign-up, buat 16 byte acak untuk tiap user: sebuah <b>salt</b>. Simpan hash(salt ‖ password) dan taruh salt di baris yang sama; ia tidak rahasia.",
          "Kini ketiga hash tak punya kesamaan apa pun."
        ],
        "subs": {
          "h": "hash(salt ‖ password)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [
          {
            "label": "Hash berbeda",
            "value": "3 untuk 3 user"
          }
        ],
        "flows": [
          "salt",
          "7c02…",
          "e95b…",
          "30da…"
        ]
      },
      {
        "title": "Tabelnya kini tak berguna",
        "text": [
          "Tabel prakomputasi harus dibangun ulang untuk setiap salt yang mungkin: ada 2¹²⁸. Penyerang harus <b>mulai dari nol</b> untuk tiap user.",
          "Salt tidak membuat satu tebakan lebih lambat, jadi pasangkan dengan hash lambat. bcrypt, scrypt, dan Argon2 menambahkan salt untukmu."
        ],
        "takeaway": "Salt acak unik per user, ditambah hash lambat.",
        "metrics": [
          {
            "label": "Tabel prakomputasi",
            "value": "tak berguna"
          },
          {
            "label": "Kerja",
            "value": "× tiap user"
          }
        ],
        "flows": [
          "tak cocok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Seorang developer memakai satu salt tetap untuk semua user, disimpan di file config. Apa yang masih salah?",
        "options": [
          "Tidak ada: salt ya salt",
          "User dengan password sama tetap mendapat hash sama, dan satu tabel untuk salt itu menjebol semua orang",
          "Salt harus dirahasiakan, bukan di config",
          "Salt tetap membuat hashing lebih lambat"
        ],
        "why": "Salt hanya membantu kalau unik per user. Satu salt bersama hanya berarti penyerang membangun satu tabel baru dan memakainya untuk seluruh database."
      },
      {
        "q": "Di mana salt tiap user harus disimpan?",
        "options": [
          "Di vault terpisah yang rahasia",
          "Di samping hash, di baris yang sama",
          "Tidak di mana pun: buat baru di tiap login"
        ],
        "why": "Salt bukan rahasia; kamu butuh salt untuk menghitung ulang hash saat login. Tugasnya adalah unik, bukan tersembunyi."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "KDF memory-hard: scrypt dan Argon2",
    "summary": "Argon2id dengan 64 MB dan 3 pass makan sekitar 0,5 dtk per login, dan GPU 24 GB hanya bisa menjalankan beberapa ratus tebakan sekaligus, bukan ribuan.",
    "nodes": {
      "login": {
        "label": "Login-mu",
        "sub": "satu user, satu coba"
      },
      "argon": {
        "label": "Argon2id",
        "sub": "64 MB · 3 pass",
        "tag": "KDF"
      },
      "mem": {
        "label": "Memori",
        "sub": "diisi, lalu dibaca ulang"
      },
      "gpu": {
        "label": "GPU cracking",
        "sub": "16.384 core · 24 GB",
        "tag": "penyerang"
      },
      "slots": {
        "label": "Tebakan berjalan",
        "sub": "≈ 16.000 sekaligus"
      }
    },
    "edges": {
      "g-s": "paralel"
    },
    "steps": [
      {
        "title": "GPU menang dengan ribuan sekaligus",
        "text": [
          "GPU punya ribuan core kecil. Hash yang butuh sedikit memori, seperti SHA-256 atau bahkan bcrypt (sekitar 4 KB), bisa jalan di sebagian besar core itu bersamaan.",
          "<b>Paralelisme</b> itulah keunggulan nyata penyerang atas satu CPU server-mu."
        ],
        "metrics": [
          {
            "label": "Core GPU",
            "value": "16.384"
          }
        ],
        "flows": [
          "tebak"
        ]
      },
      {
        "title": "Buat tiap tebakan butuh banyak memori",
        "text": [
          "Fungsi <b>memory-hard</b> memaksa tiap komputasi mengisi blok RAM besar dan membacanya kembali dalam urutan tak terduga. scrypt dan Argon2 bekerja seperti ini.",
          "Memakai lebih sedikit memori hanya mungkin dengan banyak menghitung ulang, yang makan lebih banyak waktu."
        ],
        "metrics": [
          {
            "label": "Memori per tebakan",
            "value": "64 MB"
          },
          {
            "label": "Pass",
            "value": "3"
          }
        ],
        "flows": [
          "sunshine1",
          "tulis 64 MB",
          "baca ulang"
        ]
      },
      {
        "title": "Cukup murah untuk server-mu",
        "text": [
          "Dengan 64 MB dan 3 pass, satu login makan sekitar 0,5 dtk di server, lalu memorinya dibebaskan. <b>Parameter</b> ini disimpan di dalam string hash, jadi kamu bisa menaikkannya nanti."
        ],
        "metrics": [
          {
            "label": "Waktu login (kira-kira)",
            "value": "≈ 0,5 dtk"
          }
        ],
        "flows": [
          "login",
          "64 MB"
        ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "GPU kehabisan memori, bukan core",
        "text": [
          "Penyerang juga harus memberi 64 MB untuk tiap tebakan. GPU 24 GB memuat 24 GB ÷ 64 MB = 384 tebakan sekaligus.",
          "Sebagian besar dari 16.384 core-nya menganggur. Memori adalah <b>bottleneck</b>-nya, dan memori mahal untuk ditambah, bahkan di chip khusus."
        ],
        "subs": {
          "slots": "≈ 384 sekaligus"
        },
        "metrics": [
          {
            "label": "Sebelum",
            "value": "≈ 16.000 sekaligus"
          },
          {
            "label": "Argon2id 64 MB",
            "value": "≈ 384 sekaligus"
          }
        ],
        "flows": [
          "tebak"
        ]
      },
      {
        "title": "Apa yang dipakai",
        "text": [
          "Pilih <b>Argon2id</b> untuk sistem baru; 64 MB dengan 3 pass adalah salah satu setelan yang direkomendasikan di RFC 9106. scrypt pilihan kedua yang baik, lalu bcrypt.",
          "PBKDF2 hanya time-hard; pakai bila standar seperti FIPS mewajibkannya, dengan jumlah iterasi tinggi."
        ],
        "takeaway": "Lambat saja tidak cukup melawan GPU: buat tiap tebakan juga butuh memori.",
        "flows": [
          "64 MB",
          "tebak"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kamu mengatur Argon2id dengan 256 MB per hash. GPU cracking punya 24 GB. Kira-kira berapa tebakan yang bisa jalan sekaligus?",
        "options": [
          "Sekitar 16.000",
          "Sekitar 96",
          "Sekitar 384",
          "Sekitar 24"
        ],
        "why": "24 GB ÷ 256 MB ≈ 96. Makin banyak memori yang dibutuhkan tiap tebakan, makin sedikit yang muat di kartu itu bersamaan."
      },
      {
        "q": "Kenapa bcrypt lebih lemah dari Argon2id melawan GPU, meski waktu per hash-nya mirip?",
        "options": [
          "bcrypt tak punya salt",
          "bcrypt hanya butuh beberapa KB memori, jadi banyak tebakan bisa jalan paralel",
          "Output hash bcrypt lebih pendek"
        ],
        "why": "bcrypt itu lambat, tapi kecil memorinya. Argon2id membiarkanmu memilih memory cost besar, yang membatasi berapa tebakan yang bisa jalan sekaligus."
      }
    ]
  }
});
