// Bahasa Indonesia: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Hash adalah sidik jari",
    "summary": "Kamu mengunduh ISO Linux 4 GB dan mencocokkannya dengan SHA-256 yang dipublikasikan: 32 byte yang berubah total jika satu bit saja dari file berubah.",
    "nodes": {
      "iso": {
        "label": "linux.iso",
        "sub": "unduhan 4 GB"
      },
      "bad": {
        "label": "Salinan rusak",
        "sub": "satu bit terbalik"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "fungsi hash",
        "tag": "hash"
      },
      "dig": {
        "label": "Digest-mu",
        "sub": "32 byte"
      },
      "pub": {
        "label": "Hash resmi",
        "sub": "halaman rilis, HTTPS"
      }
    },
    "edges": {
      "i-s": "baca 4 GB",
      "s-d": "digest",
      "p-d": "bandingkan",
      "b-s": "baca 4 GB",
      "d-i": "dibalik?"
    },
    "steps": [
      {
        "title": "Apakah file 4 GB ini yang asli?",
        "text": [
          "Kamu mengunduh installer Linux 4 GB dari sebuah mirror. Beberapa bit bisa rusak, atau mirror-nya bisa menyajikan file yang sudah diutak-atik.",
          "<b>Fungsi hash</b> seperti SHA-256 membaca setiap byte dan mengeluarkan digest pendek: sidik jari dari file itu."
        ],
        "metrics": [
          {
            "label": "Input",
            "value": "4 GB"
          },
          {
            "label": "Digest",
            "value": "32 byte"
          }
        ],
        "flows": [
          "4 GB",
          "e3b7…41fa"
        ]
      },
      {
        "title": "Input sama, digest sama, ukuran tetap",
        "text": [
          "Hash file yang sama lagi dan kamu mendapat 64 karakter hex yang persis sama. Hashing itu <b>deterministik</b>.",
          "File 1 byte dan file 4 GB sama-sama menghasilkan 256 bit. Ukuran digest tak pernah bergantung pada input."
        ],
        "subs": {
          "dig": "256 bit · e3b7…41fa"
        },
        "flows": [
          "4 GB sama",
          "e3b7…41fa"
        ],
        "callout": "Ke-1: e3b7…41fa · Ke-2: e3b7…41fa"
      },
      {
        "title": "Bandingkan dengan hash resmi",
        "text": [
          "Proyeknya memublikasikan SHA-256 tiap rilis di situsnya sendiri. Kamu membandingkan digest-mu dengannya.",
          "Ke-64 karakternya cocok, jadi file-mu identik bit demi bit dengan rilisnya. Cek itu adalah verifikasi <b>integritas</b>."
        ],
        "takeaway": "Digest sama berarti, dalam praktik, file sama.",
        "metrics": [
          {
            "label": "Cocok",
            "value": "64 / 64 hex"
          }
        ],
        "flows": [
          "e3b7…41fa"
        ]
      },
      {
        "title": "Balik satu bit, separuh digest berubah",
        "text": [
          "Sekarang hash salinan dengan satu bit terbalik dari 32 miliar. Digest barunya tampak sama sekali tak berhubungan.",
          "Sekitar separuh dari 256 bit output berubah. Inilah <b>avalanche effect</b>: tidak ada digest yang \"hampir cocok\"."
        ],
        "subs": {
          "dig": "256 bit · 07c2…b19e"
        },
        "metrics": [
          {
            "label": "Bit input berubah",
            "value": "1 dari 3,2×10¹⁰"
          },
          {
            "label": "Bit digest berubah",
            "value": "≈ 128 dari 256"
          }
        ],
        "flows": [
          "beda 1 bit",
          "07c2…b19e"
        ]
      },
      {
        "title": "Tak bisa dijalankan mundur",
        "text": [
          "Bisakah seseorang membangun ulang file 4 GB dari digest 32 byte-nya? Tidak: hash itu satu arah.",
          "Menemukan input apa pun untuk digest tertentu butuh sekitar 2²⁵⁶ percobaan. Itulah <b>preimage resistance</b>."
        ],
        "takeaway": "Hash: input sama, digest sama berukuran tetap; perubahan kecil, digest baru total; tak bisa kembali.",
        "subs": {
          "dig": "256 bit · e3b7…41fa"
        },
        "metrics": [
          {
            "label": "Membalik digest",
            "value": "≈ 2²⁵⁶ coba"
          }
        ],
        "flows": [
          "dibalik?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kamu meng-hash file 10 byte dan file 10 GB dengan SHA-256. Berapa panjang kedua digest-nya?",
        "options": [
          "10 byte dan sekitar 10 GB",
          "Keduanya 32 byte (256 bit)",
          "Keduanya 64 byte",
          "Tergantung isinya"
        ],
        "why": "Fungsi hash selalu menghasilkan output berukuran tetap. SHA-256 memberi 256 bit, ditampilkan sebagai 64 karakter hex."
      },
      {
        "q": "Dua unduhan punya digest yang hanya beda di karakter hex terakhir. Apa artinya?",
        "options": [
          "File-nya hampir identik",
          "File-nya berbeda; tak ada lagi yang bisa dibaca dari digest-nya",
          "Hanya byte terakhir file yang berbeda"
        ],
        "why": "Karena avalanche effect, digest yang mirip tidak berarti file yang mirip. Perbedaan apa pun di digest hanya berarti input-nya berbeda."
      }
    ]
  },
  "hash-collisions": {
    "title": "Collision dan birthday bound",
    "summary": "Di ruangan berisi 23 orang, peluang ada ulang tahun yang sama itu seperti lempar koin. Matematika yang sama membuat hash n bit hanya tahan collision sekitar 2^(n/2) percobaan.",
    "nodes": {
      "room": {
        "label": "Pesta 23 orang",
        "sub": "365 tanggal lahir"
      },
      "pairs": {
        "label": "Pasangan",
        "sub": "23 × 22 / 2 = 253"
      },
      "match": {
        "label": "Ultah sama",
        "sub": "peluang: ?"
      },
      "hash": {
        "label": "Hash n bit",
        "sub": "2ⁿ digest mungkin",
        "tag": "hash"
      },
      "atk": {
        "label": "Berburu collision",
        "sub": "hash input acak",
        "tag": "penyerang"
      },
      "real": {
        "label": "Hash nyata",
        "sub": "MD5 · 128 bit"
      }
    },
    "edges": {
      "r-p": "bandingkan semua",
      "p-m": "ada yang sama?",
      "r-m": "tebak"
    },
    "steps": [
      {
        "title": "23 orang, 365 tanggal lahir",
        "text": [
          "Di pesta berisi 23 orang, berapa peluang dua tamu berulang tahun di hari yang sama? Kebanyakan orang menebak sekitar 6%, karena 23 kecil dibanding 365.",
          "Jawaban sebenarnya mengejutkan, dan itulah kunci <b>birthday paradox</b>."
        ],
        "metrics": [
          {
            "label": "Tamu",
            "value": "23"
          },
          {
            "label": "Hari",
            "value": "365"
          }
        ],
        "flows": [
          "6%?"
        ]
      },
      {
        "title": "Yang dihitung pasangan, bukan orang",
        "text": [
          "Dua tamu mana pun bisa cocok, dan 23 tamu membentuk 253 <b>pasangan</b>. Tiap pasangan punya peluang 1 dari 365.",
          "Dengan peluang sebanyak itu, kemungkinan setidaknya satu kecocokan mencapai 50,7%. Kasarnya: kecocokan muncul setelah sekitar √365 ≈ 19 orang."
        ],
        "subs": {
          "match": "peluang: 50,7%"
        },
        "metrics": [
          {
            "label": "Pasangan",
            "value": "253"
          },
          {
            "label": "P(cocok)",
            "value": "50,7%"
          }
        ],
        "flows": [
          "253 pasangan",
          "cocok!"
        ]
      },
      {
        "title": "Hash juga punya ulang tahun",
        "text": [
          "<b>Collision</b> adalah dua input berbeda dengan digest yang sama. Penyerang meng-hash input acak dan menunggu dua di antaranya cocok.",
          "Untuk hash n bit, itu butuh sekitar 2<sup>n/2</sup> percobaan, akar kuadrat dari 2ⁿ, persis seperti √365 untuk ulang tahun."
        ],
        "takeaway": "Hash n bit hanya memberi sekitar n/2 bit ketahanan terhadap collision.",
        "metrics": [
          {
            "label": "Kena satu digest tertentu",
            "value": "≈ 2ⁿ"
          },
          {
            "label": "Cari pasangan apa pun",
            "value": "≈ 2^(n/2)"
          }
        ],
        "flows": [
          "digest"
        ]
      },
      {
        "title": "MD5: 128 bit, jebol",
        "text": [
          "Digest MD5 berukuran 128 bit, jadi desain yang sempurna pun hanya memberi ketahanan collision 2⁶⁴.",
          "Lebih buruk lagi, peneliti menemukan jalan pintas pada 2004. Kini laptop menemukan collision MD5 dalam hitungan detik. MD5 <b>jebol</b> untuk apa pun yang menyangkut keamanan."
        ],
        "metrics": [
          {
            "label": "Batas MD5",
            "value": "2⁶⁴"
          },
          {
            "label": "Serangan nyata",
            "value": "detik"
          }
        ],
        "flows": [
          "detik"
        ]
      },
      {
        "title": "SHA-1: 160 bit, SHAttered",
        "text": [
          "Digest SHA-1 berukuran 160 bit: batasnya 2⁸⁰. Pada 2017 serangan <b>SHAttered</b> membuat dua PDF berbeda dengan SHA-1 yang sama.",
          "Biayanya sekitar 2⁶³ perhitungan SHA-1, besar tapi terjangkau bagi hardware sekelas Google. Browser saat itu sudah mulai menghapus sertifikat SHA-1."
        ],
        "subs": {
          "real": "SHA-1 · 160 bit"
        },
        "metrics": [
          {
            "label": "Batas SHA-1",
            "value": "2⁸⁰"
          },
          {
            "label": "SHAttered (2017)",
            "value": "≈ 2⁶³"
          }
        ],
        "flows": [
          "kerja ≈ 2⁶³"
        ]
      },
      {
        "title": "SHA-256: 2¹²⁸ dan bertahan",
        "text": [
          "Digest SHA-256 berukuran 256 bit, jadi collision butuh sekitar 2¹²⁸ percobaan, sama dengan brute force key 128 bit.",
          "Tak ada jalan pintas yang diketahui. Pakai <b>SHA-256</b>, SHA-3, atau BLAKE2 setiap kali collision penting: sertifikat, signature, ID file."
        ],
        "takeaway": "Mau keamanan collision 128 bit? Kamu butuh hash 256 bit.",
        "subs": {
          "hash": "256 bit · 2²⁵⁶ digest",
          "real": "SHA-256 · 256 bit"
        },
        "metrics": [
          {
            "label": "Batas SHA-256",
            "value": "2¹²⁸"
          },
          {
            "label": "Serangan dikenal",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "digest",
          "perlu 2¹²⁸"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah sistem memakai hash 64 bit sebagai ID unik file yang diunggah. Kira-kira berapa file sampai collision mungkin terjadi?",
        "options": [
          "Sekitar 2⁶⁴ file",
          "Sekitar 2³² file, sekitar 4 miliar",
          "Sekitar 64 file",
          "Tidak pernah: 64 bit sudah lebih dari cukup"
        ],
        "why": "Menurut birthday bound, collision mulai mungkin setelah sekitar 2^(n/2) item: 2³² untuk hash 64 bit."
      },
      {
        "q": "Kenapa MD5 dan SHA-1 dianggap jebol, sedangkan SHA-256 tidak?",
        "options": [
          "Keduanya lebih lambat dihitung",
          "Ada serangan collision praktis terhadap keduanya; tak ada yang diketahui untuk SHA-256",
          "Digest-nya bisa dibalik ke input aslinya"
        ],
        "why": "Peneliti membuat input yang benar-benar bertabrakan untuk MD5 (2004) dan SHA-1 (SHAttered, 2017). SHA-256 tak punya jalan pintas yang diketahui di bawah birthday bound 2¹²⁸."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Seorang miner harus menemukan nonce yang digest SHA-256-nya diawali 0000: rata-rata sekitar 65.536 percobaan, sementara siapa pun bisa mengecek jawabannya dengan satu hash.",
    "nodes": {
      "blk": {
        "label": "Data blok",
        "sub": "transaksi + nonce 0"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "satu hash per coba",
        "tag": "hash"
      },
      "chk": {
        "label": "Awalan 0000?",
        "sub": "target",
        "tag": "cek"
      },
      "ver": {
        "label": "Node mana pun",
        "sub": "mengecek jawaban"
      }
    },
    "edges": {
      "b-s": "data + nonce",
      "s-c": "digest",
      "c-b": "tidak: nonce + 1"
    },
    "steps": [
      {
        "title": "Teka-teki yang hanya bisa dipecahkan brute force",
        "text": [
          "Seorang miner ingin menerbitkan blok. Aturannya: SHA-256 dari blok, termasuk penghitung yang disebut <b>nonce</b>, harus diawali empat nol hex.",
          "Dengan nonce 0 digest-nya diawali 8c1f. Belum cukup."
        ],
        "metrics": [
          {
            "label": "Target",
            "value": "0000…"
          },
          {
            "label": "Percobaan",
            "value": "1"
          }
        ],
        "flows": [
          "nonce 0",
          "8c1f…"
        ]
      },
      {
        "title": "Coba, gagal, tambah satu, ulangi",
        "text": [
          "Hash tak bisa ditebak, jadi <b>tak ada jalan pintas</b>: miner menaikkan nonce dan meng-hash lagi.",
          "Tiap digit hex bernilai 0 dengan peluang 1 dari 16, jadi empat nol muncul sekali tiap 16⁴ percobaan."
        ],
        "subs": {
          "blk": "transaksi + nonce 1, 2, 3…"
        },
        "metrics": [
          {
            "label": "Peluang per coba",
            "value": "1 / 65.536"
          },
          {
            "label": "Percobaan",
            "value": "3"
          }
        ],
        "flows": [
          "nonce 1",
          "3a07…",
          "nonce + 1"
        ]
      },
      {
        "title": "Sekitar 65.536 percobaan kemudian",
        "text": [
          "Rata-rata butuh 16⁴ = 65.536 percobaan. Di run mainan ini, nonce 71.284 memberi digest yang diawali 0000a91c.",
          "Nonce itulah <b>proof of work</b>: bukti bahwa seseorang sudah menghabiskan komputasi sungguhan."
        ],
        "subs": {
          "blk": "transaksi + nonce 71.284"
        },
        "metrics": [
          {
            "label": "Rata-rata coba",
            "value": "65.536"
          },
          {
            "label": "Run ini",
            "value": "71.285"
          }
        ],
        "flows": [
          "nonce 71.284",
          "0000a91c…"
        ],
        "callout": "0000a91c… ketemu (run mainan)"
      },
      {
        "title": "Satu nol lagi: kerja 16×",
        "text": [
          "Naikkan target ke lima nol dan rata-ratanya jadi 16⁵ ≈ 1 juta percobaan; enam nol, sekitar 16,8 juta.",
          "Kenop ini adalah <b>difficulty</b>. Bitcoin menaikkannya supaya seluruh jaringan butuh sekitar 10 menit per blok."
        ],
        "subs": {
          "chk": "target: 5 nol"
        },
        "labels": {
          "c-b": "tidak: lanjut"
        },
        "metrics": [
          {
            "label": "4 nol",
            "value": "65.536"
          },
          {
            "label": "5 nol",
            "value": "1.048.576"
          },
          {
            "label": "6 nol",
            "value": "16,8 jt"
          }
        ],
        "flows": [
          "0000f3…",
          "belum cukup"
        ]
      },
      {
        "title": "Mengecek cukup satu hash",
        "text": [
          "Siapa pun bisa memverifikasi kerjanya: hash blok dengan nonce yang dipublikasikan sekali saja dan lihat digit pertamanya.",
          "Sulit dicari, gampang dicek: <b>asimetri</b> inilah yang membuat proof of work berguna melawan spam dan di blockchain."
        ],
        "takeaway": "Proof of work: mahal dicari, satu hash untuk verifikasi; tiap nol hex tambahan berarti kerja 16× lebih banyak.",
        "subs": {
          "chk": "target: 4 nol",
          "ver": "1 hash: valid"
        },
        "metrics": [
          {
            "label": "Miner",
            "value": "≈ 65.536 hash"
          },
          {
            "label": "Verifier",
            "value": "1 hash"
          }
        ],
        "flows": [
          "nonce 71.284"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah teka-teki butuh digest yang diawali 3 nol hex. Rata-rata berapa percobaan yang dibutuhkan?",
        "options": [
          "3",
          "48",
          "4.096",
          "65.536"
        ],
        "why": "Tiap digit hex bernilai 0 dengan peluang 1/16, jadi tiga nol butuh sekitar 16³ = 4.096 percobaan."
      },
      {
        "q": "Kenapa verifier bisa mengecek proof of work semurah itu?",
        "options": [
          "Ia memakai ulang GPU milik miner",
          "Ia hanya meng-hash blok sekali dengan nonce yang diberikan",
          "Ia memercayai signature miner",
          "Ia mengecek sampel acak dari percobaannya"
        ],
        "why": "Menemukan nonce butuh banyak percobaan, tapi mengecek cukup satu hash blok dengan nonce itu."
      }
    ]
  }
});
