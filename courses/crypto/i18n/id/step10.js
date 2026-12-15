// Bahasa Indonesia: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Tanda tangani dengan private, verifikasi dengan public",
    "summary": "Vendor menandatangani update software; setiap laptop mengeceknya dengan public key vendor, jadi mirror yang mengubah satu byte ketahuan.",
    "nodes": {
      "upd": {
        "label": "Update 2.4",
        "sub": "app-2.4.pkg · 80 MB"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "digest 32 byte",
        "tag": "hash"
      },
      "sign": {
        "label": "Tanda tangan",
        "sub": "private key vendor",
        "tag": "vendor"
      },
      "mirror": {
        "label": "Mirror unduhan",
        "sub": "dikelola pihak ketiga",
        "tag": "mirror"
      },
      "laptop": {
        "label": "Laptop",
        "sub": "punya public key vendor"
      },
      "verify": {
        "label": "Verifikasi",
        "sub": "hash file, cek sig",
        "tag": "updater"
      }
    },
    "edges": {
      "u-m": "file",
      "s-m": "signature",
      "m-l": "file + sig"
    },
    "steps": [
      {
        "title": "Update lewat tangan orang asing",
        "text": [
          "Vendor merilis update 80 MB. Update itu sampai ke jutaan laptop lewat mirror unduhan yang tidak dikelola vendor.",
          "Tiap laptop hanya boleh memasangnya jika <b>persis</b> sama dengan yang dibangun vendor."
        ],
        "metrics": [
          {
            "label": "Update",
            "value": "80 MB"
          }
        ],
        "flows": [
          "file",
          "file"
        ]
      },
      {
        "title": "Hash file-nya dulu",
        "text": [
          "Menandatangani 80 MB secara langsung akan lambat, jadi vendor meng-hash-nya dulu dengan SHA-256.",
          "<b>Digest</b> 32 byte itu mewakili seluruh file: ubah satu byte dan digest-nya berubah total."
        ],
        "metrics": [
          {
            "label": "Digest",
            "value": "32 B"
          }
        ],
        "flows": [
          "80 MB"
        ]
      },
      {
        "title": "Tandatangani digest dengan private key",
        "text": [
          "Vendor menandatangani digest dengan private key-nya. Hasilnya adalah <b>signature</b>: 64 byte dengan Ed25519 atau ECDSA P-256.",
          "Hanya private key yang bisa membuatnya. Signature dikirim di samping file."
        ],
        "metrics": [
          {
            "label": "Signature",
            "value": "64 B"
          }
        ],
        "flows": [
          "digest",
          "sig"
        ]
      },
      {
        "title": "Siapa pun yang punya public key bisa memverifikasi",
        "text": [
          "Laptop sudah dibekali public key vendor. Ia meng-hash file yang diterima dan mengecek signature terhadap digest itu.",
          "Cocok, jadi update-nya <b>asli</b> dan dipasang."
        ],
        "takeaway": "Private key menandatangani, public key memverifikasi. Siapa pun bisa mengecek; hanya satu yang bisa menandatangani.",
        "flows": [
          "file + sig",
          "valid"
        ]
      },
      {
        "title": "Satu byte berubah, verifikasi gagal",
        "text": [
          "Mirror yang diretas menyisipkan malware, mengubah file. Digest di laptop tak lagi cocok dengan yang ditandatangani, jadi cek gagal dan update-nya <b>ditolak</b>.",
          "Penyerang tak bisa menandatangani file baru: itu butuh private key vendor."
        ],
        "takeaway": "Signature mengikat byte yang persis ke pemegang key. Perubahan apa pun merusaknya.",
        "subs": {
          "mirror": "diretas · beda 1 byte",
          "verify": "tidak valid · ditolak"
        },
        "metrics": [
          {
            "label": "Byte berubah",
            "value": "1"
          },
          {
            "label": "Terpasang",
            "value": "tidak"
          }
        ],
        "flows": [
          "diutak-atik",
          "tidak valid"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Penyerang di mirror menukar update dan signature-nya sekaligus, menandatangani yang palsu dengan private key-nya sendiri. Apa yang dilakukan laptop?",
        "options": [
          "Memasangnya: file dan signature-nya cocok",
          "Menolaknya: signature tidak lolos verifikasi dengan public key vendor yang tertanam di laptop",
          "Memasangnya jika hash SHA-256 di unduhan cocok",
          "Bertanya ke mirror key mana yang menandatanganinya"
        ],
        "why": "Signature hanya berarti jika lolos verifikasi dengan key yang sudah kamu percayai. Laptop mengecek terhadap public key vendor, bukan key apa pun yang datang bersama unduhan."
      },
      {
        "q": "Sebuah mirror memublikasikan update vendor dengan hash SHA-256 yang cocok di sampingnya, tapi tanpa signature. Kenapa itu lebih lemah?",
        "options": [
          "SHA-256 sudah jebol",
          "Siapa pun yang mengubah file juga bisa mengubah hash yang dipublikasikan",
          "Hash terlalu panjang untuk dibandingkan"
        ],
        "why": "Hash polos tidak punya key di baliknya. Signature hanya bisa dibuat dengan private key, jadi penyerang tak bisa membuatnya ulang."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "Nonce reuse ECDSA membocorkan private key",
    "summary": "Server signing milik pembuat konsol memakai nonce rahasia yang sama untuk setiap signature; dua signature sudah cukup untuk menghitung private key.",
    "nodes": {
      "signer": {
        "label": "Server signing",
        "sub": "key d · nonce k",
        "tag": "pembuat konsol"
      },
      "sig1": {
        "label": "Signature 1",
        "sub": "game A · (r, s₁)"
      },
      "sig2": {
        "label": "Signature 2",
        "sub": "game B · (r, s₂)"
      },
      "eve": {
        "label": "Penyerang",
        "sub": "kumpulkan sig publik",
        "tag": "penyerang"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "mainan: k = 17",
        "tag": "terungkap"
      },
      "dn": {
        "label": "Private key d",
        "sub": "mainan: d = 42",
        "tag": "terungkap"
      }
    },
    "edges": {
      "e-k": "kurangkan",
      "k-d": "hitung"
    },
    "steps": [
      {
        "title": "Tiap signature ECDSA butuh rahasia baru",
        "text": [
          "Signature ECDSA adalah dua angka (r, s). r berasal dari titik k·G; s mencampur k, hash pesan h, dan private key d: s = (h + r·d) / k.",
          "k adalah <b>nonce</b>. Ia harus acak, rahasia, dan tak pernah dipakai dua kali."
        ],
        "metrics": [
          {
            "label": "Angka mainan",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Signer yang bug memakai ulang k",
        "text": [
          "Server signing ini memakai k yang sama untuk setiap signature. k sama berarti titik k·G sama, jadi r yang sama muncul di setiap signature.",
          "Siapa pun bisa melihat <b>r yang berulang</b>. Nilai mainan: r = 23, s₁ = 99 (game A), s₂ = 66 (game B)."
        ],
        "subs": {
          "sig1": "A · r = 23, s₁ = 99",
          "sig2": "B · r = 23, s₂ = 66"
        },
        "flows": [
          "r = 23",
          "r = 23"
        ]
      },
      {
        "title": "Signature itu publik",
        "text": [
          "Signature ikut dikirim di setiap game, dan hash game A dan B mudah dihitung: mainan h₁ = 10, h₂ = 55.",
          "Penyerang kini punya dua persamaan dengan dua variabel tak diketahui yang sama, k dan d. Itu <b>sistem yang bisa dipecahkan</b>."
        ],
        "subs": {
          "eve": "h₁ = 10, h₂ = 55"
        },
        "flows": [
          "r, s₁, h₁",
          "r, s₂, h₂"
        ]
      },
      {
        "title": "Kurangkan untuk mendapat k",
        "text": [
          "Kurangkan kedua persamaan dan d hilang: s₁ − s₂ = (h₁ − h₂) / k.",
          "Jadi k = (h₁ − h₂) / (s₁ − s₂). Mainan: (10 − 55) / (99 − 66) mod 101 = 17. <b>Nonce</b> rahasianya terbongkar."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Lalu private key-nya",
        "text": [
          "Dengan k diketahui, susun ulang salah satu signature: d = (s·k − h) / r.",
          "Mainan: (99·17 − 10) / 23 mod 101 = 42. Itulah <b>private key</b>-nya. Penyerang kini bisa menandatangani apa pun sebagai pembuat konsol."
        ],
        "metrics": [
          {
            "label": "Signature dibutuhkan",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "Ini terjadi pada sebuah konsol game",
        "text": [
          "Pada 2010, peneliti menunjukkan server code-signing sebuah konsol game memakai k yang konstan. Mereka memulihkan key-nya, dan siapa pun bisa menandatangani software yang akan dijalankan konsol itu.",
          "Bahkan beberapa <b>bit yang bias</b> di k membocorkan d lewat banyak signature, dengan serangan lattice."
        ],
        "takeaway": "ECDSA: satu nonce berulang membuka private key. k harus unik dan rahasia.",
        "subs": {
          "signer": "key d bocor"
        }
      }
    ],
    "quiz": [
      {
        "q": "Kamu melihat dua signature ECDSA dari key yang sama dengan nilai r yang sama. Apa artinya?",
        "options": [
          "Tidak ada; r memang publik",
          "Nonce k yang sama dipakai ulang, jadi private key bisa dihitung",
          "Kedua pesannya identik",
          "Signature-nya tidak valid"
        ],
        "why": "r hanya bergantung pada k. r berulang berarti k berulang, dan dua signature dengan k yang sama memberi dua persamaan yang bisa dipecahkan untuk k lalu d."
      },
      {
        "q": "Sebuah tim membuat k dari counter (1, 2, 3, …) supaya tak pernah berulang. Apakah itu aman?",
        "options": [
          "Ya, k tak pernah berulang",
          "Tidak, k juga harus rahasia dan tak bisa ditebak; k yang diketahui membuka d dari satu signature saja",
          "Hanya kalau counter dimulai dari angka besar"
        ],
        "why": "Dengan k diketahui, d = (s·k − h)/r dari satu signature saja. Nonce harus unik, rahasia, dan acak seragam (atau diturunkan secara deterministik, seperti RFC 6979 dan EdDSA)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Kamu membuat SSH key dengan ssh-keygen -t ed25519: nonce-nya berasal dari hash, bukan generator acak, key-nya 32 byte dan signature-nya 64.",
    "nodes": {
      "priv": {
        "label": "Private key",
        "sub": "seed 32 byte",
        "tag": "rahasia"
      },
      "msg": {
        "label": "Data login",
        "sub": "sesi SSH yang ditandatangani"
      },
      "rng": {
        "label": "Generator acak",
        "sub": "ECDSA butuh tiap kali"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA: k acak",
        "tag": "per signature"
      },
      "sig": {
        "label": "Signature",
        "sub": "R ‖ S · 64 byte"
      },
      "server": {
        "label": "Server SSH",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "k acak",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA bertaruh pada generator acak",
        "text": [
          "ECDSA butuh nonce acak baru untuk setiap signature. Generator yang lemah (VM hasil kloning, library yang bug) bisa membocorkan key.",
          "Kamu sedang membuat SSH key dan ingin menghapus <b>titik gagal</b> itu sepenuhnya."
        ]
      },
      {
        "title": "EdDSA mendapat nonce lewat hash",
        "text": [
          "Ed25519 menghitung nonce sebagai SHA-512 dari separuh rahasia key yang di-hash ditambah pesannya. Tanpa generator acak saat menandatangani.",
          "Pesan sama, nonce sama; pesan beda, nonce beda. <b>Nonce deterministik</b> ini tak bisa berulang secara tak sengaja."
        ],
        "takeaway": "Tanpa keacakan saat menandatangani, jadi tanpa bug keacakan buruk.",
        "subs": {
          "nonce": "SHA-512(separuh key ‖ msg)",
          "rng": "tidak dibutuhkan"
        },
        "labels": {
          "r-n": "tak dipakai"
        },
        "flows": [
          "separuh key",
          "msg"
        ]
      },
      {
        "title": "Key kecil, signature kecil",
        "text": [
          "Nonce memberi titik R; signature-nya adalah R ditambah angka S: total 64 byte.",
          "Public key-nya 32 byte. Ed25519 menawarkan keamanan sekitar 128 bit pada kurva <b>edwards25519</b>, field yang sama dengan X25519."
        ],
        "metrics": [
          {
            "label": "Public key",
            "value": "32 B"
          },
          {
            "label": "Signature",
            "value": "64 B"
          },
          {
            "label": "Keamanan",
            "value": "~128 bit"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "Login SSH dengan ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> menulis baris publik seperti <code>ssh-ed25519 AAAAC3Nz…</code> yang kamu tambahkan ke <b>authorized_keys</b> di server.",
          "Saat login laptop-mu menandatangani data sesi; server mengeceknya dengan key 32 byte itu."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "sig"
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… kamu@laptop"
      },
      {
        "title": "Cepat dan sulit disalahgunakan",
        "text": [
          "Ed25519 menandatangani dan memverifikasi dengan cepat dan dirancang berjalan dalam <b>constant time</b>, jadi timing tidak membocorkan key.",
          "Untuk signing key baru, ia pilihan default di SSH, dan banyak dipakai untuk menandatangani package dan commit."
        ],
        "takeaway": "Ed25519: nonce deterministik, key 32 byte, signature 64 byte."
      }
    ],
    "quiz": [
      {
        "q": "Kamu menandatangani pesan yang sama dua kali dengan key Ed25519 yang sama. Apa yang kamu dapat?",
        "options": [
          "Dua signature berbeda, karena nonce acak",
          "Signature yang sama kedua kalinya",
          "Error: pesan hanya boleh ditandatangani sekali"
        ],
        "why": "Nonce adalah hash dari key dan pesan, jadi input yang sama memberi nonce yang sama dan signature yang sama."
      },
      {
        "q": "Sekumpulan VM dikloning dari satu snapshot, jadi generator acaknya mulai dari state yang sama. Signing key mana yang paling berisiko?",
        "options": [
          "Key Ed25519",
          "Key ECDSA yang menandatangani dengan nonce acak",
          "Keduanya sama"
        ],
        "why": "Generator hasil kloning bisa memberi dua signature k yang sama, dan ECDSA lalu membocorkan key. Ed25519 tidak memakai generator saat menandatangani."
      }
    ]
  }
});
