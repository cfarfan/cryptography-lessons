// Bahasa Indonesia: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES mengenkripsi blok 16 byte",
    "summary": "Laporan 1 MB menjadi 65.536 blok berukuran 16 byte; AES mengubah tiap blok jadi blok 16 byte lain di bawah key, dalam 10, 12, atau 14 round.",
    "nodes": {
      "file": {
        "label": "Report.pdf",
        "sub": "1 MB = 1.048.576 byte"
      },
      "p1": {
        "label": "P1",
        "tag": "16 byte"
      },
      "p2": {
        "label": "P2"
      },
      "p3": {
        "label": "P3"
      },
      "pd": {
        "label": "…"
      },
      "pn": {
        "label": "P65.536"
      },
      "key": {
        "label": "Key",
        "sub": "128 bit"
      },
      "aes": {
        "label": "AES",
        "sub": "16 byte masuk, 16 keluar",
        "tag": "block cipher"
      },
      "rounds": {
        "label": "Satu round AES",
        "sub": "SubBytes → ShiftRows → MixColumns → AddRoundKey"
      },
      "c1": {
        "label": "C1"
      },
      "c2": {
        "label": "C2"
      },
      "c3": {
        "label": "C3"
      },
      "cd": {
        "label": "…"
      },
      "cn": {
        "label": "C65.536"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "File 1 MB, mesin 16 byte",
        "text": [
          "Kamu harus mengenkripsi laporan 1 MB dengan AES. AES tak pernah melihat file: ia hanya menerima tepat 16 byte (128 bit) setiap kali.",
          "Potongan tetap itu adalah <b>block size</b>."
        ],
        "metrics": [
          {
            "label": "File",
            "value": "1.048.576 byte"
          },
          {
            "label": "Blok AES",
            "value": "16 byte"
          }
        ]
      },
      {
        "title": "Potong file jadi blok",
        "text": [
          "Bagi file jadi <b>blok</b> 16 byte: 1.048.576 ÷ 16 = 65.536 blok.",
          "File yang ukurannya bukan kelipatan 16 diberi padding, atau memakai mode yang tak butuh padding."
        ],
        "metrics": [
          {
            "label": "Blok",
            "value": "65.536"
          }
        ],
        "flows": [
          "potong"
        ]
      },
      {
        "title": "Satu blok masuk, satu blok keluar",
        "text": [
          "Blok P1 dan key masuk ke AES; blok C1 keluar, lagi-lagi tepat 16 byte.",
          "<b>Block cipher</b> adalah pengacakan ber-key atas semua 2<sup>128</sup> blok yang mungkin: tiap key memilih satu pengacakan yang bisa dibalik, jadi key yang sama mengubah C1 kembali jadi P1."
        ],
        "takeaway": "Ukuran masuk dan keluar sama; hanya key yang bisa membaliknya.",
        "flows": [
          "P1",
          "key",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 byte)"
      },
      {
        "title": "Di dalamnya: round yang sama, diulang",
        "text": [
          "AES mengacak blok dalam <b>round</b>: substitusi byte, geser baris, campur kolom, tambahkan round key. Key yang lebih panjang mendapat lebih banyak round.",
          "Bloknya tetap 16 byte untuk semua ukuran key; hanya key dan jumlah round yang berubah."
        ],
        "subs": {
          "key": "128, 192, atau 256 bit",
          "aes": "AES-128: 10 round"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 round"
          },
          {
            "label": "AES-192",
            "value": "12 round"
          },
          {
            "label": "AES-256",
            "value": "14 round"
          }
        ],
        "flows": [
          "round key"
        ]
      },
      {
        "title": "Sekarang lakukan 65.536 kali",
        "text": [
          "Setiap blok lewat AES yang sama dengan key yang sama. Dengan instruksi AES di CPU, satu megabyte penuh makan sekitar satu milidetik atau kurang.",
          "Cara blok-blok dirangkai adalah tugas <b>mode of operation</b>: materi pelajaran berikutnya."
        ],
        "takeaway": "AES adalah mesin 16 byte; sebuah mode mengubahnya jadi cipher untuk file.",
        "metrics": [
          {
            "label": "Panggilan AES",
            "value": "65.536"
          },
          {
            "label": "Output",
            "value": "1.048.576 byte"
          }
        ],
        "flows": [
          "P2",
          "P3",
          "P65.536",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kamu beralih dari AES-128 ke AES-256. Apa yang berubah?",
        "options": [
          "Bloknya membesar jadi 32 byte",
          "Key-nya jadi 256 bit dan round naik dari 10 ke 14",
          "Ciphertext jadi dua kali lebih panjang",
          "Tidak ada: namanya cuma marketing"
        ],
        "why": "AES selalu memakai blok 16 byte. Angka di namanya adalah ukuran key, yang juga menentukan jumlah round: 10, 12, atau 14."
      },
      {
        "q": "Berapa blok AES 16 byte dalam pesan 64 KB (65.536 byte)?",
        "options": [
          "4.096",
          "65.536",
          "1.024",
          "16"
        ],
        "why": "Bagi ukurannya dengan block size: 65.536 ÷ 16 = 4.096 blok."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB membocorkan pola",
    "summary": "Ikon smiley kecil yang dienkripsi blok demi blok dalam mode ECB masih menampakkan senyumnya; CTR mengubahnya jadi noise.",
    "nodes": {
      "l00": {
        "label": "00"
      },
      "e00": {
        "label": "c4"
      },
      "t00": {
        "label": "9b"
      },
      "l01": {
        "label": "FF"
      },
      "e01": {
        "label": "7e"
      },
      "t01": {
        "label": "41"
      },
      "l02": {
        "label": "00"
      },
      "e02": {
        "label": "c4"
      },
      "t02": {
        "label": "e7"
      },
      "l03": {
        "label": "FF"
      },
      "e03": {
        "label": "7e"
      },
      "t03": {
        "label": "0d"
      },
      "l04": {
        "label": "00"
      },
      "e04": {
        "label": "c4"
      },
      "t04": {
        "label": "5a"
      },
      "l10": {
        "label": "00"
      },
      "e10": {
        "label": "c4"
      },
      "t10": {
        "label": "c3"
      },
      "l11": {
        "label": "FF"
      },
      "e11": {
        "label": "7e"
      },
      "t11": {
        "label": "28"
      },
      "l12": {
        "label": "00"
      },
      "e12": {
        "label": "c4"
      },
      "t12": {
        "label": "f6"
      },
      "l13": {
        "label": "FF"
      },
      "e13": {
        "label": "7e"
      },
      "t13": {
        "label": "73"
      },
      "l14": {
        "label": "00"
      },
      "e14": {
        "label": "c4"
      },
      "t14": {
        "label": "b0"
      },
      "l20": {
        "label": "00"
      },
      "e20": {
        "label": "c4"
      },
      "t20": {
        "label": "1e"
      },
      "l21": {
        "label": "00"
      },
      "e21": {
        "label": "c4"
      },
      "t21": {
        "label": "8c"
      },
      "l22": {
        "label": "00"
      },
      "e22": {
        "label": "c4"
      },
      "t22": {
        "label": "64"
      },
      "l23": {
        "label": "00"
      },
      "e23": {
        "label": "c4"
      },
      "t23": {
        "label": "d9"
      },
      "l24": {
        "label": "00"
      },
      "e24": {
        "label": "c4"
      },
      "t24": {
        "label": "37"
      },
      "l30": {
        "label": "FF"
      },
      "e30": {
        "label": "7e"
      },
      "t30": {
        "label": "a2"
      },
      "l31": {
        "label": "00"
      },
      "e31": {
        "label": "c4"
      },
      "t31": {
        "label": "5f"
      },
      "l32": {
        "label": "00"
      },
      "e32": {
        "label": "c4"
      },
      "t32": {
        "label": "06"
      },
      "l33": {
        "label": "00"
      },
      "e33": {
        "label": "c4"
      },
      "t33": {
        "label": "eb"
      },
      "l34": {
        "label": "FF"
      },
      "e34": {
        "label": "7e"
      },
      "t34": {
        "label": "91"
      },
      "l40": {
        "label": "00"
      },
      "e40": {
        "label": "c4"
      },
      "t40": {
        "label": "4c"
      },
      "l41": {
        "label": "FF"
      },
      "e41": {
        "label": "7e"
      },
      "t41": {
        "label": "b8"
      },
      "l42": {
        "label": "FF"
      },
      "e42": {
        "label": "7e"
      },
      "t42": {
        "label": "2d"
      },
      "l43": {
        "label": "FF"
      },
      "e43": {
        "label": "7e"
      },
      "t43": {
        "label": "70"
      },
      "l44": {
        "label": "00"
      },
      "e44": {
        "label": "c4"
      },
      "t44": {
        "label": "f3"
      },
      "enc": {
        "label": "AES",
        "sub": "mode ECB"
      }
    },
    "edges": {},
    "groups": {
      "gl": "Plaintext: 25 blok",
      "ge": "Ciphertext ECB",
      "gt": "Ciphertext CTR"
    },
    "steps": [
      {
        "title": "Ikon yang tersusun dari blok",
        "text": [
          "Ini ikon kecil 5×5. Tiap sel mewakili satu blok 16 byte: blok latar berisi byte <code>00</code> semua, blok tinta berisi <code>FF</code> semua.",
          "Jadi gambar ini hanya punya dua blok berbeda. <b>Pengulangan</b> seperti itu wajar di file nyata."
        ],
        "metrics": [
          {
            "label": "Blok",
            "value": "25"
          },
          {
            "label": "Blok berbeda",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB: tiap blok sendiri-sendiri",
        "text": [
          "Mode paling sederhana, <b>ECB</b> (electronic codebook), mengenkripsi tiap blok secara terpisah dengan key yang sama.",
          "Setiap blok <code>00</code> menjadi <code>c4…</code> dan setiap blok <code>FF</code> menjadi <code>7e…</code>. Input sama, output sama, setiap kali."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "Senyumnya selamat dari enkripsi",
        "text": [
          "Tak ada yang bisa membaca <code>7e…</code> tanpa key. Tapi siapa pun bisa melihat di mana blok-blok yang sama berada, dan garis bentuknya adalah <b>kebocoran</b>.",
          "Hal yang sama terjadi pada record berulang di database atau header tetap di sebuah file."
        ],
        "takeaway": "ECB menyembunyikan byte, tapi tidak menyembunyikan blok mana yang sama.",
        "metrics": [
          {
            "label": "Blok ciphertext berbeda",
            "value": "2"
          },
          {
            "label": "Senyum terlihat",
            "value": "ya"
          }
        ]
      },
      {
        "title": "CTR: tiap posisi dapat nilainya sendiri",
        "text": [
          "Dalam mode <b>CTR</b> tiap blok dicampur dengan nilai counter berbeda sebelum menjadi ciphertext (CBC justru merangkai blok sebelumnya).",
          "16 blok latar yang sama kini berubah jadi 16 ciphertext yang tak berhubungan. Senyumnya hilang."
        ],
        "subs": {
          "enc": "mode CTR"
        },
        "metrics": [
          {
            "label": "Blok ciphertext berbeda",
            "value": "25"
          },
          {
            "label": "Senyum terlihat",
            "value": "tidak"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Aturan: jangan pernah pakai ECB",
        "text": [
          "Library masih menawarkan ECB, sering sebagai default bila mode tidak disebut. Pilih <b>mode terautentikasi</b> seperti AES-GCM, yang dibangun di atas CTR."
        ],
        "takeaway": "Blok plaintext yang sama tak boleh menghasilkan blok ciphertext yang sama.",
        "metrics": [
          {
            "label": "ECB",
            "value": "hindari"
          },
          {
            "label": "GCM",
            "value": "pakai"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah tabel menyimpan negara tiap pelanggan, dienkripsi dengan AES-ECB di bawah satu key. Apa yang bisa dipelajari penyerang yang memegang tabel itu?",
        "options": [
          "Tidak ada: AES aman",
          "Pelanggan mana yang negaranya sama, dan berapa jumlah per negara",
          "Key enkripsinya",
          "Hanya jumlah baris"
        ],
        "why": "ECB memetakan blok plaintext yang sama ke blok ciphertext yang sama, jadi negara yang sama muncul sebagai ciphertext yang sama dan bisa dihitung."
      },
      {
        "q": "Kenapa mode CTR menyembunyikan senyumnya?",
        "options": [
          "Ia memakai key yang lebih panjang",
          "Ia mengompresi gambarnya dulu",
          "Tiap posisi blok mendapat counter berbeda, jadi blok yang sama terenkripsi berbeda",
          "Ia melewati blok latar"
        ],
        "why": "Counter membuat setiap posisi unik. Blok plaintext yang sama di posisi berbeda tak lagi menghasilkan ciphertext yang sama."
      }
    ]
  },
  "ctr-mode": {
    "title": "Mode CTR: sebuah keystream",
    "summary": "CTR mengenkripsi counter untuk membuat keystream dan meng-XOR-kannya dengan data, jadi player bisa melompat ke menit 40 film terenkripsi tanpa menyentuh 40 menit pertama.",
    "nodes": {
      "ctr": {
        "label": "Blok counter",
        "sub": "nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "key sama"
      },
      "ks": {
        "label": "Keystream",
        "sub": "blok 0 · 16 byte"
      },
      "pt": {
        "label": "Data film",
        "sub": "blok plaintext 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "bit demi bit"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "blok 0"
      },
      "player": {
        "label": "Video player",
        "sub": "lompat ke 40:00"
      }
    },
    "edges": {
      "pl-c": "seek"
    },
    "steps": [
      {
        "title": "Enkripsi counter, bukan film",
        "text": [
          "Layanan streaming menyimpan film 90 menit, 1,35 GB, dienkripsi dengan AES. Dalam <b>mode CTR</b> AES tak pernah melihat filmnya.",
          "Ia justru mengenkripsi blok counter: nonce yang unik untuk film ini, diikuti nomor blok yang dimulai dari 0."
        ],
        "metrics": [
          {
            "label": "Film",
            "value": "90 mnt · 1,35 GB"
          }
        ],
        "flows": [
          "nonce ‖ 0"
        ]
      },
      {
        "title": "Output-nya adalah keystream",
        "text": [
          "AES mengubah blok counter jadi 16 byte yang tampak acak. Tanpa key, tak ada yang bisa menebaknya.",
          "Byte-byte itu adalah <b>keystream</b>: one-time pad yang dibuat sesuai kebutuhan."
        ],
        "flows": [
          "nonce ‖ 0",
          "keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 byte)"
      },
      {
        "title": "XOR keystream dengan data",
        "text": [
          "Ciphertext = blok film <b>XOR</b> keystream. XOR membalik tiap bit data di posisi keystream bernilai 1.",
          "Dekripsi adalah operasi yang sama: XOR ciphertext dengan keystream yang sama dan filmnya kembali."
        ],
        "takeaway": "CTR mengubah block cipher jadi stream cipher.",
        "flows": [
          "keystream",
          "byte film",
          "ciphertext"
        ],
        "callout": "data 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "Blok tak saling menunggu",
        "text": [
          "Blok 1 memakai counter 1, blok 2 memakai counter 2, dan seterusnya. Tak ada blok yang bergantung pada blok lain, jadi delapan core CPU bisa membuat keystream bersamaan.",
          "CTR itu <b>paralel</b>, dan datanya tak butuh padding."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "blok 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Blok film",
            "value": "84.375.000"
          },
          {
            "label": "Urutan wajib",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Langsung lompat ke menit 40",
        "text": [
          "Penonton melompat ke 40:00. Dengan 15 MB per menit, itu byte ke-600.000.000, jadi blok 37.500.000.",
          "Player mengatur counter ke 37.500.000 dan mendekripsi dari sana. 40 menit pertama tak pernah disentuh. CTR itu <b>seekable</b>."
        ],
        "takeaway": "Blok mana pun bisa dicapai langsung: cukup hitung counter-nya. Nonce tak boleh pernah berulang, seperti ditunjukkan pelajaran berikutnya.",
        "subs": {
          "ctr": "nonce ‖ 37.500.000",
          "ks": "blok 37.500.000",
          "pt": "blok terenkripsi 37.500.000",
          "xor": "memberi film di 40:00"
        },
        "metrics": [
          {
            "label": "Blok dilewati",
            "value": "37.500.000"
          },
          {
            "label": "Didekripsi dulu",
            "value": "0 byte"
          }
        ],
        "flows": [
          "40:00",
          "nonce ‖ 37.500.000",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dalam mode CTR, apa yang sebenarnya melewati block cipher AES?",
        "options": [
          "Blok plaintext",
          "Ciphertext dari blok sebelumnya",
          "Blok nonce ‖ counter",
          "Key itu sendiri"
        ],
        "why": "CTR mengenkripsi blok counter untuk membuat keystream; data hanya bertemu output AES lewat XOR."
      },
      {
        "q": "Log terenkripsi 1,6 GB memakai CTR. Kamu butuh byte 800.000.000 sampai 800.000.015. Blok mana yang kamu dekripsi?",
        "options": [
          "Blok 50.000.000, langsung",
          "Semua blok dari 0 sampai 50.000.000",
          "Blok 800.000.000",
          "Kamu harus mendekripsi seluruh file"
        ],
        "why": "800.000.000 ÷ 16 = 50.000.000. Atur counter di sana dan buat satu blok keystream; CTR tak butuh apa pun sebelumnya."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Jangan pernah memakai ulang nonce",
    "summary": "Sebuah app chat mengirim dua pesan dengan key dan nonce yang sama; XOR kedua ciphertext membatalkan keystream, dan satu pesan yang tertebak membuka pesan lainnya.",
    "nodes": {
      "p1": {
        "label": "Pesan 1",
        "sub": "\"Halo, Ben\""
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(key, nonce 7)"
      },
      "p2": {
        "label": "Pesan 2",
        "sub": "\"PIN: 4417\""
      },
      "c1": {
        "label": "Ciphertext 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "merekam traffic",
        "tag": "penyerang"
      },
      "c2": {
        "label": "Ciphertext 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K hilang)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Pesan 1 terkirim",
        "text": [
          "Sebuah app chat mengenkripsi dengan AES-CTR. Pesan 1, \"Halo, Ben\", di-XOR dengan keystream K yang dibuat dari key dan <b>nonce</b> 7.",
          "Nonce adalah \"number used once\". Di sini sebuah bug me-reset-nya ke 7 setiap kali app di-restart."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7"
          }
        ],
        "flows": [
          "K",
          "P1"
        ]
      },
      {
        "title": "App restart; nonce yang sama lagi",
        "text": [
          "Pesan 2, \"PIN: 4417\", dienkripsi dengan key yang sama dan nonce 7. Input ke AES sama, jadi <b>keystream-nya sama</b>: K.",
          "Tiap ciphertext sendirian tetap tak terbaca."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (lagi)"
          }
        ],
        "flows": [
          "K sama",
          "P2"
        ]
      },
      {
        "title": "Eve merekam kedua ciphertext",
        "text": [
          "Eve berada di jaringan dan menyimpan C1 dan C2. Ia tak punya key, dan masing-masing tampak seperti byte acak.",
          "Tapi ia melihat nonce yang sama di kedua header paket: <b>nonce reuse</b>."
        ],
        "subs": {
          "eve": "punya C1, C2, nonce 7 dua kali"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "XOR keduanya, dan key-nya lenyap",
        "text": [
          "Eve meng-XOR C1 dengan C2. Karena K ⊕ K = 0, keystream-nya terhapus total.",
          "Yang tersisa adalah <b>P1 ⊕ P2</b>: kedua plaintext tercampur, tanpa melibatkan key sama sekali."
        ],
        "takeaway": "Memakai ulang keystream menghapus enkripsi di antara kedua pesan.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Satu tebakan membuka yang lain",
        "text": [
          "Pesan 1 adalah salam standar app itu, jadi Eve menebak \"Halo, Ben\". XOR-kan ke P1 ⊕ P2 dan keluarlah P2: \"PIN: 4417\".",
          "Ini serangan <b>known-plaintext</b>; tebakan sebagian pun membuka bagian yang bersesuaian."
        ],
        "subs": {
          "res": "⊕ \"Halo, Ben\" = \"PIN: 4417\""
        },
        "metrics": [
          {
            "label": "Key terungkap",
            "value": "tidak"
          },
          {
            "label": "Pesan 2 terbaca",
            "value": "ya"
          }
        ]
      },
      {
        "title": "Solusinya: nonce baru tiap pesan",
        "text": [
          "Pakai <b>nonce unik</b> per pesan di bawah satu key: counter yang tersimpan melewati restart, atau acak. Nonce AES-GCM berukuran 96 bit; dengan nonce acak, berhenti setelah 2<sup>32</sup> pesan per key.",
          "XChaCha20, varian ChaCha20 (step 7), punya nonce 192 bit, jadi nonce acak aman."
        ],
        "takeaway": "Key sama + nonce sama = keystream sama. Jangan biarkan pasangan itu berulang.",
        "subs": {
          "ks": "nonce 7, lalu 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "Nonce GCM",
            "value": "96 bit"
          },
          {
            "label": "Batas nonce acak",
            "value": "2³² pesan/key"
          }
        ],
        "flows": [
          "K7",
          "K8"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dua file dienkripsi dengan AES-CTR di bawah key dan nonce yang sama. Kamu tahu file A. Apa yang bisa kamu pelajari tentang file B?",
        "options": [
          "Tidak ada tanpa key",
          "Hanya panjangnya",
          "Seluruh B, sejauh tercakup oleh A",
          "Key itu sendiri"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. XOR-kan A yang sudah diketahui dan kamu mendapat B untuk setiap byte di mana A ada. Key tetap tersembunyi, tapi tak lagi dibutuhkan."
      },
      {
        "q": "Skema nonce mana yang aman untuk AES-GCM di bawah satu key?",
        "options": [
          "Counter yang disimpan di disk supaya bertahan melewati restart",
          "Waktu sekarang dalam detik",
          "Selalu 0, karena key-nya rahasia",
          "Panjang pesan"
        ],
        "why": "Nonce hanya perlu unik per key. Counter persisten menjaminnya; timestamp berulang dalam satu detik dan konstanta berulang setiap kali."
      }
    ]
  }
});
