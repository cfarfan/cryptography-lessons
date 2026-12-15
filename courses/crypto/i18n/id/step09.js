// Bahasa Indonesia: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Titik-titik di kurva",
    "summary": "Private key adalah angka k dan public key adalah titik k·G: mudah dihitung, praktis mustahil dibalik, dan sekitar 12 kali lebih kecil dari key RSA dengan kekuatan yang sama.",
    "nodes": {
      "k": {
        "label": "Private key k",
        "sub": "mainan: k = 7",
        "tag": "rahasia"
      },
      "g": {
        "label": "Titik dasar G",
        "sub": "mainan: (15, 13)",
        "tag": "publik"
      },
      "mul": {
        "label": "Kalikan k·G",
        "sub": "tambah G ke dirinya k kali",
        "tag": "matematika"
      },
      "pub": {
        "label": "Public key P",
        "sub": "mainan: 7·G = (10, 15)",
        "tag": "publik"
      },
      "eve": {
        "label": "Penyerang",
        "sub": "tahu G dan P",
        "tag": "penyerang"
      },
      "curve": {
        "label": "Kurva mainan",
        "sub": "y² = x³ + 7, mod 17 · 18 titik"
      },
      "rsa": {
        "label": "Key RSA-3072",
        "sub": "modulus: 384 byte",
        "tag": "kekuatan sama"
      }
    },
    "edges": {
      "k-m": "k",
      "g-m": "G",
      "m-p": "k·G",
      "p-e": "P",
      "e-k": "k = ?"
    },
    "steps": [
      {
        "title": "Kurva adalah himpunan titik",
        "text": [
          "<b>Kurva eliptik</b> adalah semua titik (x, y) yang memenuhi persamaan seperti y² = x³ + 7, dengan semua hitungan dilakukan modulo bilangan prima.",
          "Kurva mainan kita memakai prima 17 dan hanya punya 18 titik. Semua orang menyepakati satu titik awal publik, G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Prima mainan",
            "value": "17"
          },
          {
            "label": "Titik",
            "value": "18"
          }
        ]
      },
      {
        "title": "Public key = k kali G",
        "text": [
          "Dua titik bisa dijumlahkan untuk mendapat titik ketiga di kurva. Menambahkan G ke dirinya sendiri k kali ditulis k·G.",
          "<b>Private key</b>-mu hanyalah angka k. Public key-mu adalah titik P = k·G. Dengan k mainan = 7, P = (10, 15)."
        ],
        "takeaway": "Private key: sebuah angka. Public key: sebuah titik.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Cepat: double-and-add",
        "text": [
          "Key sungguhan adalah angka 256 bit, sekitar 10⁷⁷. Menambahkan G sebanyak itu tak akan pernah selesai.",
          "<b>Double-and-add</b> menggandakan G berulang-ulang (2G, 4G, 8G…) dan menjumlahkan yang cocok dengan bit k. Itu sekitar 256 penggandaan plus sekitar 128 penjumlahan (≈ 384 langkah titik): jauh di bawah satu milidetik."
        ],
        "subs": {
          "k": "angka 256 bit",
          "g": "ditetapkan kurva",
          "mul": "~256 penggandaan + tambah",
          "pub": "titik (x, y)"
        },
        "metrics": [
          {
            "label": "Langkah titik",
            "value": "~384"
          },
          {
            "label": "Waktu",
            "value": "< 1 ms"
          }
        ],
        "flows": [
          "k 256 bit",
          "P"
        ],
        "callout": "mainan: 7 = 4 + 2 + 1, jadi 7·G = 4G + 2G + G"
      },
      {
        "title": "Sulit: kembali dari P ke k",
        "text": [
          "Penyerang melihat G dan P dan ingin k. Itulah masalah <b>logaritma diskret kurva eliptik</b>.",
          "Titik-titik melompat di sepanjang kurva tanpa pola, jadi tak ada jalan pintas. Serangan terbaik yang dikenal butuh sekitar 2¹²⁸ langkah pada kurva 256 bit."
        ],
        "takeaway": "k → P itu cepat; P → k tak terjangkau. Celah itulah seluruh triknya.",
        "metrics": [
          {
            "label": "Maju",
            "value": "< 1 ms"
          },
          {
            "label": "Mundur",
            "value": "~2¹²⁸ langkah"
          }
        ],
        "flows": [
          "P",
          "k?"
        ]
      },
      {
        "title": "Kekuatan sama, key jauh lebih kecil",
        "text": [
          "Kurva 256 bit memberi sekitar <b>keamanan 128 bit</b>, kira-kira sama dengan RSA dengan modulus 3072 bit.",
          "Public key kurva muat di sekitar 32 byte; modulus RSA butuh 384. Key lebih kecil berarti handshake dan sertifikat lebih kecil."
        ],
        "takeaway": "ECC: keamanan setara RSA dengan key sekitar sepersepuluh ukurannya.",
        "subs": {
          "pub": "sekitar 32 byte"
        },
        "metrics": [
          {
            "label": "Key kurva",
            "value": "32 B"
          },
          {
            "label": "RSA-3072",
            "value": "384 B"
          },
          {
            "label": "Keamanan",
            "value": "~128 bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kamu tahu G dan public key seseorang P = k·G. Kenapa kamu tak bisa menemukan k dengan menambahkan G ke dirinya sampai mencapai P?",
        "options": [
          "Penjumlahan titik adalah operasi rahasia",
          "k sekitar 2²⁵⁶, jadi kamu butuh penjumlahan yang terlalu banyak",
          "P dienkripsi dengan AES",
          "Kurvanya berubah setiap hari"
        ],
        "why": "Kurva dan G itu publik. Satu-satunya perlindungan adalah ukuran: berjalan dari G ke P selangkah demi selangkah butuh langkah sebanyak k, dan serangan yang lebih cerdas tetap butuh sekitar 2¹²⁸."
      },
      {
        "q": "Sebuah sensor kecil butuh keamanan sekitar 128 bit dan hanya punya sedikit ruang untuk key. Public key mana yang paling kecil?",
        "options": [
          "RSA-3072, 384 byte",
          "RSA-2048, 256 byte",
          "Key kurva 256 bit, sekitar 32 byte"
        ],
        "why": "Kurva 256 bit memberi keamanan ~128 bit dalam sekitar 32 byte. RSA-2048 bukan hanya lebih besar tapi juga lebih lemah (~112 bit)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH dan X25519",
    "summary": "Dua HP bertukar titik publik 32 byte secara terbuka dan masing-masing mengalikannya dengan rahasianya sendiri: keduanya sampai di titik yang sama, sedangkan Eve, yang menguping, tidak.",
    "nodes": {
      "alice": {
        "label": "HP Ana",
        "sub": "rahasia a"
      },
      "bob": {
        "label": "HP Ben",
        "sub": "rahasia b"
      },
      "eve": {
        "label": "Eve",
        "sub": "melihat G, A, dan B",
        "tag": "penyerang"
      },
      "sa": {
        "label": "a·B",
        "sub": "mainan: 3·(5G) = 15G",
        "tag": "milik Ana"
      },
      "sb": {
        "label": "b·A",
        "sub": "mainan: 5·(3G) = 15G",
        "tag": "milik Ben"
      },
      "keys": {
        "label": "Session key",
        "sub": "HKDF(rahasia) → key AES",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "salin",
      "b-e": "salin"
    },
    "steps": [
      {
        "title": "Tiap pihak memilih angka rahasia",
        "text": [
          "Ana dan Ben ingin key bersama, tapi setiap pesan di antara mereka melintasi internet terbuka.",
          "Masing-masing memilih rahasia acak (a, b) dan menghitung titik publik: A = a·G, B = b·G. Dengan <b>X25519</b>, tiap public key berukuran 32 byte. Mainan: a = 3, b = 5."
        ],
        "subs": {
          "alice": "rahasia a · mainan a = 3",
          "bob": "rahasia b · mainan b = 5"
        },
        "metrics": [
          {
            "label": "Public key",
            "value": "32 B"
          },
          {
            "label": "Rahasia",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Tukar titik publik secara terbuka",
        "text": [
          "Mereka saling mengirim A dan B. Tak ada rahasia yang berpindah.",
          "TLS 1.3 membawa A di ClientHello dan B di ServerHello sebagai <b>key share</b>; Signal melakukan hal yang sama dengan prekey."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Keduanya sampai di titik yang sama",
        "text": [
          "Ana mengalikan titik Ben dengan rahasianya: a·B. Ben menghitung b·A. Keduanya sama dengan a·b·G, <b>rahasia bersama</b>.",
          "Mainan: 3·(5G) = 5·(3G) = 15G. Urutan tidak penting."
        ],
        "takeaway": "a·(b·G) = b·(a·G): rahasia sama, tak pernah dikirim.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve buntu",
        "text": [
          "Eve menyalin G, A, dan B. Untuk mendapat a·b·G ia butuh a atau b, yang berarti memecahkan logaritma diskret kurva.",
          "Menjumlahkan A dan B memberi (a + b)·G, yang tak berguna. Celah itu adalah <b>Diffie–Hellman problem</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, bukan 15G. Tanpa a, tanpa b."
      },
      {
        "title": "Masukkan rahasia ke KDF",
        "text": [
          "Koordinat kurva bukan byte acak yang seragam, jadi ia tak pernah langsung dijadikan key.",
          "Tiap pihak menjalankannya lewat <b>KDF</b> seperti HKDF, dicampur dengan transkrip handshake, untuk mendapat key AES. Keduanya mendapat key yang identik."
        ],
        "metrics": [
          {
            "label": "Rahasia bersama",
            "value": "32 B"
          },
          {
            "label": "Key",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32 B",
          "32 B"
        ]
      },
      {
        "title": "Buang a dan b",
        "text": [
          "Setelah handshake kedua HP menghapus a dan b. Sesi berikutnya, yang baru.",
          "Bahkan kalau key jangka panjang bocor nanti, traffic yang terekam tetap terkunci: <b>forward secrecy</b>."
        ],
        "takeaway": "Rahasia kurva baru per sesi, satu titik bersama, KDF di atasnya.",
        "subs": {
          "alice": "a dihapus",
          "bob": "b dihapus"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "ya"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Penyerang merekam handshake X25519 hari ini dan mencuri key sertifikat server tahun depan. Bisakah ia mendekripsi rekaman itu?",
        "options": [
          "Bisa, key sertifikat mendekripsi sesinya",
          "Tidak, rahasia sesi berasal dari a dan b sekali pakai yang sudah dihapus",
          "Bisa, tapi hanya kalau sesinya memakai AES-128"
        ],
        "why": "Dengan ECDH ephemeral, key sertifikat hanya menandatangani; session key berasal dari a dan b, yang sudah tak ada. Itulah forward secrecy."
      },
      {
        "q": "Kenapa Ana dan Ben memasukkan titik bersama ke HKDF alih-alih langsung memakainya sebagai key AES?",
        "options": [
          "Supaya lebih pendek untuk jaringan",
          "Karena koordinat kurva bukan byte acak seragam, dan satu rahasia sebaiknya menghasilkan beberapa key terpisah",
          "Supaya Eve tak bisa melihat titiknya"
        ],
        "why": "KDF mengubah rahasia yang terstruktur menjadi key yang seragam dan independen (client→server, server→client, dan seterusnya)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: enkripsi ke public key",
    "summary": "Kamu mengenkripsi file 2 MB untuk rekan yang sedang offline: sepasang key sekali pakai, ECDH dengan public key-nya, KDF, dan AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Key rekan",
        "sub": "publik B · 32 B",
        "tag": "publik"
      },
      "eph": {
        "label": "Pasangan sekali pakai",
        "sub": "rahasia e · E = e·G",
        "tag": "ephemeral"
      },
      "file": {
        "label": "File-mu",
        "sub": "report.pdf · 2 MB"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "enkripsi + tag",
        "tag": "cipher"
      },
      "pkg": {
        "label": "Yang kamu kirim",
        "sub": "E + ciphertext + tag"
      },
      "bob": {
        "label": "Rekan",
        "sub": "rahasia b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "key AES",
      "f-a": "plaintext",
      "e-p": "E",
      "a-p": "tersegel",
      "p-b": "kirim"
    },
    "steps": [
      {
        "title": "Enkripsi untuk orang yang sedang offline",
        "text": [
          "Kamu harus mengirim laporan 2 MB ke rekan yang sedang tidur. Kamu hanya punya public key B miliknya.",
          "Tidak ada operasi \"enkripsi dengan key kurva\", jadi kamu memakai <b>enkripsi hibrida</b>: kurva menyepakati key, AES mengenkripsi datanya."
        ],
        "metrics": [
          {
            "label": "File",
            "value": "2 MB"
          },
          {
            "label": "Key-nya",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Buat sepasang key sekali pakai",
        "text": [
          "Kamu membuat rahasia acak baru e dan titiknya E = e·G.",
          "Pasangan <b>ephemeral key</b> ini hanya ada untuk satu file ini; rekanmu tak perlu membalas atau online."
        ]
      },
      {
        "title": "ECDH dengan public key-nya",
        "text": [
          "Kalikan titik publiknya dengan rahasia sekali pakaimu: e·B. Itu ECDH biasa, hanya saja satu pihak offline.",
          "HKDF mengubah titik bersama menjadi <b>key AES</b> 256 bit."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "AES-GCM mengenkripsi file",
        "text": [
          "AES-256-GCM mengenkripsi file 2 MB dengan key itu dan menambahkan <b>authentication tag</b> 16 byte yang rusak jika satu byte saja diubah.",
          "Ukuran ciphertext sama dengan file-nya."
        ],
        "metrics": [
          {
            "label": "Ciphertext",
            "value": "2 MB"
          },
          {
            "label": "Tag",
            "value": "16 B"
          }
        ],
        "flows": [
          "key",
          "2 MB"
        ]
      },
      {
        "title": "Kirim E bersama ciphertext, hapus e",
        "text": [
          "Kamu mengirim titik publik sekali pakai E, ciphertext, dan tag, lalu menghapus e.",
          "Biaya tambahannya kecil: 32 + 16 = 48 byte. E itu publik, jadi ia boleh dikirim terbuka sebagai <b>header</b>."
        ],
        "subs": {
          "eph": "e dihapus · E dikirim"
        },
        "metrics": [
          {
            "label": "Overhead",
            "value": "48 B"
          }
        ],
        "flows": [
          "E",
          "ct + tag"
        ]
      },
      {
        "title": "Rekan membangun ulang key yang sama",
        "text": [
          "Rekanmu menghitung b·E. Karena b·(e·G) = e·(b·G), titiknya sama, jadi HKDF memberi key AES yang sama.",
          "GCM mengecek tag dulu; satu byte yang terbalik membuat <b>dekripsi</b> menolak."
        ],
        "takeaway": "ECIES = ECDH sekali pakai + KDF + AES-GCM. Hanya pemegang b yang bisa membukanya.",
        "subs": {
          "bob": "b·E → key sama"
        },
        "flows": [
          "paket"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dalam ECIES, mana yang harus sudah dimiliki pengirim sebelumnya?",
        "options": [
          "Private key penerima",
          "Hanya public key penerima",
          "Password yang dibagi dengan penerima",
          "Koneksi langsung ke penerima"
        ],
        "why": "Pengirim membuat pasangan key sekali pakai sendiri dan menjalankan ECDH terhadap public key penerima. Tak ada rahasia yang dibagi sebelumnya."
      },
      {
        "q": "Sebuah tool mengenkripsi 1.000 file untuk rekan yang sama tapi memakai ulang satu rahasia ephemeral e untuk semuanya. Apa yang salah?",
        "options": [
          "Tidak ada, e tak pernah dikirim",
          "Setiap file mendapat key AES yang sama, jadi satu key yang bocor membuka semuanya",
          "File-nya jadi lebih besar"
        ],
        "why": "e sama dan B sama memberi titik bersama yang sama dan key AES yang sama (dan berisiko nonce reuse GCM). Pasangannya harus baru per pesan."
      }
    ]
  }
});
