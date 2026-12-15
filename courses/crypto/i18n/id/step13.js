// Bahasa Indonesia: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Apa yang dijebol komputer kuantum",
    "summary": "Traffic yang direkam pada 2025 bisa dibuka bertahun-tahun kemudian: algoritma Shor menjebol key exchange, sementara Grover nyaris tak menggores AES-256.",
    "nodes": {
      "conn": {
        "label": "Sesi TLS",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Perekam",
        "sub": "simpan traffic terenkripsi",
        "tag": "penyerang"
      },
      "qc": {
        "label": "Komputer kuantum",
        "sub": "besar, error-corrected",
        "tag": "masa depan"
      },
      "kx": {
        "label": "Pertukaran X25519",
        "sub": "RSA dan ECC sama saja",
        "tag": "public key"
      },
      "aes": {
        "label": "AES-256",
        "sub": "cipher simetris",
        "tag": "simetris"
      },
      "plain": {
        "label": "Plaintext",
        "sub": "email, rekam medis, chat"
      }
    },
    "edges": {
      "c-e": "salin",
      "e-q": "rekaman",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "session key"
    },
    "steps": [
      {
        "title": "Aman hari ini",
        "text": [
          "Sesi TLS portal sebuah rumah sakit memakai X25519 untuk menyepakati key dan AES-256-GCM untuk datanya.",
          "Menjebol salah satunya dengan komputer biasa butuh sekitar 2¹²⁸ langkah atau lebih: jauh di luar jangkauan penyerang <b>klasik</b> mana pun."
        ],
        "metrics": [
          {
            "label": "Serangan klasik",
            "value": "≥ 2¹²⁸ langkah"
          }
        ]
      },
      {
        "title": "Panen sekarang",
        "text": [
          "Penyerang tak bisa membaca traffic-nya, jadi ia sekadar merekamnya. Storage itu murah dan sabar.",
          "Inilah <b>harvest now, decrypt later</b>: rekaman dari 2025 menunggu alat yang lebih baik."
        ],
        "subs": {
          "eve": "direkam pada 2025"
        },
        "flows": [
          "ciphertext"
        ]
      },
      {
        "title": "Shor menjebol key exchange",
        "text": [
          "Komputer kuantum besar yang menjalankan <b>algoritma Shor</b> memecahkan faktorisasi dan logaritma diskret, termasuk di kurva eliptik, secara efisien.",
          "RSA, X25519, ECDSA: setiap skema public key di kursus ini sejauh ini runtuh. Key exchange yang terekam menyerahkan rahasianya."
        ],
        "subs": {
          "kx": "dijebol Shor"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "jebol"
          }
        ],
        "flows": [
          "rekaman",
          "Shor"
        ]
      },
      {
        "title": "Grover hanya memangkas separuh AES",
        "text": [
          "<b>Algoritma Grover</b> mempercepat pencarian brute force, tapi hanya sebesar akar kuadrat. Key 256 bit tetap butuh sekitar 2¹²⁸ langkah kuantum.",
          "AES-256 dan SHA-256 tetap aman. AES-128 turun ke 2⁶⁴ di atas kertas, salah satu alasan memilih key 256 bit."
        ],
        "takeaway": "Kuantum menjebol matematika public key; kripto simetris hanya butuh key lebih besar.",
        "subs": {
          "aes": "masih ~2¹²⁸ langkah"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "jebol"
          },
          {
            "label": "AES-256",
            "value": "sisa ~2¹²⁸"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Dekripsi nanti",
        "text": [
          "AES yang kuat tak menolong: key AES berasal dari pertukaran yang jebol, jadi penyerang cukup menurunkannya dan membaca traffic 2025.",
          "Data yang harus tetap rahasia selama 10+ tahun sudah berisiko <b>hari ini</b>, jadi key exchange harus pindah ke post-quantum lebih dulu."
        ],
        "takeaway": "Traffic yang terekam hanya seaman key exchange-nya. Perbaiki key exchange dulu.",
        "subs": {
          "plain": "traffic 2025, terbaca"
        },
        "flows": [
          "key AES"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mana yang paling terancam oleh komputer kuantum besar?",
        "options": [
          "Enkripsi file AES-256",
          "Hash SHA-256",
          "Key exchange ECDH yang direkam tahun lalu",
          "Password acak 30 karakter"
        ],
        "why": "Algoritma Shor menjebol matematika kurva eliptik dan RSA sepenuhnya. Grover hanya mengakarkuadratkan brute force, jadi key simetris dan hash 256 bit tetap punya margin besar."
      },
      {
        "q": "Komputer kuantum yang cukup besar untuk menjalankan Shor belum ada. Kenapa pindah ke key exchange post-quantum sekarang?",
        "options": [
          "Karena AES akan jebol lebih dulu",
          "Karena traffic yang direkam hari ini bisa didekripsi begitu komputer itu ada",
          "Karena komputer klasik sudah bisa menjalankan Shor"
        ],
        "why": "Harvest now, decrypt later: apa pun yang harus tetap rahasia melewati kedatangan mesin seperti itu sudah terbuka jika pernah direkam."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM dan key exchange hibrida",
    "summary": "Browser kini mengirim share X25519 dan key ML-KEM-768 di ClientHello yang sama, jadi penyerang harus menjebol keduanya.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "ClientHello"
      },
      "server": {
        "label": "Web server",
        "sub": "ServerHello"
      },
      "kem": {
        "label": "ML-KEM-768",
        "sub": "KEM berbasis lattice",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Gabungkan",
        "sub": "dua rahasia → HKDF",
        "tag": "hibrida"
      }
    },
    "edges": {
      "c-s": "encaps. key",
      "s-c": "ciphertext"
    },
    "steps": [
      {
        "title": "Standar baru: ML-KEM",
        "text": [
          "Pada Agustus 2024 NIST menerbitkan FIPS 203: <b>ML-KEM</b>, key exchange yang dibangun di atas masalah lattice yang tak bisa dipecahkan secara efisien oleh algoritma kuantum mana pun yang dikenal.",
          "ML-KEM-768, ukuran menengah, adalah yang dipakai browser."
        ],
        "metrics": [
          {
            "label": "Standar",
            "value": "FIPS 203"
          },
          {
            "label": "Tahun",
            "value": "2024"
          }
        ]
      },
      {
        "title": "Cara kerja KEM",
        "text": [
          "Browser mengirim encapsulation key. Server memilih rahasia acak dan menguncinya ke dalam ciphertext dengan key itu; hanya browser yang bisa membukanya.",
          "Inilah <b>key encapsulation mechanism</b>: keduanya berakhir dengan rahasia 32 byte yang sama."
        ],
        "subs": {
          "browser": "dekapsulasi → 32 B",
          "server": "enkapsulasi → 32 B"
        },
        "flows": [
          "key",
          "ciphertext"
        ]
      },
      {
        "title": "Harganya: ukuran",
        "text": [
          "Encapsulation key ML-KEM-768 berukuran 1.184 byte dan ciphertext-nya 1.088. X25519 mengirim 32 byte ke tiap arah.",
          "Handshake bertambah lebih dari 2 KB, dan ClientHello mungkin tak lagi muat dalam satu paket. Menghitungnya cepat; biayanya adalah <b>bandwidth</b>."
        ],
        "labels": {
          "c-s": "1.184 B",
          "s-c": "1.088 B"
        },
        "metrics": [
          {
            "label": "Key ML-KEM",
            "value": "1.184 B"
          },
          {
            "label": "Ciphertext",
            "value": "1.088 B"
          },
          {
            "label": "X25519",
            "value": "32 B"
          }
        ],
        "flows": [
          "1.184 B",
          "1.088 B"
        ]
      },
      {
        "title": "Hibrida: kirim keduanya",
        "text": [
          "Browser memakai <b>X25519MLKEM768</b>: satu key share berisi key ML-KEM dan titik X25519 sekaligus (1.216 byte), dijawab dengan 1.120.",
          "Tiap sisi mendapat dua rahasia dan memasukkan keduanya ke HKDF."
        ],
        "labels": {
          "c-s": "1.216 B",
          "s-c": "1.120 B"
        },
        "flows": [
          "ML-KEM + X25519",
          "ct + X25519",
          null,
          null
        ]
      },
      {
        "title": "Jebol keduanya, atau tak dapat apa-apa",
        "text": [
          "Komputer kuantum menjebol X25519 tapi tidak ML-KEM. Celah tak terduga di ML-KEM yang masih muda tetap menyisakan X25519.",
          "Session key tetap aman kecuali <b>keduanya</b> runtuh. Browser utama menyalakannya secara default mulai 2024."
        ],
        "takeaway": "Key exchange hibrida: matematika baru untuk masa depan, matematika teruji sebagai jaring pengaman.",
        "subs": {
          "comb": "aman kecuali keduanya jebol"
        },
        "metrics": [
          {
            "label": "Penyerang kuantum",
            "value": "terblokir"
          },
          {
            "label": "Celah ML-KEM",
            "value": "tertutup"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kenapa browser menggabungkan X25519 dengan ML-KEM alih-alih beralih ke ML-KEM saja?",
        "options": [
          "ML-KEM terlalu lambat dihitung",
          "Kalau ML-KEM ternyata punya celah, X25519 tetap melindungi sesinya",
          "X25519 aman terhadap kuantum",
          "TLS mewajibkan dua key exchange"
        ],
        "why": "Hibrida berarti penyerang harus menjebol keduanya. X25519 sudah teruji melawan serangan klasik; ML-KEM menutup serangan kuantum."
      },
      {
        "q": "Kira-kira berapa kali lebih besar key share client hibrida dibanding X25519 biasa?",
        "options": [
          "Sekitar 2×",
          "Sekitar 10×",
          "Sekitar 38×",
          "Ukurannya sama"
        ],
        "why": "Encapsulation key ML-KEM-768 saja 1.184 byte; tambahkan titik X25519 32 byte dan share-nya jadi 1.216 byte: 38 kali dari 32 byte X25519 saja."
      }
    ]
  }
});
