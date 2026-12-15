// Bahasa Indonesia: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: hash dengan key",
    "summary": "Penyedia pembayaran menandatangani tiap webhook dengan HMAC-SHA256 dan secret bersama, jadi server-mu bisa menolak pesan \"order dibayar\" palsu.",
    "nodes": {
      "prov": {
        "label": "Penyedia bayar",
        "sub": "mengirim webhook"
      },
      "shop": {
        "label": "Server-mu",
        "sub": "POST /webhook"
      },
      "key": {
        "label": "Webhook secret",
        "sub": "whsec_… dibagi sekali",
        "tag": "rahasia"
      },
      "atk": {
        "label": "Penyerang",
        "sub": "tahu URL-mu",
        "tag": "penyerang"
      }
    },
    "edges": {
      "p-s": "order dibayar",
      "a-s": "webhook palsu"
    },
    "steps": [
      {
        "title": "\"Order 1042 sudah dibayar\"",
        "text": [
          "Saat pelanggan membayar $80, penyedia memanggil server-mu: sebuah <b>webhook</b> yang bilang order 1042 sudah dibayar. Server-mu lalu mengirim barangnya.",
          "Tapi URL itu publik. Bagaimana kamu tahu pesannya datang dari penyedia?"
        ],
        "metrics": [
          {
            "label": "Order",
            "value": "1042"
          },
          {
            "label": "Jumlah",
            "value": "$80"
          }
        ],
        "flows": [
          "1042 bayar $80"
        ]
      },
      {
        "title": "Hash biasa tak membuktikan apa-apa",
        "text": [
          "Misalkan header-nya membawa SHA-256 dari body. Penyerang menulis \"order 1043 dibayar\", meng-hash-nya, dan mengirim keduanya.",
          "Cek-mu lolos, karena hash <b>tak punya rahasia</b>: siapa pun bisa menghitungnya untuk pesan apa pun."
        ],
        "metrics": [
          {
            "label": "Cek hash",
            "value": "lolos"
          },
          {
            "label": "Barang terkirim",
            "value": "gratis"
          }
        ],
        "flows": [
          "1043 bayar + sha256"
        ]
      },
      {
        "title": "Campurkan secret bersama",
        "text": [
          "Saat kamu menyiapkan webhook, penyedia memberimu secret yang hanya diketahui kalian berdua.",
          "Kini tiap webhook membawa <b>HMAC</b>-SHA256(secret, body): tag 32 byte yang berubah total jika secret atau satu byte body berubah."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "32 byte"
          }
        ],
        "flows": [
          "secret",
          "secret",
          "body + tag"
        ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Hitung ulang dan bandingkan",
        "text": [
          "Server-mu menghitung HMAC-SHA256 dari body yang diterima dengan salinan secret miliknya.",
          "Tag-nya sama dengan yang di header: body datang dari pemegang secret dan tidak diubah. Tag itu adalah <b>MAC</b>, message authentication code."
        ],
        "takeaway": "Tag HMAC = bukti pengirim tahu key bersama.",
        "subs": {
          "shop": "tag cocok: kirim"
        },
        "flows": [
          "1042 bayar $80"
        ]
      },
      {
        "title": "Pemalsuannya gagal",
        "text": [
          "Penyerang mengirim lagi \"order 1043 dibayar\", kini dengan tag karangan. Tanpa secret, peluang menebak tag 256 bit yang benar sekitar <b>2⁻²⁵⁶</b>.",
          "Tag-nya beda, jadi server-mu menjawab 401 dan tidak mengirim apa pun."
        ],
        "takeaway": "Hash: siapa pun bisa membuatnya. HMAC: hanya pemegang key.",
        "subs": {
          "shop": "tag beda: 401"
        },
        "metrics": [
          {
            "label": "Webhook palsu",
            "value": "ditolak"
          },
          {
            "label": "Webhook asli",
            "value": "diterima"
          }
        ],
        "flows": [
          "1043 + tag tebakan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah service internal menandatangani pesan dengan HMAC. Pihak ketiga ingin membuktikan nanti bahwa service itu, bukan penerimanya, yang menulis pesan. Apakah HMAC memberikannya?",
        "options": [
          "Ya, tag membuktikan service yang menulisnya",
          "Tidak: kedua pihak memegang key yang sama, jadi siapa pun dari mereka bisa membuat tag-nya",
          "Ya, kalau memakai SHA-512 alih-alih SHA-256"
        ],
        "why": "MAC membuktikan asal hanya di antara pemegang key. Membuktikannya ke pihak luar butuh digital signature, di mana hanya pengirim yang punya private key."
      },
      {
        "q": "Nilai header mana yang menghentikan webhook palsu?",
        "options": [
          "SHA-256(body)",
          "HMAC-SHA256(secret, body)",
          "Nama penyedia di header \"From\"",
          "Request ID acak"
        ],
        "why": "Hanya nilai yang bergantung pada rahasia yang tak dimiliki penyerang yang bisa membuktikan asal. Semua yang lain bisa disalin atau dihitung ulang."
      }
    ]
  },
  "length-extension": {
    "title": "Kenapa bukan hash(key + pesan)",
    "summary": "Sebuah API menandatangani \"amount=10\" dengan SHA-256(key ‖ pesan). Penyerang yang tak pernah melihat key menambahkan \"&admin=true\" dan tetap bisa menghitung tag yang valid.",
    "nodes": {
      "cli": {
        "label": "Client",
        "sub": "request bertanda"
      },
      "api": {
        "label": "Server API",
        "sub": "tag = sha256(key‖msg)"
      },
      "atk": {
        "label": "Penyerang",
        "sub": "tanpa key",
        "tag": "penyerang"
      },
      "st": {
        "label": "State SHA-256",
        "sub": "digest = state akhir",
        "tag": "internal"
      }
    },
    "edges": {
      "c-a": "msg + tag",
      "c-x": "mengamati",
      "x-s": "lanjutkan",
      "s-a": "palsu"
    },
    "steps": [
      {
        "title": "MAC buatan sendiri",
        "text": [
          "Sebuah API mengecek request dengan tag = SHA-256(key ‖ pesan), key ditempel di depan. Kelihatannya aman: tanpa key, tak ada yang bisa menghitung tag-nya.",
          "Ini adalah <b>secret-prefix MAC</b>, dan ini rusak."
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "sha256(key ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "Penyerang melihat satu request bertanda",
        "text": [
          "Penyerang mendapat <b>satu pesan dan tag-nya</b>: dari akunnya sendiri, file log, atau proxy. Key-nya tetap rahasia.",
          "Hanya itu yang ia perlukan, karena cara SHA-256 dibangun."
        ],
        "metrics": [
          {
            "label": "Penyerang tahu",
            "value": "msg + tag"
          },
          {
            "label": "Key",
            "value": "tak diketahui"
          }
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "msg \"amount=10\", tag 9b74…, key ???"
      },
      {
        "title": "Digest adalah state mesinnya",
        "text": [
          "SHA-256 memakan input per blok 64 byte, membawa state 256 bit dari blok ke blok. Desain ini disebut <b>Merkle–Damgård</b>.",
          "Digest akhirnya hanyalah state itu. Jadi tag 9b74… memberi tahu penyerang di mana hashing berhenti."
        ],
        "flows": [
          "muat 9b74…"
        ]
      },
      {
        "title": "Lanjutkan hashing: tag palsu yang valid",
        "text": [
          "Penyerang melanjutkan dari state itu dan meng-hash byte tambahan: padding SHA-256, lalu \"&admin=true\". Hasilnya adalah tag yang benar untuk pesan yang lebih panjang.",
          "<b>Length extension</b> ini hanya butuh tebakan panjang key, dan beberapa percobaan sudah cukup."
        ],
        "subs": {
          "api": "tag valid: admin!"
        },
        "metrics": [
          {
            "label": "Perlu key",
            "value": "tidak"
          },
          {
            "label": "Tag palsu",
            "value": "diterima"
          }
        ],
        "flows": [
          "…&admin=true · c41e…"
        ]
      },
      {
        "title": "Pernah terjadi: Flickr, 2009",
        "text": [
          "API Flickr menandatangani panggilan dengan hash MD5 dari secret ‖ parameter. Pada 2009 peneliti Duong dan Rizzo memalsukan panggilan bertanda dengan serangan persis ini.",
          "MD5, SHA-1, SHA-256, dan SHA-512 semuanya <b>rentan</b> bila dipakai seperti ini."
        ],
        "metrics": [
          {
            "label": "API Flickr",
            "value": "2009"
          }
        ],
        "flows": [
          "lanjutkan",
          "panggilan palsu"
        ]
      },
      {
        "title": "Solusinya: pakai HMAC",
        "text": [
          "<b>HMAC</b> meng-hash dua kali: hash dalam dari key dan pesan, lalu hash luar dengan key lagi. Tag-nya adalah digest luar, yang tak membuka apa pun yang berguna tentang state dalam.",
          "SHA-256 yang sama di dalamnya, tapi serangan extension gagal."
        ],
        "takeaway": "Jangan pernah membuat MAC sebagai hash(key ‖ msg). Pakai HMAC.",
        "subs": {
          "api": "HMAC-SHA256: ditolak"
        },
        "metrics": [
          {
            "label": "Tag palsu",
            "value": "ditolak"
          }
        ],
        "flows": [
          "panggilan palsu"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Rekan tim mengusulkan tag = SHA-256(secret + userId) untuk cookie login. Apa masalah utamanya?",
        "options": [
          "SHA-256 terlalu lambat untuk cookie",
          "Penyerang bisa memperpanjang data dan menghitung tag valid tanpa secret",
          "Tag-nya terlalu pendek",
          "Tidak ada, asalkan secret-nya panjang"
        ],
        "why": "Hashing secret-prefix dengan hash Merkle–Damgård memungkinkan length extension berapa pun panjang secret-nya. HMAC-SHA256 adalah solusi standarnya."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Bandingkan tag dalam constant time",
    "summary": "Server mengecek tag HMAC dengan perbandingan early-exit, dan waktu responsnya memberi tahu penyerang berapa byte yang benar, satu byte demi satu byte.",
    "nodes": {
      "atk": {
        "label": "Penyerang",
        "sub": "mengirim tag tebakan",
        "tag": "penyerang"
      },
      "srv": {
        "label": "Cek tag",
        "sub": "berhenti di beda pertama"
      },
      "clk": {
        "label": "Stopwatch",
        "sub": "rata-rata ribuan coba"
      },
      "tag": {
        "label": "Tag terungkap",
        "sub": "?? ?? ?? … (32 byte)"
      }
    },
    "edges": {
      "a-s": "tebak",
      "s-a": "401",
      "a-c": "ukur waktu"
    },
    "steps": [
      {
        "title": "\"==\" biasa berhenti lebih awal",
        "text": [
          "Server mengecek tag HMAC request palsu dengan perbandingan biasa. Ia menyusuri 32 byte dari kiri ke kanan dan kembali di perbedaan pertama: <b>early exit</b>.",
          "Jawabannya selalu benar. Tapi waktunya tidak selalu sama."
        ],
        "flows": [
          "00 00 00…",
          "401"
        ],
        "callout": "byte 1: 00 ≠ a7 → stop"
      },
      {
        "title": "Waktu membocorkan seberapa jauh ia sampai",
        "text": [
          "Kalau byte pertama benar, loop jalan satu langkah lebih lama. Bedanya kecil, hitungan nanodetik, tapi dirata-rata dari ribuan request ia menembus noise jaringan.",
          "Informasi yang bocor lewat waktu disebut <b>timing side channel</b>."
        ],
        "metrics": [
          {
            "label": "Byte ke-1 salah",
            "value": "lebih cepat"
          },
          {
            "label": "Byte ke-1 benar",
            "value": "sedikit lambat"
          }
        ],
        "flows": [
          "tebak",
          "401",
          "Δt"
        ]
      },
      {
        "title": "Byte 1: coba ke-256 nilai",
        "text": [
          "Penyerang mengirim 256 versi tag, hanya mengubah byte pertama, masing-masing berkali-kali. Yang paling lambat, a7, adalah yang benar.",
          "Ia sudah tahu satu byte <b>tanpa key</b>."
        ],
        "subs": {
          "tag": "a7 ?? ?? … (32 byte)"
        },
        "metrics": [
          {
            "label": "Tebakan byte 1",
            "value": "256"
          }
        ],
        "flows": [
          "a5",
          "a6",
          "a7",
          "a7 terlama"
        ]
      },
      {
        "title": "Lalu byte berikutnya, dan berikutnya",
        "text": [
          "Dengan a7 terkunci, byte 2 ditemukan dengan cara yang sama: 3f. Lalu byte 3, dan seterusnya.",
          "Itu sekitar 32 × 256 = 8.192 tebakan (dikali pengulangan untuk mengalahkan noise), bukan 2²⁵⁶. Serangannya bekerja <b>byte demi byte</b>."
        ],
        "subs": {
          "tag": "a7 3f 9c 02 … (32 byte)"
        },
        "metrics": [
          {
            "label": "Byte demi byte",
            "value": "≈ 8.192 tebakan"
          },
          {
            "label": "Tebak buta",
            "value": "2²⁵⁶"
          }
        ],
        "flows": [
          "a7 3f ??",
          "401 (lebih lambat)"
        ]
      },
      {
        "title": "Solusinya: selalu cek semua byte",
        "text": [
          "<b>Constant-time compare</b> memeriksa ke-32 byte di mana pun bedanya, jadi tag yang salah selalu butuh waktu yang sama.",
          "Pakai versi dari library: hmac.compare_digest di Python, crypto.timingSafeEqual di Node.js, MessageDigest.isEqual di Java."
        ],
        "takeaway": "Verifikasi MAC dengan constant-time compare, jangan pernah dengan ==.",
        "subs": {
          "srv": "cek semua 32 byte",
          "tag": "?? ?? ?? … (32 byte)"
        },
        "metrics": [
          {
            "label": "Kebocoran timing",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "tebak",
          "401",
          "Δt = 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kode Node.js-mu memakai `if (receivedTag === expectedTag)` untuk mengecek HMAC. Apa yang harus kamu ubah?",
        "options": [
          "Tidak ada: === itu persis",
          "Pakai crypto.timingSafeEqual pada kedua buffer",
          "Ganti HMAC-SHA256 dengan HMAC-SHA512",
          "Tambahkan delay acak sebelum setiap respons"
        ],
        "why": "=== bisa berhenti di karakter pertama yang berbeda dan membocorkan timing. Constant-time compare menghilangkan kebocoran itu; delay acak hanya menambah noise yang hilang lewat rata-rata."
      }
    ]
  }
});
