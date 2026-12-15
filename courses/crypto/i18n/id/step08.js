// Bahasa Indonesia: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Sepasang key RSA",
    "summary": "Dengan bilangan prima mainan 61 dan 53, Ben membangun sepasang key RSA, Ana mengenkripsi 65 jadi 2790, dan hanya eksponen privat yang bisa membaliknya.",
    "nodes": {
      "primes": {
        "label": "Prima rahasia",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Public key",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Private key",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "melihat n dan e",
        "tag": "penyerang"
      },
      "ana": {
        "label": "Ana",
        "sub": "pesan m = 65"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "membuat key"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "lewat φ",
      "pub-ana": "dipublikasikan",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Mulai dengan dua bilangan prima rahasia",
        "text": [
          "Ben ingin siapa pun bisa mengiriminya rahasia. Ia memilih dua <b>bilangan prima</b> acak, p = 61 dan q = 53, dan tak memberi tahu siapa pun.",
          "Ini ukuran mainan supaya hitungannya muat di layar. Bilangan prima RSA sungguhan masing-masing 1.024 bit atau lebih."
        ],
        "metrics": [
          {
            "label": "p, q (mainan)",
            "value": "61, 53"
          },
          {
            "label": "p, q nyata",
            "value": "1.024+ bit tiap"
          }
        ]
      },
      {
        "title": "Public key: n dan e",
        "text": [
          "Ben mengalikan keduanya: n = 61 × 53 = 3233. Dengan eksponen kecil e = 17, pasangan (n, e) adalah <b>public key</b>-nya.",
          "Ia boleh memasangnya di mana saja. Mengalikan itu mudah; kembali dari 3233 ke 61 dan 53 adalah arah yang sulit."
        ],
        "metrics": [
          {
            "label": "n",
            "value": "3233"
          },
          {
            "label": "e",
            "value": "17"
          }
        ],
        "flows": [
          "61 × 53"
        ]
      },
      {
        "title": "Private key: d",
        "text": [
          "Ben menghitung φ = (p − 1)(q − 1) = 60 × 52 = 3120, lalu angka d dengan e·d ≡ 1 (mod φ): d = 2753.",
          "d itulah <b>private key</b>. Menghitungnya butuh φ, dan φ butuh p dan q."
        ],
        "metrics": [
          {
            "label": "φ",
            "value": "3120"
          },
          {
            "label": "d",
            "value": "2753"
          }
        ],
        "flows": [
          "φ = 3120"
        ],
        "callout": "17 × 2753 = 46.801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana mengenkripsi dengan public key",
        "text": [
          "Ana mengambil (3233, 17) dan mengenkripsi pesannya m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Siapa pun bisa melakukan langkah ini. Itulah inti <b>enkripsi public key</b>."
        ],
        "metrics": [
          {
            "label": "m",
            "value": "65"
          },
          {
            "label": "c",
            "value": "2790"
          }
        ],
        "flows": [
          "(3233, 17)",
          "65"
        ]
      },
      {
        "title": "Hanya Ben yang bisa mendekripsi",
        "text": [
          "Ben menghitung <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. Pesannya kembali.",
          "Memangkatkan dengan e lalu dengan d saling membatalkan karena e·d ≡ 1 (mod φ). Inilah <b>trapdoor</b> RSA."
        ],
        "takeaway": "Enkripsi dengan (n, e); dekripsi dengan d. n sama, eksponen beda.",
        "subs": {
          "ben": "memulihkan m = 65"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "Keamanan bertumpu pada faktorisasi",
        "text": [
          "Eve melihat n = 3233 dan e = 17. Kalau ia bisa <b>memfaktorkan</b> n jadi 61 × 53, ia bisa membangun ulang φ dan d. Dengan angka mainan, ia bisa, seketika.",
          "n sungguhan berukuran 2048 sampai 4096 bit (617 sampai 1.234 digit). Tak ada metode yang dikenal yang bisa memfaktorkannya dalam waktu yang berguna."
        ],
        "takeaway": "Siapa yang memfaktorkan n mendapat private key. n yang besar menjauhkannya.",
        "subs": {
          "eve": "3233 = 61 × 53 (mainan: mudah)"
        },
        "metrics": [
          {
            "label": "n mainan",
            "value": "langsung terfaktor"
          },
          {
            "label": "n nyata",
            "value": "2048–4096 bit"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RSA mainan dengan p = 5, q = 11, dan e = 3. Berapa n, dan berapa φ?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Lalu d adalah invers 3 mod 40, yaitu 27."
      },
      {
        "q": "Mana yang aman dipublikasikan Ben?",
        "options": [
          "p dan q",
          "d",
          "φ",
          "n dan e"
        ],
        "why": "Public key adalah (n, e). Masing-masing p, q, φ, atau d membuat siapa pun bisa menghitung private key."
      }
    ]
  },
  "textbook-rsa": {
    "title": "Textbook RSA itu rusak",
    "summary": "Suara \"ya\"/\"tidak\" yang dienkripsi dengan RSA mentah bisa dibaca siapa pun yang mengenkripsi kedua jawaban dengan public key lalu membandingkan; keacakan OAEP menghentikannya.",
    "nodes": {
      "pub": {
        "label": "Public key pemilu",
        "sub": "(n, e): siapa pun bisa ambil"
      },
      "voter": {
        "label": "Pemilih",
        "sub": "memilih \"ya\""
      },
      "enc": {
        "label": "Enkripsi RSA",
        "sub": "c = m^e mod n, mentah"
      },
      "box": {
        "label": "Server surat suara",
        "sub": "menyimpan c"
      },
      "eve": {
        "label": "Eve",
        "sub": "melihat suara lewat",
        "tag": "penyerang"
      },
      "table": {
        "label": "Tabel tebakan Eve",
        "sub": "\"ya\" → 5c1f… · \"tidak\" → 0e73…"
      }
    },
    "edges": {
      "e-eve": "salin",
      "eve-t": "bandingkan"
    },
    "steps": [
      {
        "title": "Surat suara rahasia dengan RSA",
        "text": [
          "Pemungutan suara online mengenkripsi tiap surat suara dengan RSA public key pemilu, langsung dari rumusnya: <code>c = m^e mod n</code>, tanpa padding.",
          "Itulah <b>textbook RSA</b>. Hanya ada dua pesan yang mungkin: \"ya\" dan \"tidak\"."
        ],
        "metrics": [
          {
            "label": "Suara mungkin",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "\"ya\"",
          "5c1f…"
        ]
      },
      {
        "title": "Suara sama, ciphertext sama",
        "text": [
          "Tak ada yang acak masuk ke rumusnya. Setiap \"ya\" terenkripsi jadi persis <code>5c1f…</code>, setiap kali, untuk setiap pemilih.",
          "Textbook RSA itu <b>deterministik</b>."
        ],
        "flows": [
          "\"ya\"",
          "5c1f…"
        ],
        "callout": "\"ya\" → 5c1f…, lagi dan lagi"
      },
      {
        "title": "Eve mengenkripsi setiap suara yang mungkin",
        "text": [
          "Public key-nya publik, jadi Eve mengenkripsi \"ya\" dan \"tidak\" sendiri. Dua enkripsi membangun seluruh <b>tabel tebakan</b>-nya.",
          "Ia tak pernah butuh private key."
        ],
        "metrics": [
          {
            "label": "Enkripsi yang Eve perlu",
            "value": "2"
          }
        ],
        "flows": [
          "\"ya\", \"tidak\""
        ]
      },
      {
        "title": "Cocokkan, dan suaranya terbuka",
        "text": [
          "Eve menyalin satu surat suara dari jaringan dan mencarinya: <code>5c1f…</code> adalah \"ya\". Setiap surat suara bisa dibaca dengan cara yang sama.",
          "Dengan sedikit pesan yang mungkin, cipher deterministik adalah <b>tabel lookup</b>."
        ],
        "takeaway": "Enkripsi deterministik + sedikit pilihan pesan = tanpa kerahasiaan.",
        "subs": {
          "table": "5c1f… = \"ya\" ✓"
        },
        "metrics": [
          {
            "label": "Suara terbaca",
            "value": "semua"
          }
        ],
        "flows": [
          "5c1f…",
          "cocok: \"ya\""
        ]
      },
      {
        "title": "OAEP menambahkan keacakan",
        "text": [
          "Padding <b>OAEP</b> mencampurkan byte acak baru ke pesan sebelum langkah RSA. \"ya\" yang sama kini memberi ciphertext berbeda setiap kali.",
          "Tabel Eve tak cocok dengan apa pun, dan OAEP juga memblokir trik manipulasi lain."
        ],
        "takeaway": "Jangan pernah pakai RSA mentah. Enkripsi dengan RSA-OAEP (dan tandatangani dengan RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP: padding acak",
          "table": "91a4… → tak cocok"
        },
        "metrics": [
          {
            "label": "Suara sama, ciphertext sama",
            "value": "tak pernah"
          }
        ],
        "flows": [
          "\"ya\"",
          "91a4…",
          "91a4…",
          "tak cocok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah rumah sakit mengenkripsi golongan darah tiap pasien (8 nilai mungkin) dengan RSA mentah di bawah key yang dipublikasikan. Seberapa sulit membaca semuanya?",
        "options": [
          "Mustahil tanpa private key",
          "Mudah: enkripsi ke-8 nilai lalu bandingkan",
          "Perlu memfaktorkan n",
          "Hanya mungkin dengan komputer kuantum"
        ],
        "why": "RSA mentah itu deterministik dan key-nya publik, jadi 8 enkripsi memberi tabel lookup yang lengkap."
      },
      {
        "q": "Apa yang diubah OAEP?",
        "options": [
          "Membuat key lebih panjang",
          "Menyembunyikan public key",
          "Mencampur byte acak ke tiap pesan, jadi ciphertext tak pernah berulang",
          "Mengganti RSA dengan AES"
        ],
        "why": "OAEP adalah padding acak yang diterapkan sebelum operasi RSA. Pesan sama, ciphertext beda setiap kali, jadi tebak-lalu-bandingkan gagal."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Enkripsi hibrida",
    "summary": "Untuk mengirim backup 2 GB ke RSA public key seseorang, enkripsi datanya dengan key AES-GCM baru dan pakai RSA hanya untuk membungkus key 32 byte itu.",
    "nodes": {
      "backup": {
        "label": "Backup",
        "sub": "2 GB"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "cepat, ukuran apa pun"
      },
      "key": {
        "label": "Key AES",
        "sub": "32 byte acak"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "public key penerima"
      },
      "pkg": {
        "label": "Paket terenkripsi",
        "sub": "kosong"
      },
      "rcpt": {
        "label": "Penerima",
        "sub": "memegang private key"
      }
    },
    "edges": {
      "b-r": "semua 2 GB?"
    },
    "steps": [
      {
        "title": "RSA tak sanggup membawa 2 GB",
        "text": [
          "Kamu harus mengirim backup 2 GB ke partner yang hanya memberimu RSA-2048 public key. RSA-OAEP dengan SHA-256 paling banyak memuat <b>190 byte</b> per operasi.",
          "Itu berarti lebih dari 10 juta operasi RSA, masing-masing ribuan kali lebih lambat dari AES untuk byte yang sama."
        ],
        "metrics": [
          {
            "label": "Batas RSA-2048 OAEP",
            "value": "190 byte"
          },
          {
            "label": "Operasi dibutuhkan",
            "value": "> 10 juta"
          }
        ],
        "flows": [
          "2 GB"
        ]
      },
      {
        "title": "Buat key AES baru",
        "text": [
          "Sebagai gantinya, buat key AES 256 bit acak khusus untuk backup ini: 32 byte dari generator acak yang aman.",
          "Key sekali pakai ini adalah <b>data key</b> (atau session key)."
        ],
        "metrics": [
          {
            "label": "Data key",
            "value": "32 byte"
          }
        ]
      },
      {
        "title": "AES-GCM mengenkripsi data",
        "text": [
          "AES-256-GCM mengenkripsi seluruh 2 GB dengan data key dan menambahkan tag 16 byte. Dengan hardware AES itu makan sekitar satu detik.",
          "Bagian ini membawa muatan besarnya: kecepatan <b>simetris</b> untuk data besar."
        ],
        "subs": {
          "pkg": "ciphertext 2 GB + tag"
        },
        "flows": [
          "key",
          "2 GB",
          "ciphertext"
        ]
      },
      {
        "title": "RSA hanya membungkus key",
        "text": [
          "Kini RSA-OAEP hanya mengenkripsi key AES 32 byte dengan public key penerima. Keluarlah 256 byte: <b>wrapped key</b>.",
          "Satu operasi RSA, jauh di bawah batas 190 byte."
        ],
        "takeaway": "Asimetris untuk key, simetris untuk data.",
        "subs": {
          "pkg": "ciphertext 2 GB + wrapped key 256 byte"
        },
        "metrics": [
          {
            "label": "Operasi RSA",
            "value": "1"
          },
          {
            "label": "Overhead",
            "value": "256 + 16 byte"
          }
        ],
        "flows": [
          "32 B",
          "256 B"
        ]
      },
      {
        "title": "Penerima membaliknya",
        "text": [
          "Private key penerima membuka bungkus key AES; AES-GCM mengecek tag dan mendekripsi 2 GB itu.",
          "Inilah <b>enkripsi hibrida</b>, pola di balik PGP, S/MIME, dan \"envelope encryption\" di cloud."
        ],
        "takeaway": "Kripto public key memindahkan rahasia kecil; AEAD simetris memindahkan datanya.",
        "subs": {
          "rcpt": "buka key → dekripsi 2 GB"
        },
        "flows": [
          "paket"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dalam enkripsi hibrida, apa yang sebenarnya dienkripsi RSA public key?",
        "options": [
          "Seluruh file, dalam potongan 190 byte",
          "Hanya key simetris acak",
          "Hash file-nya",
          "Tag AES-GCM"
        ],
        "why": "RSA membungkus data key acak yang pendek. Datanya sendiri lewat AEAD simetris yang cepat."
      },
      {
        "q": "Kamu mengirim backup 2 GB yang sama ke tiga penerima. Apa cara benar yang paling murah?",
        "options": [
          "Enkripsi backup tiga kali dengan tiga key AES",
          "Enkripsi sekali dengan satu key AES, lalu bungkus key itu tiga kali, sekali per RSA key penerima",
          "Enkripsi dengan RSA tiga kali",
          "Kirim key AES dalam plaintext bersama file-nya"
        ],
        "why": "Enkripsi muatan besarnya dilakukan sekali. Tiap penerima hanya butuh salinan wrapped key 256 byte miliknya dari data key yang sama."
      }
    ]
  }
});
