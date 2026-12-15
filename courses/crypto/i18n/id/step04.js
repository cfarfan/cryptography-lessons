// Bahasa Indonesia: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Acak yang aman vs Math.random",
    "summary": "Sebuah situs membuat token reset password dengan Math.random. Penyerang meminta beberapa untuk akunnya sendiri, memulihkan state generator, dan menebak token korban.",
    "nodes": {
      "atk": {
        "label": "Penyerang",
        "sub": "juga punya akun",
        "tag": "penyerang"
      },
      "vic": {
        "label": "Ana",
        "sub": "menerima email reset"
      },
      "app": {
        "label": "Service reset",
        "sub": "token = Math.random()"
      },
      "prng": {
        "label": "State PRNG",
        "sub": "128 bit, sebuah rumus",
        "tag": "PRNG umum"
      },
      "os": {
        "label": "CSPRNG OS",
        "sub": "entropi hardware",
        "tag": "aman"
      },
      "sol": {
        "label": "Solver state",
        "sub": "tahu algoritmanya"
      }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 byte",
      "a-v": "token email",
      "x-a": "reset",
      "a-x": "token",
      "x-s": "3 token"
    },
    "steps": [
      {
        "title": "Token yang tampak acak",
        "text": [
          "Lupa password? Situs mengirim email berisi link reset dengan token yang dibuat dari Math.random(). Tampaknya acak: k3f9q2xw….",
          "Tapi Math.random adalah <b>PRNG</b>: rumus tetap yang mengubah state internal kecil jadi angka berikutnya. Ia dibuat untuk game dan simulasi, bukan rahasia."
        ],
        "flows": [
          "next()",
          "k3f9q2xw…"
        ]
      },
      {
        "title": "Penyerang mengumpulkan beberapa token",
        "text": [
          "Penyerang mengklik \"lupa password\" di akunnya sendiri tiga kali dan menerima tiga token.",
          "Tiap token adalah potongan <b>output</b> generator, dan output bergantung langsung pada state tersembunyi."
        ],
        "metrics": [
          {
            "label": "Token terlihat",
            "value": "3"
          }
        ],
        "flows": [
          "reset aku",
          "next()",
          "token 1, 2, 3"
        ]
      },
      {
        "title": "Pecahkan state tersembunyi",
        "text": [
          "Algoritmanya publik (V8 memakai xorshift128+). Solver menemukan satu-satunya state 128 bit yang menghasilkan ketiga token itu. Ini adalah <b>state recovery</b>.",
          "Mulai sekarang, penyerang bisa menghitung setiap output berikutnya."
        ],
        "metrics": [
          {
            "label": "State tersembunyi",
            "value": "terungkap"
          }
        ],
        "flows": [
          "3 token",
          "state ketemu"
        ]
      },
      {
        "title": "Tebak token Ana",
        "text": [
          "Penyerang meminta reset untuk akun Ana. Situs mengirimkan output berikutnya ke email Ana, yang sudah dihitung penyerang.",
          "Ia membuka link reset sebelum Ana membaca email-nya. Itulah <b>account takeover</b>."
        ],
        "metrics": [
          {
            "label": "Akun Ana",
            "value": "diambil alih"
          }
        ],
        "flows": [
          "reset ana",
          "p8d1m0zr…",
          "p8d1m0zr…"
        ],
        "callout": "Token berikutnya: p8d1m0zr…"
      },
      {
        "title": "Pakai CSPRNG milik OS",
        "text": [
          "<b>CSPRNG</b> (PRNG yang aman secara kriptografis) diberi seed oleh sistem operasi dari noise hardware dan dirancang supaya output lama tak membuka apa pun tentang output berikutnya.",
          "Pakai crypto.randomBytes di Node.js, secrets di Python, SecureRandom di Java. Solver-nya buntu."
        ],
        "takeaway": "Semua yang rahasia (key, token, salt, nonce) berasal dari CSPRNG milik OS.",
        "subs": {
          "app": "token = 32 byte CSPRNG"
        },
        "metrics": [
          {
            "label": "Prediksi",
            "value": "mustahil"
          }
        ],
        "flows": [
          "32 byte",
          "token",
          "tanpa pola"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mana sumber yang benar untuk session ID di Python?",
        "options": [
          "random.randint dengan seed waktu sekarang",
          "secrets.token_urlsafe(32)",
          "uuid1(), yang memuat timestamp dan MAC address",
          "hash(username + waktu)"
        ],
        "why": "Modul secrets membaca CSPRNG milik OS. Modul random, timestamp, dan uuid1 bisa ditebak penyerang."
      },
      {
        "q": "Memberi seed rahasia 64 bit ke PRNG ala Math.random menyelesaikan masalahnya. Benar?",
        "options": [
          "Benar: seed rahasia membuat output tak bisa ditebak",
          "Salah: output-nya tetap membuka state-nya, dan rumusnya tidak dirancang untuk menyembunyikannya"
        ],
        "why": "PRNG umum membocorkan state lewat output-nya, apa pun seed-nya. CSPRNG dirancang supaya output tidak membuka state."
      }
    ]
  },
  "entropy": {
    "title": "Entropi adalah menghitung tebakan",
    "summary": "Password 8 huruf kecil acak punya sekitar 38 bit entropi, empat kata acak dari daftar 7.776 kata sekitar 52, dan key acak 128: tiap bit menggandakan tebakan.",
    "nodes": {
      "pw": {
        "label": "8 huruf kecil",
        "sub": "qmzvtrkb"
      },
      "dw": {
        "label": "4 kata acak",
        "sub": "otter-lamp-ninth-grove"
      },
      "key": {
        "label": "Key 128 bit",
        "sub": "byte acak"
      },
      "coin": {
        "label": "Satu bit",
        "sub": "2 pilihan · 10 bit = 1.024"
      },
      "rig": {
        "label": "Mesin penebak",
        "sub": "10¹⁰ tebakan / dtk",
        "tag": "penyerang"
      }
    },
    "edges": {
      "r-p": "2³⁸ coba",
      "r-d": "2⁵² coba",
      "r-k": "2¹²⁸ coba"
    },
    "steps": [
      {
        "title": "Satu bit adalah lempar koin",
        "text": [
          "Satu lemparan koin acak punya dua hasil yang sama mungkinnya: satu bit. Sepuluh lemparan memberi 2¹⁰ = 1.024 hasil.",
          "<b>Entropi</b> menghitung berapa banyak nilai yang sama mungkinnya bisa dimiliki sebuah rahasia, dalam bit. Tiap bit tambahan menggandakan tebakan yang dibutuhkan penyerang."
        ],
        "metrics": [
          {
            "label": "1 bit",
            "value": "2"
          },
          {
            "label": "10 bit",
            "value": "1.024"
          },
          {
            "label": "20 bit",
            "value": "≈ 1 juta"
          }
        ]
      },
      {
        "title": "8 huruf kecil acak: 38 bit",
        "text": [
          "Tiap huruf punya 26 pilihan, jadi 8 huruf memberi 26⁸ ≈ 2×10¹¹ password. Itu sekitar 2³⁸: <b>38 bit</b>.",
          "Melawan hash cepat dengan 10¹⁰ tebakan per detik, mencoba semuanya makan sekitar 21 detik."
        ],
        "metrics": [
          {
            "label": "Entropi",
            "value": "≈ 38 bit"
          },
          {
            "label": "Waktu coba semua",
            "value": "≈ 21 dtk"
          }
        ],
        "flows": [
          "tebak"
        ]
      },
      {
        "title": "4 kata acak: 52 bit",
        "text": [
          "Lempar dadu untuk memilih 4 kata dari daftar 7.776 kata (metode <b>diceware</b>). Tiap kata menambah log₂ 7.776 ≈ 12,9 bit; empat kata memberi sekitar 52.",
          "Mesin yang sama: sekitar 4 hari. Di balik hash lambat seperti bcrypt, jauh lebih lama. Dan mudah diingat."
        ],
        "metrics": [
          {
            "label": "Entropi",
            "value": "≈ 52 bit"
          },
          {
            "label": "Waktu coba semua",
            "value": "≈ 4 hari"
          }
        ],
        "flows": [
          "tebak"
        ]
      },
      {
        "title": "Key acak 128 bit",
        "text": [
          "Key dari 16 byte acak hasil CSPRNG punya <b>128 bit</b>: 2¹²⁸ ≈ 3,4×10³⁸ nilai.",
          "Dengan 10¹⁰ tebakan per detik, itu sekitar 10²¹ tahun. Mesin butuh key; manusia butuh passphrase."
        ],
        "metrics": [
          {
            "label": "Entropi",
            "value": "128 bit"
          },
          {
            "label": "Waktu coba semua",
            "value": "≈ 10²¹ tahun"
          }
        ],
        "flows": [
          "tebak"
        ]
      },
      {
        "title": "Hanya keacakan yang dihitung",
        "text": [
          "Angka-angka ini hanya berlaku kalau rahasianya dipilih <b>secara acak</b>. \"Sunshine1\" juga 9 karakter, tapi manusia yang memilihnya, jadi ia ada di dekat puncak setiap daftar tebakan.",
          "Entropi mengukur cara rahasia dipilih, bukan bagaimana tampilannya."
        ],
        "takeaway": "Entropi = log₂(pilihan yang sama mungkinnya). Tiap bit menggandakan kerja penyerang.",
        "subs": {
          "pw": "Sunshine1: pilihan manusia"
        },
        "metrics": [
          {
            "label": "+1 bit",
            "value": "tebakan 2×"
          },
          {
            "label": "+10 bit",
            "value": "tebakan ≈ 1.000×"
          }
        ],
        "flows": [
          "Sunshine1?",
          "tebak",
          "tebak"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah PIN punya 6 digit acak. Kira-kira berapa bit entropinya?",
        "options": [
          "6 bit",
          "Sekitar 20 bit",
          "Sekitar 60 bit",
          "128 bit"
        ],
        "why": "10⁶ = 1.000.000 nilai, dan 2²⁰ ≈ 1.048.576, jadi sekitar 20 bit. Kecil, karena itu PIN butuh batas percobaan."
      },
      {
        "q": "Generator password memilih 5 kata acak dari daftar 7.776 kata. Kira-kira berapa bit itu?",
        "options": [
          "Sekitar 39",
          "Sekitar 52",
          "Sekitar 65",
          "Sekitar 128"
        ],
        "why": "Tiap kata menambah log₂ 7.776 ≈ 12,9 bit, jadi 5 kata memberi sekitar 65 bit: 7.776 kali lebih banyak tebakan daripada 4 kata."
      }
    ]
  }
});
