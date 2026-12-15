// Bahasa Indonesia: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Gembok, sidik jari, segel",
    "summary": "Ana mengirim email tagihan $500 ke Ben lewat Wi-Fi kafe. Eve membacanya, Mallory mengubahnya, dan tiap alat kripto menghentikan serangan yang berbeda.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "tagihan: $500"
      },
      "wifi": {
        "label": "Wi-Fi kafe",
        "sub": "siapa pun di dekat",
        "tag": "jaringan"
      },
      "ben": {
        "label": "Ben",
        "sub": "membayar tagihan"
      },
      "eve": {
        "label": "Eve",
        "sub": "membaca traffic",
        "tag": "penyerang"
      },
      "mal": {
        "label": "Mallory",
        "sub": "mengubah traffic",
        "tag": "penyerang"
      },
      "tools": {
        "label": "Kotak alat",
        "sub": "(kosong)"
      }
    },
    "edges": {
      "a-w": "tagihan",
      "w-b": "tagihan",
      "w-e": "salin",
      "m-w": "ubah"
    },
    "steps": [
      {
        "title": "Tagihan melintasi jaringan terbuka",
        "text": [
          "Ana mengirim tagihan ke Ben: bayar $500 ke rekening banknya. Tagihan itu lewat Wi-Fi kafe, tempat siapa pun di dekat situ bisa melihat atau mengubah paketnya.",
          "Kriptografi memberi beberapa <b>janji</b> yang terpisah. Mari lihat serangan mana yang dihentikan tiap janji."
        ],
        "metrics": [
          {
            "label": "Tagihan",
            "value": "$500"
          }
        ],
        "flows": [
          "$500",
          "$500"
        ]
      },
      {
        "title": "Eve membaca semuanya",
        "text": [
          "Eve hanya mendengarkan. Ia menyalin tagihan itu dan kini tahu rekening bank Ana dan siapa saja kliennya.",
          "Janji yang dilanggar adalah <b>kerahasiaan</b>: hanya Ana dan Ben yang boleh bisa membacanya."
        ],
        "metrics": [
          {
            "label": "Kerahasiaan",
            "value": "dilanggar"
          }
        ],
        "flows": [
          "$500",
          "salin"
        ],
        "callout": "Bayar $500 ke IBAN DE89 3704…"
      },
      {
        "title": "Mallory mengubah jumlahnya",
        "text": [
          "Mallory lebih parah: ia duduk di tengah dan menulis ulang $500 menjadi $5.000, dengan nomor rekeningnya sendiri.",
          "Ben tak bisa tahu. Janji yang dilanggar adalah <b>integritas</b>: pesan tiba persis seperti yang dikirim."
        ],
        "metrics": [
          {
            "label": "Integritas",
            "value": "dilanggar"
          },
          {
            "label": "Ben membayar",
            "value": "$5.000"
          }
        ],
        "flows": [
          "$500",
          "ubah",
          "$5.000"
        ]
      },
      {
        "title": "Gembok: enkripsi",
        "text": [
          "Ana dan Ben berbagi secret key. Ana mengacak tagihan dengannya: <b>enkripsi</b>. Kini Eve hanya menyalin noise.",
          "Hati-hati: gembok menyembunyikan isi, tapi sendirian ia tidak membuktikan bahwa tak ada yang mengutak-atiknya."
        ],
        "subs": {
          "ana": "enkripsi dengan key",
          "eve": "hanya melihat noise",
          "tools": "gembok: rahasia"
        },
        "metrics": [
          {
            "label": "Kerahasiaan",
            "value": "terjaga"
          }
        ],
        "flows": [
          "9f3a…",
          "9f3a…"
        ],
        "callout": "9f3a 1c77 e0b2 … (noise)"
      },
      {
        "title": "Sidik jari: hash",
        "text": [
          "Ana melampirkan <b>hash</b> dari tagihan, sidik jari yang pendek. Perubahan apa pun pada tagihan mengubahnya.",
          "Tapi siapa pun bisa menghitung hash. Mallory mengubah jumlahnya, menghitung sidik jari baru, dan cek Ben tetap lolos."
        ],
        "subs": {
          "tools": "gembok: rahasia · hash: perubahan"
        },
        "metrics": [
          {
            "label": "Perubahan tak sengaja",
            "value": "ketahuan"
          },
          {
            "label": "Mallory",
            "value": "tak terhenti"
          }
        ],
        "flows": [
          "$5.000 + hash baru",
          "cek lolos"
        ]
      },
      {
        "title": "Segel: MAC atau signature",
        "text": [
          "Segel adalah sidik jari yang hanya bisa dibuat pemegang key. <b>MAC</b> mencampurkan key bersama ke dalam tag; digital signature memakai private key Ana.",
          "Mallory tak bisa menghitung ulang segel untuk $5.000, jadi Ben menolak perubahan itu."
        ],
        "takeaway": "Hanya segel ber-key yang menghentikan penyerang yang bisa mengubah dan menghitung ulang.",
        "subs": {
          "ben": "tolak segel buruk",
          "mal": "perubahan ditolak",
          "tools": "gembok: rahasia · hash: perubahan · segel: pengirim"
        },
        "metrics": [
          {
            "label": "Integritas",
            "value": "terjaga"
          },
          {
            "label": "Keaslian",
            "value": "terjaga"
          }
        ],
        "flows": [
          "$5.000, segel lama",
          "segel gagal"
        ]
      },
      {
        "title": "Tiap alat memenuhi satu janji",
        "text": [
          "Sistem nyata seperti HTTPS menggabungkan ketiganya: enkripsi untuk kerahasiaan, segel untuk integritas dan asal.",
          "Saat memilih alat, tanyakan dulu <b>janji mana</b> yang kamu butuhkan. Kebanyakan bug kripto datang dari memakai gembok di tempat yang butuh segel, atau sebaliknya."
        ],
        "takeaway": "Gembok menyembunyikan, sidik jari mendeteksi perubahan, segel membuktikan pengirim.",
        "subs": {
          "ben": "membayar $500"
        },
        "metrics": [
          {
            "label": "Kerahasiaan",
            "value": "gembok"
          },
          {
            "label": "Integritas",
            "value": "segel"
          },
          {
            "label": "Asal",
            "value": "segel"
          }
        ],
        "flows": [
          "digembok + disegel",
          "$500"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah perusahaan mengenkripsi backup-nya tapi tak pernah menambahkan MAC atau signature. Serangan mana yang TIDAK dicegah?",
        "options": [
          "Seseorang membaca file backup",
          "Seseorang diam-diam mengubah file backup",
          "Seseorang menebak isi file dari ciphertext"
        ],
        "why": "Enkripsi memberi kerahasiaan. Mendeteksi perubahan butuh perlindungan integritas: MAC, signature, atau cipher yang terautentikasi."
      },
      {
        "q": "Halaman download mencantumkan hash SHA-256 di samping file, keduanya dari server yang sama yang sudah diretas. Apa yang dibuktikan hash itu?",
        "options": [
          "Bahwa file-nya asli",
          "Tidak ada yang berguna: penyerang bisa mengganti keduanya",
          "Bahwa server-nya asli"
        ],
        "why": "Hash tidak punya key, jadi siapa pun yang bisa mengubah file juga bisa memasang hash yang cocok. Membuktikan asal butuh segel: MAC atau signature."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Key rahasia, desain publik",
    "summary": "Penyerang punya spesifikasi AES lengkap dan ciphertext-nya; hanya key 128 bit yang tidak ada, dan mencoba semua key butuh sekitar 10¹⁹ tahun.",
    "nodes": {
      "design": {
        "label": "Desain AES",
        "sub": "terbit, ditinjau",
        "tag": "publik"
      },
      "key": {
        "label": "Secret key",
        "sub": "128 bit acak",
        "tag": "rahasia"
      },
      "enc": {
        "label": "Enkripsi",
        "sub": "AES-128",
        "tag": "cipher"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "dikirim terbuka"
      },
      "atk": {
        "label": "Penyerang",
        "sub": "tahu AES, bukan key",
        "tag": "penyerang"
      },
      "rig": {
        "label": "Mesin cracking",
        "sub": "10¹² key / detik",
        "tag": "penyerang"
      }
    },
    "edges": {
      "d-e": "algoritma",
      "k-e": "key",
      "e-c": "ciphertext",
      "d-a": "baca spek",
      "r-c": "coba key"
    },
    "steps": [
      {
        "title": "Dua input: desain dan key",
        "text": [
          "Cipher seperti AES punya dua bagian: algoritma, yang publik, dan key, yang hanya kamu ketahui.",
          "<b>Prinsip Kerckhoffs</b>: sistem harus tetap aman meski semua hal selain key itu publik."
        ],
        "metrics": [
          {
            "label": "Publik",
            "value": "algoritma"
          },
          {
            "label": "Rahasia",
            "value": "hanya key"
          }
        ],
        "flows": [
          "AES",
          "key",
          "9f3a…"
        ]
      },
      {
        "title": "Anggap penyerang tahu desainnya",
        "text": [
          "Penyerang membaca spek AES, mengunduh kode open-source, dan menangkap ciphertext-nya. Itu tidak apa-apa.",
          "Menyembunyikan algoritma, <b>security through obscurity</b>, gagal begitu ada yang me-reverse-engineer-nya, dan desain rahasia tak pernah ditinjau publik."
        ],
        "flows": [
          "spek"
        ],
        "callout": "Aku punya spek, kode, dan ciphertext. Tanpa key."
      },
      {
        "title": "Yang tersisa: menebak key",
        "text": [
          "Tanpa celah di AES, satu-satunya serangan adalah <b>brute force</b>: mencoba key satu per satu sampai ciphertext terdekripsi jadi sesuatu yang masuk akal.",
          "Mesin ini mencoba satu triliun (10¹²) key setiap detik."
        ],
        "metrics": [
          {
            "label": "Key mungkin",
            "value": "2¹²⁸ ≈ 3,4×10³⁸"
          },
          {
            "label": "Kecepatan",
            "value": "10¹² / dtk"
          }
        ],
        "flows": [
          "key #1",
          "key #2",
          "key #3"
        ]
      },
      {
        "title": "10¹⁹ tahun",
        "text": [
          "3,4×10³⁸ key dengan 10¹² per detik itu sekitar 3,4×10²⁶ detik: kira-kira <b>10¹⁹ tahun</b> untuk mencoba semuanya.",
          "Umur alam semesta sekitar 1,4×10¹⁰ tahun. Satu miliar mesin seperti ini tetap butuh sepuluh miliar tahun."
        ],
        "takeaway": "Key 128 bit tak bisa di-brute-force. Penyerang mencari kelemahan lain.",
        "metrics": [
          {
            "label": "Waktu coba semua",
            "value": "≈ 10¹⁹ tahun"
          },
          {
            "label": "Umur semesta",
            "value": "1,4×10¹⁰ tahun"
          }
        ],
        "flows": [
          "masih menebak"
        ]
      },
      {
        "title": "Key 40 bit jebol dalam sedetik",
        "text": [
          "Di tahun 1990-an, aturan ekspor AS membatasi sebagian produk ke key 40 bit, yang disebut kripto <b>export-grade</b>.",
          "2⁴⁰ itu sekitar 1,1×10¹² key: mesin yang sama mencoba semuanya dalam sekitar satu detik."
        ],
        "subs": {
          "key": "40 bit (export grade)"
        },
        "metrics": [
          {
            "label": "Key mungkin",
            "value": "2⁴⁰ ≈ 1,1×10¹²"
          },
          {
            "label": "Waktu coba semua",
            "value": "≈ 1 detik"
          }
        ],
        "flows": [
          "ketemu"
        ]
      },
      {
        "title": "Tiap bit menggandakan kerja",
        "text": [
          "Naik dari 40 ke 128 bit tidak membuat serangan 3 kali lebih sulit: ia jadi 2⁸⁸ kali lebih sulit, karena tiap bit tambahan <b>menggandakan</b> jumlah key.",
          "Jadi biarkan desainnya publik, key-nya rahasia, dan key-nya panjang."
        ],
        "takeaway": "Algoritma publik, key rahasia, key panjang.",
        "subs": {
          "key": "128 bit acak"
        },
        "metrics": [
          {
            "label": "40 → 128 bit",
            "value": "kerja 2⁸⁸ ×"
          }
        ],
        "flows": [
          "key 128 bit",
          "9f3a…"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DES memakai key 56 bit. Dengan 10¹² key per detik, kira-kira berapa lama mencoba semuanya?",
        "options": [
          "Sekitar 20 jam",
          "Sekitar 2.000 tahun",
          "Sekitar 10¹⁹ tahun",
          "Sekitar satu detik"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ key ÷ 10¹² per detik ≈ 72.000 detik, sekitar 20 jam. Karena itulah DES dipensiunkan."
      },
      {
        "q": "Seorang vendor berkata: \"Cipher kami proprietary dan rahasia, jadi lebih aman daripada AES.\" Apa jawaban terbaik?",
        "options": [
          "Setuju: penyerang tak bisa menyerang apa yang tak terlihat",
          "Desain rahasia akhirnya bocor dan tak pernah ditinjau publik; hanya key yang harus rahasia",
          "Hanya kalau key-nya lebih dari 128 bit"
        ],
        "why": "Prinsip Kerckhoffs: anggap penyerang tahu algoritmanya. Cipher publik yang banyak diteliti dipercaya justru karena banyak ahli gagal menjebolnya."
      }
    ]
  }
});
