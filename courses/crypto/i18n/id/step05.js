// Bahasa Indonesia: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman dengan cat",
    "summary": "Ana dan Ben menyepakati warna rahasia lewat Wi-Fi kafe sementara Eve melihat setiap kaleng cat yang mereka kirim: mencampur itu mudah, memisahkannya tidak.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "laptop di kafe"
      },
      "wifi": {
        "label": "Wi-Fi kafe",
        "sub": "semua bisa menguping",
        "tag": "jaringan"
      },
      "ben": {
        "label": "Ben",
        "sub": "laptop di kafe"
      },
      "base": {
        "label": "Warna dasar publik",
        "sub": "kuning · semua tahu"
      },
      "eve": {
        "label": "Eve",
        "sub": "menyalin tiap campuran",
        "tag": "penyerang"
      }
    },
    "edges": {
      "w-e": "salin"
    },
    "steps": [
      {
        "title": "Dua orang asing, satu jaringan terbuka",
        "text": [
          "Ana dan Ben ingin mengenkripsi chat mereka, jadi mereka butuh secret key yang sama. Mereka belum pernah bertemu, dan semua yang mereka kirim melintasi Wi-Fi kafe.",
          "Bisakah dua orang menyepakati rahasia sementara semua orang mendengar? Itulah <b>key exchange</b>."
        ],
        "metrics": [
          {
            "label": "Rahasia bersama",
            "value": "belum ada"
          },
          {
            "label": "Saluran privat",
            "value": "tidak ada"
          }
        ]
      },
      {
        "title": "Mulai dari warna publik",
        "text": [
          "Bayangkan rahasia sebagai cat. Keduanya sepakat, secara terbuka, pada <b>warna dasar</b>: kuning.",
          "Belum ada yang disembunyikan. Siapa pun di kafe boleh tahu warna dasarnya."
        ],
        "flows": [
          "kuning",
          "kuning"
        ]
      },
      {
        "title": "Masing-masing mencampur warna privat",
        "text": [
          "Ana menambahkan <b>warna privat</b>, merah, yang tak pernah ia kirim. Ben menambahkan biru. Ana kini memegang oranye, Ben memegang hijau.",
          "Mencampur butuh sedetik. Memisahkan campuran kembali ke warna asalnya praktis mustahil."
        ],
        "takeaway": "Mudah ke satu arah, sulit dibalik: asimetri itulah seluruh triknya.",
        "subs": {
          "ana": "merah rahasia · oranye",
          "ben": "biru rahasia · hijau"
        }
      },
      {
        "title": "Tukar campuran secara terbuka",
        "text": [
          "Mereka mengirim campurannya lewat Wi-Fi. Eve menyalin keduanya: kini ia punya kuning, oranye, dan hijau.",
          "Tidak apa-apa. <b>Nilai publik</b> memang untuk dilihat."
        ],
        "subs": {
          "eve": "punya kuning, oranye, hijau"
        },
        "flows": [
          "oranye",
          "oranye",
          "hijau",
          "hijau",
          "salin"
        ]
      },
      {
        "title": "Tambahkan rahasiamu sekali lagi",
        "text": [
          "Ana menuang merahnya ke hijau milik Ben. Ben menuang birunya ke oranye milik Ana.",
          "Kedua kaleng kini berisi kuning + merah + biru: cokelat yang sama. Cokelat itu adalah <b>rahasia bersama</b> mereka."
        ],
        "takeaway": "Tiga warna yang sama, urutan beda, hasil sama.",
        "subs": {
          "ana": "hijau + merah = cokelat",
          "ben": "oranye + biru = cokelat"
        },
        "metrics": [
          {
            "label": "Rahasia bersama",
            "value": "cokelat"
          }
        ]
      },
      {
        "title": "Eve punya semua kaleng kecuali yang benar",
        "text": [
          "Eve bisa mencampur oranye dan hijau, tapi itu berisi dua kuning: warnanya salah. Untuk mendapat cokelat ia harus mengeluarkan merah atau biru dari campuran, dan itu tak bisa.",
          "Dalam Diffie–Hellman sungguhan, cat adalah angka dan memisahkan campuran adalah <b>masalah matematika yang sulit</b>."
        ],
        "takeaway": "Diffie–Hellman: publikasikan campuran, simpan bahannya, keduanya sampai di satu rahasia.",
        "subs": {
          "eve": "oranye + hijau = warna salah"
        },
        "metrics": [
          {
            "label": "Rahasia bersama",
            "value": "cokelat"
          },
          {
            "label": "Eve",
            "value": "buntu"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dalam versi cat, apa yang tidak boleh pernah dikirim Ana lewat Wi-Fi?",
        "options": [
          "Kuning dasar",
          "Campuran oranyenya",
          "Merah privatnya",
          "Campuran hijau milik Ben"
        ],
        "why": "Warna dasar dan campuran memang publik. Hanya bahan privat yang tinggal di rumah; itulah yang dibutuhkan Eve."
      },
      {
        "q": "Kenapa Eve tak bisa begitu saja mencampur dua campuran publik untuk mendapat rahasianya?",
        "options": [
          "Hasilnya berisi warna dasar dua kali, jadi nilainya salah",
          "Mencampur terlalu lambat baginya",
          "Wi-Fi mengenkripsi campurannya",
          "Ia tak tahu warna dasarnya"
        ],
        "why": "oranye + hijau = kuning + kuning + merah + biru. Rahasianya butuh tepat satu warna dasar, jadi ia harus memisahkan campuran, yang merupakan arah sulit."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman dengan angka",
    "summary": "Cat berubah jadi pangkat modular: dengan angka mainan p = 23 dan g = 5, Ana dan Ben sama-sama sampai di rahasia 2, dan Eve berhadapan dengan logaritma diskret.",
    "nodes": {
      "params": {
        "label": "Setelan publik",
        "sub": "p = 23 (prima) · g = 5"
      },
      "ana": {
        "label": "Ana",
        "sub": "privat a = 6"
      },
      "ben": {
        "label": "Ben",
        "sub": "privat b = 15"
      },
      "eve": {
        "label": "Eve",
        "sub": "tahu p dan g",
        "tag": "penyerang"
      }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "tersadap",
      "b-e": "tersadap"
    },
    "steps": [
      {
        "title": "Angka publik, angka privat",
        "text": [
          "Cat berubah jadi aritmetika. Semua orang tahu bilangan prima <code>p = 23</code> dan basis <code>g = 5</code>. Ini ukuran mainan supaya kamu bisa mengecek hitungannya.",
          "Ana memilih <b>eksponen privat</b> <code>a = 6</code>; Ben memilih <code>b = 15</code>. Keduanya tak pernah dikirim."
        ],
        "metrics": [
          {
            "label": "p (mainan)",
            "value": "23"
          },
          {
            "label": "p nyata",
            "value": "2048+ bit"
          }
        ],
        "flows": [
          "p, g",
          "p, g"
        ]
      },
      {
        "title": "Campur: pangkatkan g dengan rahasiamu",
        "text": [
          "Ana menghitung <code>A = g^a mod p</code>: 5<sup>6</sup> = 15.625, dan 15.625 mod 23 = 8. Ben mendapat <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> hanya menyimpan sisa bagi, jadi angkanya tak pernah melewati p dan eksponennya tersembunyi."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15.625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "Tukar A dan B secara terbuka",
        "text": [
          "Ana mengirim 8, Ben mengirim 19. Eve merekam keduanya. Inilah <b>public key</b> dari pertukaran ini.",
          "Kini Eve tahu p, g, A, dan B: semuanya kecuali a dan b."
        ],
        "subs": {
          "eve": "tahu 23, 5, 8, 19"
        },
        "flows": [
          null,
          null,
          "salin",
          "salin"
        ]
      },
      {
        "title": "Keduanya sampai di angka yang sama",
        "text": [
          "Ana menghitung <code>B^a = 19^6 mod 23 = 2</code>. Ben menghitung <code>A^b = 8^15 mod 23 = 2</code>.",
          "Keduanya sama dengan <code>g^(a·b) mod p</code>, hanya urutannya berbeda. 2 adalah <b>rahasia bersama</b>; hash-nya menjadi key AES."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: rahasia sama, dihitung di tiap sisi.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          {
            "label": "Rahasia bersama",
            "value": "2"
          },
          {
            "label": "Dikirim lewat jaringan",
            "value": "tidak pernah"
          }
        ]
      },
      {
        "title": "Eve harus membalik pangkat",
        "text": [
          "Untuk mendapat rahasianya, Eve butuh a: angka yang membuat <code>5^a mod 23 = 8</code>. Mencarinya adalah masalah <b>logaritma diskret</b>.",
          "Dengan p = 23 ia cukup mencoba ke-22 eksponen. Angka mainan langsung jebol."
        ],
        "subs": {
          "eve": "cari a: 5^a mod 23 = 8"
        },
        "metrics": [
          {
            "label": "Coba di p = 23",
            "value": "≤ 22"
          }
        ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Ukuran nyata membuatnya mustahil",
        "text": [
          "Diffie–Hellman sungguhan memakai bilangan prima <b>2048 bit</b> atau lebih: angka 617 digit. Bahkan algoritma terbaik yang dikenal tak bisa menghitung logaritma itu dalam waktu yang berguna.",
          "Diffie–Hellman kurva eliptik (X25519) mendapat keamanan yang sama dari key yang jauh lebih kecil."
        ],
        "takeaway": "Diffie–Hellman aman karena pemangkatan mod p itu mudah dan kebalikannya, logaritma diskret, tidak.",
        "subs": {
          "eve": "p punya 617 digit: buntu"
        },
        "metrics": [
          {
            "label": "p (nyata)",
            "value": "2048 bit"
          },
          {
            "label": "Keamanan",
            "value": "≈ 112 bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Run mainan: p = 23, g = 5, a milik Ana = 2, b milik Ben = 3. Berapa A, nilai yang dikirim Ana?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. Sisa pembagian dengan p itulah yang dikirim."
      },
      {
        "q": "Eve punya p, g, A, dan B. Masalah mana yang harus ia pecahkan untuk mendapat rahasia bersama?",
        "options": [
          "Memfaktorkan p jadi bilangan prima",
          "Mencari a dari g^a mod p = A (logaritma diskret)",
          "Membalik fungsi hash",
          "Menebak key AES secara langsung"
        ],
        "why": "Tahu a (atau b) membuatnya bisa menghitung rahasia. Memulihkan eksponen dari g^a mod p adalah masalah logaritma diskret, mustahil pada 2048 bit."
      }
    ]
  },
  "mitm": {
    "title": "Man in the middle",
    "summary": "Di hotspot hotel palsu, Mallory menjalankan satu pertukaran Diffie–Hellman dengan Ana dan satu lagi dengan Ben, lalu membaca semua di antaranya, sampai Ben menandatangani bagiannya.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "mengirim A"
      },
      "mal": {
        "label": "Mallory",
        "sub": "menjalankan hotspot",
        "tag": "penyerang"
      },
      "ben": {
        "label": "Ben",
        "sub": "mengirim B"
      },
      "cert": {
        "label": "Sertifikat Ben",
        "sub": "menjamin signing key-nya"
      }
    },
    "edges": {
      "c-a": "verifikasi"
    },
    "steps": [
      {
        "title": "Bagian Ana sampai di tempat yang salah",
        "text": [
          "Ana tersambung ke Wi-Fi \"Hotel_Guest\". Itu laptop Mallory. Ana memulai Diffie–Hellman dengan Ben dan mengirim nilainya, A.",
          "Diffie–Hellman polos itu <b>tanpa autentikasi</b>: tak ada apa pun di A atau B yang menyebut siapa pengirimnya."
        ],
        "metrics": [
          {
            "label": "Bukti pengirim A",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "A"
        ]
      },
      {
        "title": "Mallory menyamar jadi Ana",
        "text": [
          "Mallory menyimpan A dan mengirim nilainya sendiri, M, ke Ben seolah dari Ana.",
          "Ben tak bisa membedakan M dari A asli: keduanya cuma angka. <b>Penggantian</b> inilah inti serangannya."
        ],
        "subs": {
          "ben": "mengira M milik Ana"
        },
        "flows": [
          "M (sbg Ana)"
        ]
      },
      {
        "title": "Mallory menyamar jadi Ben",
        "text": [
          "Ben membalas dengan B. Mallory menyimpannya dan mengirim M ke Ana seolah milik Ben.",
          "Tiap sisi menyelesaikan <b>pertukaran yang tampak normal</b>. Tak ada error di mana pun."
        ],
        "subs": {
          "ana": "mengira M milik Ben"
        },
        "flows": [
          "B",
          "M (sbg Ben)"
        ]
      },
      {
        "title": "Dua key, satu di tengah",
        "text": [
          "Ana berbagi key K1 dengan Mallory; Ben berbagi K2 dengan Mallory. Ana dan Ben tidak berbagi apa pun.",
          "Mallory memegang kedua key: dialah <b>man in the middle</b>."
        ],
        "takeaway": "Matematikanya bekerja sempurna. Hanya saja dengan orang yang salah.",
        "subs": {
          "ana": "key K1 (dgn Mallory)",
          "ben": "key K2 (dgn Mallory)",
          "mal": "memegang K1 dan K2"
        },
        "metrics": [
          {
            "label": "Key dibuat",
            "value": "2"
          },
          {
            "label": "Dibagi Ana dan Ben",
            "value": "0"
          }
        ]
      },
      {
        "title": "Dekripsi, baca, enkripsi ulang, teruskan",
        "text": [
          "Ana mengirim pesan dengan K1. Mallory mendekripsinya, membaca atau mengubahnya, mengenkripsinya lagi dengan K2, lalu meneruskannya.",
          "Kedua sisi melihat chat terenkripsi yang berjalan normal. <b>Relay</b> diam-diam ini bisa berlangsung berjam-jam."
        ],
        "flows": [
          "pesan K1",
          "pesan K2"
        ],
        "callout": "\"Kode pintu 4417\": dibaca, lalu diteruskan"
      },
      {
        "title": "Solusinya: Ben menandatangani bagiannya",
        "text": [
          "Ben menandatangani B dengan private key jangka panjang, dan <b>sertifikat</b>-nya memberi tahu Ana key mana yang benar-benar miliknya. Mallory tak bisa menandatangani M sebagai Ben, jadi Ana menolaknya.",
          "Signature dan sertifikat dibahas di step 10 dan 11."
        ],
        "takeaway": "Key exchange memberi kerahasiaan; hanya autentikasi yang memberi tahu dengan siapa kamu berbagi.",
        "subs": {
          "ana": "tolak M: bukan tanda Ben",
          "ben": "menandatangani B"
        },
        "metrics": [
          {
            "label": "Bukti pengirim B",
            "value": "signature"
          }
        ],
        "flows": [
          "key Ben",
          "M, signature buruk"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pertukaran Diffie–Hellman selesai tanpa error di kedua sisi. Apa yang dibuktikannya?",
        "options": [
          "Tak ada yang menguping",
          "Tiap sisi berbagi key dengan seseorang, belum tentu satu sama lain",
          "Key bersamanya sepanjang 2048 bit",
          "Koneksinya terautentikasi"
        ],
        "why": "Man in the middle menghasilkan dua pertukaran yang benar-benar valid. Tanpa signature, keberhasilan tidak mengatakan apa pun tentang siapa di ujung sana."
      },
      {
        "q": "Perubahan mana yang menghentikan man in the middle?",
        "options": [
          "Pakai bilangan prima p yang lebih besar",
          "Jalankan pertukaran dua kali",
          "Hash rahasia bersama sebelum dipakai",
          "Tandatangani nilai DH dengan key yang bisa diverifikasi pihak lain"
        ],
        "why": "Serangan ini menukar nilai publik. Signature yang terikat ke identitas yang dikenal membuat nilai yang ditukar bisa terdeteksi; angka lebih besar atau hashing tambahan tidak."
      }
    ]
  }
});
