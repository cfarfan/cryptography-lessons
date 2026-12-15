// Bahasa Indonesia: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Membalik bit tanpa key",
    "summary": "Penyerang mengubah transfer terenkripsi $100 menjadi $900 dengan membalik satu bit ciphertext AES-CTR; dengan AES-GCM, tag-nya menangkap itu.",
    "nodes": {
      "app": {
        "label": "App bank",
        "sub": "kirim amount=$100"
      },
      "mal": {
        "label": "Mallory",
        "sub": "di jaringan",
        "tag": "penyerang"
      },
      "srv": {
        "label": "Server bank",
        "sub": "dekripsi, lalu bayar"
      },
      "note": {
        "label": "Byte 8: \"1\" → \"9\"",
        "sub": "0x31 ⊕ 0x39 = 0x08: balik 1 bit"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Transfer terenkripsi",
        "text": [
          "App bank mengirim <code>amount=$100</code> yang dienkripsi dengan AES-CTR dan tak ada yang lain. Mallory, di jaringan, tak bisa membacanya.",
          "Enkripsi memberi <b>kerahasiaan</b>. Apakah ia juga mencegah perubahan?"
        ],
        "metrics": [
          {
            "label": "Transfer",
            "value": "$100"
          },
          {
            "label": "Cek integritas",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "ciphertext"
        ]
      },
      {
        "title": "Ia tahu letak jumlahnya",
        "text": [
          "Format-nya publik: digit dimulai di byte 8. Di CTR, plaintext = ciphertext ⊕ keystream, jadi membalik bit ciphertext membalik bit plaintext yang sama.",
          "Cipher yang bisa diubah seperti ini disebut <b>malleable</b>."
        ],
        "callout": "amount=$100 · byte 8 adalah \"1\""
      },
      {
        "title": "Satu XOR, tanpa key",
        "text": [
          "\"1\" dalam ASCII adalah 0x31 dan \"9\" adalah 0x39; bedanya hanya di bit 0x08. Mallory meng-XOR byte 8 ciphertext dengan 0x08 dan meneruskan pesannya.",
          "Ini adalah <b>bit-flipping attack</b>: tanpa key, tanpa dekripsi."
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "Server membayar $900",
        "text": [
          "Server mendekripsi dan membaca <code>amount=$900</code>. Tak ada yang tampak salah: byte-nya terdekripsi dengan rapi.",
          "Tanpa cek <b>integritas</b>, server tak bisa membedakan pesan yang diubah dari pesan asli."
        ],
        "takeaway": "Enkripsi saja menyembunyikan data; ia tak melindunginya dari perubahan.",
        "subs": {
          "srv": "membayar amount=$900"
        },
        "metrics": [
          {
            "label": "Dikirim",
            "value": "$100"
          },
          {
            "label": "Dibayar",
            "value": "$900"
          }
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM: tag-nya menangkap itu",
        "text": [
          "Dengan AES-GCM, app menambahkan <b>authentication tag</b> 16 byte, dihitung dengan key atas ciphertext. Bit yang dibalik Mallory tak lagi cocok dengan tag, dan ia tak bisa membuat tag baru.",
          "Server mengecek tag lebih dulu dan menolak pesan itu."
        ],
        "takeaway": "Pakai authenticated encryption (AEAD): bit apa pun yang berubah gagal di cek tag.",
        "subs": {
          "app": "AES-GCM + tag 16 byte",
          "srv": "tag ✗ → ditolak"
        },
        "metrics": [
          {
            "label": "Dibayar",
            "value": "$0"
          },
          {
            "label": "Tag",
            "value": "128 bit"
          }
        ],
        "flows": [
          "data + tag",
          "diubah + tag lama"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah app mengenkripsi JSON hanya dengan AES-CTR. Penyerang tahu field \"admin\":false ada di offset tetap. Apa yang bisa ia lakukan?",
        "options": [
          "Tidak ada tanpa key",
          "Membalik bit untuk mengubahnya ke nilai lain yang sama panjang",
          "Membaca seluruh JSON",
          "Memulihkan key dari offset-nya"
        ],
        "why": "CTR itu malleable: meng-XOR ciphertext dengan (lama ⊕ baru) mengubah plaintext secara terduga. Karena itu \"false\" bisa menjadi \"true \" (panjang sama) tanpa key."
      },
      {
        "q": "Kenapa AES-GCM menghentikan perubahan $100 → $900?",
        "options": [
          "Ia memakai keystream berbeda",
          "Ia menyembunyikan letak jumlahnya",
          "Penerima mengecek tag ber-key atas ciphertext sebelum memakainya",
          "Ia mengenkripsi dua kali"
        ],
        "why": "Tag bergantung pada setiap bit ciphertext dan pada key. Penyerang tak bisa menghitung tag valid untuk pesan yang diubah, jadi pesan itu ditolak."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "HP murah tanpa hardware AES membuka koneksi TLS dengan ChaCha20-Poly1305: stream cipher software yang cepat ditambah MAC sekali pakai, dikemas sebagai satu AEAD.",
    "nodes": {
      "phone": {
        "label": "HP murah",
        "sub": "tanpa instruksi AES"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 round add, rotate, XOR",
        "tag": "stream cipher"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "MAC sekali pakai",
        "tag": "MAC"
      },
      "srv": {
        "label": "Web server",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "key, nonce, data",
      "c-s": "ciphertext",
      "c-p": "key sekali pakai",
      "p-s": "tag 16 byte"
    },
    "steps": [
      {
        "title": "HP tanpa hardware AES",
        "text": [
          "Kebanyakan chip laptop dan HP flagship punya <b>instruksi AES</b>, jadi AES-GCM hampir gratis. HP murah ini tidak punya.",
          "Di software, AES lambat, dan versi cepat berbasis tabel bisa membocorkan bit key lewat timing cache."
        ],
        "metrics": [
          {
            "label": "Hardware AES",
            "value": "tidak"
          },
          {
            "label": "Butuh",
            "value": "AEAD cepat, aman"
          }
        ]
      },
      {
        "title": "ChaCha20 membuat keystream",
        "text": [
          "<b>ChaCha20</b> adalah stream cipher. Ia mencampur key 256 bit, nonce 96 bit, dan block counter dengan 20 round add, rotate, dan XOR 32 bit.",
          "Keluarlah blok keystream 64 byte, di-XOR dengan data, seperti di CTR."
        ],
        "metrics": [
          {
            "label": "Key",
            "value": "256 bit"
          },
          {
            "label": "Nonce",
            "value": "96 bit"
          }
        ]
      },
      {
        "title": "Poly1305 memberi tag pada pesan ini",
        "text": [
          "Blok pertama ChaCha20 (counter 0) tidak dipakai untuk data; ia menjadi key 32 byte baru untuk <b>Poly1305</b>.",
          "Poly1305 adalah MAC sekali pakai: ia mengubah header dan ciphertext jadi tag 16 byte. Key-nya tak pernah dipakai ulang, dan itulah yang membuatnya aman."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 bit"
          }
        ]
      },
      {
        "title": "Satu paket: authenticated encryption",
        "text": [
          "Server membangun ulang key Poly1305, menghitung ulang tag, lalu membandingkan. Satu bit berubah di mana pun dan record-nya dibuang sebelum dekripsi.",
          "Cipher ditambah MAC, digabung dalam urutan tetap yang aman, adalah <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = stream cipher + MAC sekali pakai, dijual sebagai satu AEAD.",
        "subs": {
          "srv": "tag ✓ → dekripsi"
        }
      },
      {
        "title": "Kenapa HP dan VPN menyukainya",
        "text": [
          "Add, rotate, dan XOR itu cepat dan constant-time di CPU mana pun, jadi tanpa tabel dan tanpa kebocoran timing. Di chip tanpa hardware AES ia jauh mengungguli AES-GCM software.",
          "Ia standar di <b>TLS 1.3</b>, WireGuard, dan SSH. Aturannya sama dengan GCM: jangan pernah mengulang nonce di bawah satu key."
        ],
        "takeaway": "Ada hardware AES, AES-GCM; tanpanya, ChaCha20-Poly1305. Keduanya AEAD.",
        "subs": {
          "phone": "memilih ChaCha20"
        },
        "metrics": [
          {
            "label": "Key / nonce / tag",
            "value": "256 / 96 / 128 bit"
          },
          {
            "label": "Kebocoran timing",
            "value": "dirancang nihil"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dari mana Poly1305 mendapat key-nya untuk tiap pesan?",
        "options": [
          "Ia langsung memakai ulang key ChaCha20",
          "Dari blok keystream ChaCha20 pertama untuk nonce itu",
          "Dari sertifikat server",
          "Ia tak punya key"
        ],
        "why": "Blok 0 ChaCha20 di bawah nonce pesan itu menghasilkan key sekali pakai yang baru. Poly1305 hanya aman jika tiap key dipakai sekali."
      },
      {
        "q": "Sebuah server mendukung AES-256-GCM dan ChaCha20-Poly1305. Mana yang sebaiknya dipilih HP kelas bawah tanpa instruksi AES?",
        "options": [
          "AES-256-GCM: lebih besar lebih aman",
          "ChaCha20-Poly1305: cepat dan constant-time di software",
          "Tidak keduanya: pakai AES-CBC",
          "Mana saja yang nonce-nya lebih pendek"
        ],
        "why": "Keduanya AEAD yang kuat. Tanpa hardware AES, ChaCha20-Poly1305 lebih cepat dan menghindari kebocoran cache-timing, karena itu client TLS seperti ini memilihnya."
      }
    ]
  },
  "padding-oracle": {
    "title": "Padding oracle",
    "summary": "Server yang menjawab \"padding buruk\" berbeda dari \"sesi buruk\" membuat penyerang bisa mendekripsi cookie AES-CBC byte demi byte, tanpa key.",
    "nodes": {
      "att": {
        "label": "Penyerang",
        "sub": "menyalin cookie korban",
        "tag": "penyerang"
      },
      "srv": {
        "label": "Web server",
        "sub": "cookie sesi AES-CBC"
      },
      "pad": {
        "label": "Padding PKCS#7",
        "sub": "kurang 3 byte → 03 03 03"
      },
      "res": {
        "label": "Plaintext cookie",
        "sub": "48 byte, semua belum tahu"
      }
    },
    "edges": {
      "a-r": "byte demi byte"
    },
    "steps": [
      {
        "title": "Cookie terenkripsi",
        "text": [
          "Sebuah situs menyimpan sesi di cookie: 48 byte yang dienkripsi dengan AES-CBC, ditambah IV (blok awal acak CBC). Penyerang menyalin cookie korban tapi tak bisa membacanya.",
          "Server akan mendekripsi cookie apa pun yang dikirim kepadanya. Itu menjadikannya <b>layanan dekripsi</b> gratis, kalau ia terlalu banyak bicara."
        ],
        "metrics": [
          {
            "label": "Cookie",
            "value": "3 blok · 48 byte"
          },
          {
            "label": "Key diketahui",
            "value": "tidak"
          }
        ],
        "flows": [
          "cookie"
        ]
      },
      {
        "title": "CBC butuh padding",
        "text": [
          "CBC bekerja pada blok 16 byte penuh, jadi blok terakhir diisi <b>padding</b>: N byte yang kurang diisi N salinan byte bernilai N.",
          "Setelah dekripsi, server mengecek padding itu sebelum hal lain."
        ],
        "flows": [
          "blok akhir"
        ],
        "callout": "akhir 03 03 03 ✓ · akhir 03 07 03 ✗"
      },
      {
        "title": "Dua error yang berbeda",
        "text": [
          "Padding rusak mengembalikan \"padding error\". Padding valid dengan isi sampah mengembalikan \"invalid session\".",
          "Dua jawaban itu membocorkan satu fakta tentang byte yang terdekripsi. Server yang membocorkannya adalah <b>padding oracle</b>."
        ],
        "takeaway": "Perbedaan apa pun yang teramati (pesan, status code, timing) bisa jadi oracle.",
        "flows": [
          "cookie diutak-atik",
          "padding error"
        ],
        "callout": "500 padding error  vs  403 invalid session"
      },
      {
        "title": "Tebak satu byte, paling banyak 256 kali",
        "text": [
          "Di CBC, blok ciphertext sebelumnya di-XOR ke plaintext berikutnya. Penyerang mengubah byte terakhirnya, mencoba 0 sampai 255.",
          "Saat jawabannya berubah jadi \"invalid session\", byte itu terdekripsi jadi <code>01</code>: padding valid. Satu XOR lalu memberi <b>byte plaintext yang asli</b>."
        ],
        "subs": {
          "res": "47 belum tahu · 1 byte ketemu"
        },
        "metrics": [
          {
            "label": "Request untuk byte ini",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "tebak 0x00…0xff",
          "invalid session",
          "1 byte"
        ]
      },
      {
        "title": "Ulangi untuk setiap byte",
        "text": [
          "Berikutnya penyerang membidik padding <code>02 02</code>, lalu <code>03 03 03</code>, bergeser satu byte ke kiri setiap kali, blok demi blok.",
          "Seluruh cookie jebol dalam paling banyak 48 × 256 = 12.288 request: beberapa menit traffic <b>otomatis</b>."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "Request maks",
            "value": "12.288"
          },
          {
            "label": "Perlu key",
            "value": "tidak"
          }
        ],
        "flows": [
          null,
          null,
          "byte berikutnya"
        ]
      },
      {
        "title": "Solusinya: cek tag dulu",
        "text": [
          "Dengan AEAD seperti AES-GCM tak ada padding, dan tag dicek sebelum dekripsi. Setiap cookie yang diutak-atik gagal dengan cara yang sama, jadi tak ada yang bisa dipelajari.",
          "Kembalikan juga satu <b>error seragam</b> dengan timing yang sama untuk setiap kegagalan."
        ],
        "takeaway": "Autentikasi sebelum dekripsi, dan gagal dengan cara yang sama setiap kali.",
        "subs": {
          "srv": "AES-GCM: cek tag dulu"
        },
        "metrics": [
          {
            "label": "Error berbeda",
            "value": "1"
          },
          {
            "label": "Byte bocor",
            "value": "0"
          }
        ],
        "flows": [
          "cookie diutak-atik",
          "tag ✗ (selalu)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Server CBC mengembalikan HTTP 500 untuk padding buruk dan HTTP 200 dengan \"silakan login\" untuk sesi buruk. Apakah itu padding oracle?",
        "options": [
          "Bukan: tak ada pesan yang menyebut padding",
          "Ya: status code-nya beda, dan hanya itu yang dibutuhkan penyerang",
          "Hanya kalau penyerang tahu key-nya",
          "Bukan: HTTPS menyembunyikan status code"
        ],
        "why": "Oracle adalah perbedaan teramati apa pun antara \"padding tidak valid\" dan \"padding valid\". Kode, pesan, atau waktu respons yang berbeda semuanya terhitung."
      },
      {
        "q": "Kira-kira paling banyak berapa request untuk mendekripsi cookie CBC 32 byte lewat padding oracle?",
        "options": [
          "32",
          "256",
          "8.192",
          "2¹²⁸"
        ],
        "why": "Paling banyak 256 tebakan per byte: 32 × 256 = 8.192. Satu byte per langkah mengubah pencarian mustahil jadi pencarian kecil."
      }
    ]
  }
});
