// Bahasa Indonesia: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Sertifikat dan rantai kepercayaan",
    "summary": "Browser yang membuka bank.example mengecek rantai sertifikat bertanda tangan sampai ke root yang sudah ia percayai, dan sertifikat palsu memutus rantainya.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "membuka bank.example"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "nama + public key",
        "tag": "leaf cert"
      },
      "forged": {
        "label": "bank.example",
        "sub": "key penyerang",
        "tag": "cert palsu"
      },
      "inter": {
        "label": "CA penerbit",
        "sub": "teken cert situs",
        "tag": "intermediate"
      },
      "root": {
        "label": "Root CA",
        "sub": "teken intermediate",
        "tag": "root cert"
      },
      "store": {
        "label": "Trust store OS",
        "sub": "~150 root bawaan"
      }
    },
    "edges": {
      "l-b": "dari server",
      "l-i": "diteken oleh",
      "i-r": "diteken oleh",
      "r-s": "terdaftar?",
      "f-s": "penerbit?"
    },
    "steps": [
      {
        "title": "Public key siapa ini?",
        "text": [
          "Kamu membuka bank.example dan server mengirim public key. Di Wi-Fi kafe, penyerang bisa mengirim key miliknya sendiri.",
          "Karena itu key datang di dalam <b>sertifikat</b>: nama, public key, dan tanggal, ditandatangani oleh certificate authority (CA)."
        ],
        "flows": [
          "cert"
        ]
      },
      {
        "title": "Cek signature di atasnya",
        "text": [
          "Sertifikat menyebut siapa yang menandatanganinya: sebuah <b>intermediate CA</b>. Server juga mengirim sertifikat CA itu.",
          "Browser memverifikasi signature leaf dengan public key milik intermediate. Cocok."
        ],
        "flows": [
          "verifikasi"
        ]
      },
      {
        "title": "Naik ke root yang sudah kamu percayai",
        "text": [
          "Intermediate itu sendiri ditandatangani oleh root CA. Browser juga memverifikasi signature itu.",
          "Sertifikat root sudah ada di trust store OS, terpasang bersama sistem, bukan diambil dari jaringan. Root itulah <b>trust anchor</b>."
        ],
        "metrics": [
          {
            "label": "Rantai",
            "value": "3 cert"
          },
          {
            "label": "Root tepercaya",
            "value": "~150"
          }
        ],
        "flows": [
          "verifikasi",
          "ketemu"
        ]
      },
      {
        "title": "Lalu detailnya",
        "text": [
          "<b>Rantai kepercayaan</b> yang valid belum cukup. Namanya harus cocok dengan bank.example, hari ini harus berada dalam masa berlaku, dan sertifikatnya tak boleh dicabut.",
          "Semua lolos: browser memakai public key ini untuk handshake."
        ],
        "takeaway": "Tiap sertifikat dijamin oleh sertifikat di atasnya, sampai ke root yang sudah kamu pegang.",
        "callout": "nama OK · berlaku 90 hari · tak dicabut"
      },
      {
        "title": "Sertifikat palsu gagal",
        "text": [
          "Penyerang membuat sertifikat untuk bank.example dengan key-nya sendiri dan menandatanganinya dengan CA-nya sendiri.",
          "Penerbit itu tak ada di trust store mana pun, jadi rantainya tak pernah sampai ke <b>root tepercaya</b>. Browser berhenti dengan peringatan satu halaman penuh."
        ],
        "subs": {
          "browser": "koneksi diblokir"
        },
        "metrics": [
          {
            "label": "Rantai ke root",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "cert palsu",
          "tak ketemu"
        ],
        "callout": "Koneksimu tidak privat"
      }
    ],
    "quiz": [
      {
        "q": "Kenapa sertifikat root CA tak bisa begitu saja dikirim server, seperti intermediate?",
        "options": [
          "Terlalu besar untuk dikirim",
          "Apa pun yang dikirim server bisa berasal dari penyerang; anchor-nya harus sudah ada di perangkatmu",
          "Root itu rahasia",
          "Browser tak mendukung tiga sertifikat"
        ],
        "why": "Kepercayaan harus dimulai dari tempat yang tak bisa disentuh penyerang. Trust store ikut terpasang bersama OS atau browser, jadi rantainya berakhir di key yang sudah kamu miliki."
      },
      {
        "q": "Kamu membuka bank.example dan mendapat sertifikat valid yang belum kedaluwarsa untuk shop.example yang terhubung ke root tepercaya. Apa yang dilakukan browser?",
        "options": [
          "Menerimanya: rantai dan signature-nya valid",
          "Menolaknya: nama di sertifikat harus cocok dengan situsnya",
          "Menerimanya jika kedua situs memakai CA yang sama",
          "Meminta root CA secara online untuk menjaminnya"
        ],
        "why": "Sertifikat asli untuk situs lain tak membuktikan apa pun tentang situs ini. Browser mengecek nama selain signature, tanggal, dan pencabutan; satu saja gagal, koneksinya putus."
      }
    ]
  },
  "tls13-handshake": {
    "title": "Handshake TLS 1.3",
    "summary": "Browser membuka shop.example: key share di dua pesan pertama, sertifikat dan signature, lalu request pertama keluar setelah satu round trip.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "membuka shop.example"
      },
      "server": {
        "label": "Web server",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Rahasia sama",
        "sub": "X25519 → HKDF → key",
        "tag": "kedua sisi"
      },
      "cert": {
        "label": "Sertifikat",
        "sub": "shop.example, diteken CA"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "ClientHello membawa key share",
        "text": [
          "Browser membuka shop.example, berjarak 50 ms. Pesan pertamanya mendaftar cipher yang didukung dan sudah menyertakan <b>key share</b> X25519: titik publik 32 byte.",
          "Ia menebak server akan memilih X25519, jadi tak perlu round trip tambahan."
        ],
        "metrics": [
          {
            "label": "Round trip",
            "value": "50 ms"
          }
        ],
        "flows": [
          "hello + share"
        ]
      },
      {
        "title": "ServerHello: keduanya kini berbagi rahasia",
        "text": [
          "Server memilih AES-128-GCM, membalas dengan key share miliknya, dan kedua sisi menghitung rahasia ECDHE yang sama.",
          "HKDF mengubahnya jadi <b>handshake key</b>. Semua setelah ServerHello terenkripsi."
        ],
        "flows": [
          "share",
          null,
          null
        ]
      },
      {
        "title": "Server membuktikan siapa dirinya",
        "text": [
          "Dalam kiriman yang sama server mengirim sertifikatnya dan <b>CertificateVerify</b>: signature atas seluruh handshake sejauh ini, dibuat dengan private key sertifikat itu.",
          "MAC Finished menyegel transkripnya."
        ],
        "labels": {
          "s-c": "terenkripsi"
        },
        "flows": [
          "cert",
          "cert + sig + Finished"
        ]
      },
      {
        "title": "Satu round trip, lalu request",
        "text": [
          "Browser mengecek rantai sertifikat dan signature, lalu mengirim Finished miliknya bersama request HTTP pertama.",
          "Data mengalir setelah hanya <b>satu round trip</b> (TLS 1.2 butuh dua)."
        ],
        "takeaway": "Key share ikut di dua pesan pertama, jadi handshake hanya makan satu round trip.",
        "labels": {
          "c-s": "terenkripsi"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50 ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100 ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "Traffic AEAD, key dibuang",
        "text": [
          "Halaman kini mengalir di bawah <b>AEAD</b> (AES-GCM atau ChaCha20-Poly1305) dengan traffic key dari rahasia yang sama.",
          "Rahasia ECDHE dihapus setelah handshake, jadi rekaman tetap aman meski key server bocor nanti."
        ],
        "subs": {
          "keys": "rahasia ECDHE dihapus"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "selalu"
          }
        ],
        "flows": [
          "halaman",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kenapa client TLS 1.3 bisa mengirim request HTTP pertamanya setelah hanya satu round trip?",
        "options": [
          "Ia melewati cek sertifikat",
          "Ia mengirim key share di ClientHello, jadi key sudah ada begitu ServerHello tiba",
          "Ia memakai ulang private key server",
          "Ia mengirim request tanpa enkripsi"
        ],
        "why": "Key exchange menumpang di pesan hello. Setelah satu round trip kedua sisi punya key dan server sudah membuktikan identitasnya."
      },
      {
        "q": "Apa yang dibuktikan CertificateVerify yang tidak dibuktikan sertifikat saja?",
        "options": [
          "Bahwa CA-nya tepercaya",
          "Bahwa server memegang private key sertifikat itu, saat ini, untuk handshake ini",
          "Bahwa situsnya tidak berbahaya"
        ],
        "why": "Siapa pun bisa menyalin sertifikat publik. Hanya server asli yang bisa menandatangani transkrip handshake ini dengan private key yang cocok."
      }
    ]
  },
  "totp": {
    "title": "Password sekali pakai (TOTP)",
    "summary": "App authenticator dan server login menghitung kode 6 digit yang sama dari secret bersama dan jam, tanpa saling berkomunikasi.",
    "nodes": {
      "phone": {
        "label": "Authenticator",
        "sub": "app di HP-mu"
      },
      "server": {
        "label": "Server login",
        "sub": "punya secret yang sama"
      },
      "secret": {
        "label": "Secret bersama",
        "sub": "20 byte acak"
      },
      "clock": {
        "label": "Jam",
        "sub": "T = ⌊unix time / 30⌋"
      }
    },
    "edges": {
      "qr": "kode QR, sekali",
      "p-s": "kode diketik",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Setup sekali: berbagi secret",
        "text": [
          "Saat kamu menyalakan 2FA, server membuat secret acak 20 byte dan menampilkannya sebagai kode QR. App-mu memindai dan menyimpannya.",
          "Kini kedua sisi memegang <b>secret bersama</b> yang sama. Hanya kali ini ia berpindah."
        ],
        "metrics": [
          {
            "label": "Secret",
            "value": "20 B"
          }
        ],
        "flows": [
          "secret"
        ]
      },
      {
        "title": "Keduanya membaca jam",
        "text": [
          "Tiap sisi membagi Unix time saat ini dengan 30 dan membuang sisanya. Angka itu adalah <b>time step</b> T.",
          "Pada 1.765.000.000 dtk, T = 58.833.333 di HP maupun di server."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58.833.333 (berlaku 30 dtk)"
      },
      {
        "title": "HMAC, lalu potong jadi 6 digit",
        "text": [
          "App menghitung HMAC-SHA1(secret, T): 20 byte. <b>Dynamic truncation</b> memilih 4 dari byte itu dengan byte terakhir sebagai offset, mengubahnya jadi angka, dan menyimpan 6 digit terakhir.",
          "Contoh hasil: 492 039."
        ],
        "subs": {
          "phone": "menampilkan 492 039"
        },
        "metrics": [
          {
            "label": "Kode",
            "value": "492 039"
          },
          {
            "label": "Digit",
            "value": "6"
          }
        ]
      },
      {
        "title": "Server mengecek sendiri",
        "text": [
          "Kamu mengetik 492 039. Server menjalankan HMAC yang sama dengan salinan secret-nya dan jamnya sendiri, dan mendapat kode yang sama: login OK.",
          "HP dan server tak pernah berkomunikasi. Server biasanya menerima satu step ke kiri atau kanan untuk <b>clock drift</b>."
        ],
        "takeaway": "Secret sama + jam sama = kode sama, tanpa pesan di antara keduanya.",
        "subs": {
          "server": "hitung 492 039 · cocok"
        },
        "flows": [
          "492 039"
        ]
      },
      {
        "title": "30 detik kemudian kodenya mati",
        "text": [
          "T berganti ke 58.833.334 dan app menampilkan kode baru. Kode lama tak lagi cocok, dan server yang baik menolak menerima kode yang sama dua kali.",
          "Kode yang dicuri bernilai detik, bukan hari. Tapi halaman login palsu masih bisa meneruskannya secara langsung: TOTP tidak <b>kebal phishing</b>."
        ],
        "takeaway": "TOTP = HMAC(secret, jendela waktu), dipotong jadi 6 digit.",
        "subs": {
          "phone": "menampilkan 817 254",
          "server": "kode lama ditolak"
        },
        "metrics": [
          {
            "label": "Umur kode",
            "value": "30 dtk"
          }
        ],
        "flows": [
          "T + 1",
          "kode lama"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Jam HP-mu 4 menit terlalu cepat. Apa yang terjadi pada kode TOTP-mu?",
        "options": [
          "Tidak ada, kodenya hanya bergantung pada secret",
          "Gagal: HP 8 time step di depan server",
          "Berhasil, tapi dengan 5 digit"
        ],
        "why": "Time step adalah bagian dari input HMAC. Server menoleransi drift sekitar satu step (30 dtk), bukan delapan."
      },
      {
        "q": "Penyerang menyalin database server, termasuk secret TOTP setiap user. Apa yang bisa ia lakukan?",
        "options": [
          "Tidak ada: kode berubah setiap 30 dtk",
          "Membuat kode valid untuk user mana pun kapan pun",
          "Hanya membaca kode lama"
        ],
        "why": "Secret ditambah jam sudah cukup. Tidak seperti hash password, secret TOTP harus disimpan dalam bentuk yang bisa dipakai server, jadi butuh perlindungan kuat."
      }
    ]
  }
});
