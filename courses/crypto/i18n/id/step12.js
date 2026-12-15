// Bahasa Indonesia: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkey: login dengan signature",
    "summary": "Ana login ke bank.example dengan HP-nya: sepasang key per situs menandatangani challenge baru yang terikat ke origin, jadi tak ada password untuk di-phishing atau bocor.",
    "nodes": {
      "phone": {
        "label": "HP Ana",
        "sub": "satu key per situs",
        "tag": "authenticator"
      },
      "priv": {
        "label": "Private key",
        "sub": "hardware aman",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "dicek di HP"
      },
      "browser": {
        "label": "Browser",
        "sub": "melihat origin asli"
      },
      "server": {
        "label": "bank.example",
        "sub": "verifikasi signature",
        "tag": "relying party"
      },
      "db": {
        "label": "Database user",
        "sub": "public key + credential ID"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "tiruan Mallory",
        "tag": "penyerang"
      },
      "atk": {
        "label": "Penyerang",
        "sub": "punya DB yang bocor",
        "tag": "penyerang"
      }
    },
    "edges": {
      "s-d": "simpan",
      "bio-p": "buka",
      "m-b": "login?"
    },
    "steps": [
      {
        "title": "Daftar: sepasang key baru untuk situs ini",
        "text": [
          "Ana menambahkan passkey di bank.example. HP-nya, sang <b>authenticator</b>, membuat sepasang key baru khusus untuk situs ini.",
          "Private key tetap di hardware aman HP. Bank, sang relying party, hanya menyimpan public key dan credential ID."
        ],
        "metrics": [
          {
            "label": "Public key (P-256)",
            "value": "65 B"
          },
          {
            "label": "Password tersimpan",
            "value": "0"
          }
        ],
        "flows": [
          "public key",
          "public key",
          null
        ]
      },
      {
        "title": "Login dimulai dengan challenge baru",
        "text": [
          "Besok paginya Ana login. Server mengirim <b>challenge</b>: 32 byte acak, dibuat khusus untuk login ini.",
          "Apa pun yang menjawabnya tak bisa dipakai ulang nanti, karena login berikutnya mendapat challenge berbeda."
        ],
        "metrics": [
          {
            "label": "Challenge",
            "value": "32 B"
          },
          {
            "label": "Dipakai",
            "value": "sekali"
          }
        ],
        "flows": [
          "challenge",
          "challenge"
        ],
        "callout": "challenge: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Face ID membuka key, di HP",
        "text": [
          "HP meminta Ana menatapnya. <b>User verification</b> ini (Face ID, sidik jari, atau PIN perangkat) membuka private key secara lokal.",
          "Pindaian wajah tak pernah keluar dari HP. Bank hanya tahu verifikasi sudah terjadi, bukan seperti apa wajah Ana."
        ],
        "metrics": [
          {
            "label": "Biometrik dikirim ke bank",
            "value": "tidak ada"
          }
        ]
      },
      {
        "title": "Tandatangani challenge dan origin",
        "text": [
          "Browser menambahkan <b>origin</b> yang benar-benar ia muat, https://bank.example. HP menandatangani challenge bersama origin itu, biasanya dengan ES256 (ECDSA P-256); Ed25519 juga boleh.",
          "Server mengecek signature dengan public key yang tersimpan. Lolos: Ana masuk."
        ],
        "takeaway": "Login = menandatangani challenge baru, terikat ke origin situs.",
        "subs": {
          "server": "Ana berhasil login"
        },
        "labels": {
          "s-d": "cari key"
        },
        "metrics": [
          {
            "label": "Signature (ES256)",
            "value": "≈ 70 B"
          },
          {
            "label": "Login",
            "value": "OK"
          }
        ],
        "flows": [
          "signature",
          "signature"
        ],
        "callout": "menandatangani: challenge + origin bank.example"
      },
      {
        "title": "Phishing: tak ada yang diketik, tak ada yang dicuri",
        "text": [
          "Mallory mengarahkan Ana ke bank-example.co, salinan sempurna. Browser melaporkan origin aslinya, dan HP tak punya passkey untuk situs itu, jadi tak ada yang ditawarkan.",
          "Bahkan signature yang diteruskan akan menyebut origin yang salah, jadi bank akan menolaknya. Passkey itu <b>tahan phishing</b>."
        ],
        "subs": {
          "phone": "tak ada key untuk situs ini"
        },
        "metrics": [
          {
            "label": "Key untuk bank-example.co",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "origin: bank-example.co"
        ]
      },
      {
        "title": "Kebocoran tak membocorkan apa pun yang berguna",
        "text": [
          "Berbulan-bulan kemudian tabel bank bocor. Penyerang mendapat public key dan credential ID: tak ada <b>hash password</b> untuk di-crack, tak ada yang bisa dipakai login.",
          "Passkey yang disinkronkan (di keychain platform) adalah salinan private key yang sama yang dienkripsi end-to-end; bank tak pernah melihatnya."
        ],
        "takeaway": "Passkey menukar rahasia bersama dengan sepasang key per situs: server tak menyimpan apa pun yang layak dicuri.",
        "subs": {
          "phone": "satu key per situs"
        },
        "metrics": [
          {
            "label": "Hash untuk di-crack",
            "value": "0"
          },
          {
            "label": "Login mungkin",
            "value": "0"
          }
        ],
        "flows": [
          "public key"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana membuka salinan sempurna bank-nya di bank-examp1e.com dan mengetuk \"Login dengan passkey\". Kenapa penyerang tak bisa masuk ke akunnya?",
        "options": [
          "Face ID mendeteksi bahwa halamannya palsu",
          "Challenge-nya terenkripsi, jadi salinan tak bisa membacanya",
          "Browser melaporkan origin palsu, jadi passkey bank-nya tidak dipakai",
          "Salinannya tak bisa memuat sertifikat bank"
        ],
        "why": "Passkey terikat ke situs yang mendaftarkannya, dan browser, bukan halamannya, yang melaporkan origin. Signature untuk satu origin tak berguna di origin lain."
      },
      {
        "q": "Toko yang hanya memakai passkey kecurian tabel user-nya. Apa yang didapat pencuri?",
        "options": [
          "Public key dan credential ID, yang tak bisa dipakai login",
          "Hash password yang bisa di-crack GPU secara offline",
          "Private key, dienkripsi dengan PIN tiap user",
          "Data Face ID yang bisa dipakai di HP lain"
        ],
        "why": "Server hanya menyimpan public key. Login butuh private key, yang tak pernah keluar dari perangkat user."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: sebuah key, bukan password-mu",
    "summary": "App cetak foto mendapat token terbatas berumur pendek untuk membaca foto Ana tanpa pernah melihat password-nya, dan PKCE membuat kode sekali pakai yang dicuri tak berharga.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "di browser-nya"
      },
      "as": {
        "label": "photos.example",
        "sub": "login + persetujuan",
        "tag": "authorization server"
      },
      "app": {
        "label": "prints.example",
        "sub": "ingin foto Ana",
        "tag": "client"
      },
      "api": {
        "label": "Photos API",
        "sub": "2.400 foto Ana",
        "tag": "resource server"
      },
      "mal": {
        "label": "Mallory",
        "sub": "app palsu di HP",
        "tag": "penyerang"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 karakter acak",
        "tag": "disimpan app"
      }
    },
    "edges": {
      "p-a": "redirect",
      "a-s": "izinkan?",
      "s-a": "redirect",
      "a-p": "kode",
      "p-s": "kode",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "foto",
      "a-m": "kode dicuri",
      "m-s": "tukar"
    },
    "steps": [
      {
        "title": "Jangan serahkan password-mu",
        "text": [
          "prints.example ingin mencetak foto Ana dari photos.example. Mengetik password foto Ana ke app cetak akan memberinya akses penuh, selamanya.",
          "Dengan OAuth, app itu, yang disebut <b>client</b>, justru mengarahkan browser Ana ke authorization server milik photos.example."
        ],
        "metrics": [
          {
            "label": "Password dilihat app",
            "value": "tak pernah"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana login dan menyetujui scope",
        "text": [
          "Ana login di halaman milik photos.example sendiri, jadi app cetak tak melihat apa pun. Lalu ia menyetujui <b>scope</b>: <code>photos.read</code>.",
          "Hanya itu yang akan didapat app: membaca fotonya, bukan menghapusnya, bukan mengubah akunnya."
        ],
        "subs": {
          "as": "Ana setujui photos.read"
        },
        "metrics": [
          {
            "label": "Scope",
            "value": "photos.read"
          }
        ],
        "flows": [
          "Izinkan"
        ],
        "callout": "prints.example ingin melihat fotomu. [Izinkan]"
      },
      {
        "title": "Kembali dengan kode sekali pakai",
        "text": [
          "photos.example mengarahkan browser kembali ke prints.example dengan <b>authorization code</b> di URL.",
          "Kode itu belum berupa akses. Ia hanya berlaku sekali dan kedaluwarsa dalam hitungan menit, karena URL berakhir di riwayat dan log."
        ],
        "metrics": [
          {
            "label": "Pemakaian kode",
            "value": "1"
          },
          {
            "label": "Umur kode",
            "value": "≤ 10 mnt"
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Tukar kode dengan access token",
        "text": [
          "App mengirim kode langsung ke authorization server lewat TLS dan mendapat <b>access token</b>: berlaku 3.600 dtk, hanya untuk <code>photos.read</code>.",
          "Ia memanggil Photos API, sang resource server, dengan token itu. Ana bisa mencabutnya kapan saja tanpa mengganti password."
        ],
        "takeaway": "Access token adalah key terbatas yang bisa kedaluwarsa, bukan password user.",
        "subs": {
          "app": "bisa baca foto, 1 jam"
        },
        "labels": {
          "s-p": "access token"
        },
        "metrics": [
          {
            "label": "Token kedaluwarsa",
            "value": "3.600 dtk"
          },
          {
            "label": "Bisa hapus foto",
            "value": "tidak"
          }
        ]
      },
      {
        "title": "Jebakan: Mallory merebut kodenya",
        "text": [
          "Di HP, app cetak tak bisa menyembunyikan client secret: siapa pun bisa membongkarnya. App palsu Mallory mendaftarkan callback yang sama dan menerima redirect-nya.",
          "Dengan <b>code interception</b>, ia menukar kode itu lebih dulu dan pergi membawa token."
        ],
        "subs": {
          "as": "kode tampak valid"
        },
        "metrics": [
          {
            "label": "Token yang didapat Mallory",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE: berkomitmen pada rahasia dulu",
        "text": [
          "Solusinya: sebelum redirect, app membuat <b>code_verifier</b> acak dan menyimpannya. Ia hanya mengirim <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, metode S256.",
          "Challenge ikut bersama request; server menyimpannya di samping kode."
        ],
        "subs": {
          "as": "menyimpan challenge"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Verifier dikirim",
            "value": "belum"
          }
        ],
        "callout": "tersimpan: challenge E9Mel… (S256)"
      },
      {
        "title": "Hanya app asli yang bisa menukar",
        "text": [
          "Saat penukaran, app mengirim kode ditambah verifier. Server meng-hash verifier dan membandingkannya dengan challenge yang tersimpan: cocok, token diterbitkan.",
          "Mallory punya kodenya tapi tidak verifier-nya, dan SHA-256 tak bisa dijalankan mundur: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: siapa yang memulai alurnya memegang verifier, jadi kode yang dicuri tak berguna.",
        "subs": {
          "as": "hash cocok dgn challenge"
        },
        "labels": {
          "m-s": "kode saja",
          "p-s": "kode + verifier"
        },
        "metrics": [
          {
            "label": "Token yang didapat Mallory",
            "value": "0"
          },
          {
            "label": "Metode",
            "value": "S256"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kamu mengizinkan app TV membaca fotomu (scope photos.read). Berbulan-bulan kemudian access token-nya bocor. Apa yang bisa dilakukan pencurinya?",
        "options": [
          "Membaca fotomu sampai token kedaluwarsa atau kamu mencabutnya",
          "Login ke photos.example dengan password-mu",
          "Menghapus fotomu, karena token terikat ke akunmu",
          "Tidak ada, karena token dienkripsi untuk TV itu saja"
        ],
        "why": "Access token hanya membawa scope yang kamu setujui dan masa berlaku. Password tak pernah keluar dari photos.example, dan siapa pun yang memegang bearer token bisa memakainya, jadi umur pendek itu penting."
      },
      {
        "q": "App HP memakai PKCE dengan S256. App jahat mencegat redirect dan mendapat authorization code. Kenapa ia tak bisa mendapat token?",
        "options": [
          "Kode itu dienkripsi dengan public key app asli",
          "Ia tak bisa mengirim verifier yang SHA-256-nya cocok dengan challenge",
          "Kode kedaluwarsa sebelum app kedua bisa memakainya",
          "Server hanya menerima kode dari IP address yang sama"
        ],
        "why": "Server menyimpan challenge, yaitu hash dari verifier. Menukar kode butuh verifier itu sendiri, yang hanya pernah dimiliki app yang memulai alurnya."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: ID token",
    "summary": "Ana memakai \"Login dengan accounts.example\" di shop.example: toko mendapat JWT bertanda tangan yang menyatakan siapa dia, dan memercayainya hanya setelah mengecek signature dan claim-nya.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "di browser-nya"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "menandatangani ID token",
        "tag": "OpenID provider"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "public key, per kid"
      },
      "shop": {
        "label": "shop.example",
        "sub": "siapa ini?",
        "tag": "client"
      },
      "mal": {
        "label": "Mallory",
        "sub": "memalsukan token",
        "tag": "penyerang"
      },
      "hdr": {
        "label": "Header",
        "sub": "eyJhbGci…"
      },
      "pay": {
        "label": "Payload",
        "sub": "eyJpc3Mi…"
      },
      "sig": {
        "label": "Signature",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "redirect",
      "a-p": "login",
      "p-s": "id_token",
      "j-s": "public key",
      "j-g": "verifikasi",
      "m-s": "palsu"
    },
    "groups": {
      "jwt": "ID token = header . payload . signature"
    },
    "steps": [
      {
        "title": "OAuth bilang apa, bukan siapa",
        "text": [
          "Ana mengklik \"Login dengan accounts.example\" di shop.example. OAuth biasa akan memberi toko token untuk suatu API, bukan jawaban tepercaya atas \"siapa ini?\".",
          "<b>OpenID Connect</b> (OIDC) menambahkan jawaban itu: toko meminta scope <code>openid</code>."
        ],
        "metrics": [
          {
            "label": "Password dilihat toko",
            "value": "tak pernah"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Kembali membawa ID token",
        "text": [
          "Ana login di accounts.example. Setelah penukaran kode yang sama seperti di OAuth, toko mendapat access token ditambah <b>ID token</b>.",
          "Itu pernyataan provider: siapa yang baru saja login, kapan, dan untuk app mana."
        ],
        "metrics": [
          {
            "label": "Token diterima",
            "value": "2"
          }
        ]
      },
      {
        "title": "JWT: tiga bagian dan dua titik",
        "text": [
          "ID token adalah <b>JWT</b>: header.payload.signature, tiap bagian di-encode base64url. Header menyebut algoritmanya, RS256, dan key ID-nya.",
          "Di-encode bukan berarti dienkripsi: siapa pun yang memegang token bisa men-decode dan membaca payload-nya. Jangan pernah menaruh rahasia di sana."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Bagian",
            "value": "3"
          },
          {
            "label": "Payload terenkripsi",
            "value": "tidak"
          }
        ],
        "callout": "decode base64url → JSON biasa"
      },
      {
        "title": "Claim: siapa, dari siapa, untuk siapa",
        "text": [
          "Payload berisi <b>claim</b>. iss: siapa yang menerbitkannya. sub: ID tetap Ana di provider ini (pakai ini, bukan email-nya). aud: app yang menjadi tujuannya.",
          "exp: kapan kedaluwarsa. nonce: nilai acak yang dikirim toko di awal."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "kini + 3.600 dtk"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Verifikasi signature dengan JWKS",
        "text": [
          "Toko mengambil public key provider, yaitu <b>JWKS</b>, memilih yang kid-nya k1, dan memverifikasi signature RS256, seperti di step 10.",
          "Ia memakai algoritma yang ia harapkan, bukan apa pun yang diklaim header. Valid: accounts.example yang membuat token persis ini."
        ],
        "subs": {
          "sig": "RS256 · valid"
        },
        "metrics": [
          {
            "label": "Signature",
            "value": "valid"
          },
          {
            "label": "Key",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Lalu cek claim-nya",
        "text": [
          "Signature valid hanya membuktikan siapa penulisnya. Toko juga mengecek: iss adalah accounts.example, aud adalah client ID miliknya, exp ada di masa depan.",
          "Dan nonce cocok dengan yang ia kirim, jadi token lama tak bisa di-<b>replay</b>. Semua lolos: Ana berhasil login."
        ],
        "takeaway": "Percayai ID token hanya setelah signature serta iss, aud, exp, dan nonce semuanya lolos cek.",
        "subs": {
          "shop": "Ana = sub 24400320"
        },
        "metrics": [
          {
            "label": "iss · aud · exp · nonce",
            "value": "4 / 4"
          }
        ]
      },
      {
        "title": "Kesalahan klasik",
        "text": [
          "Mallory mengirim token dengan <b>alg: none</b> dan signature kosong. Toko yang memercayai header, atau hanya men-decode, akan membiarkannya masuk sebagai siapa saja. Toko ini mengharapkan RS256 dan menolaknya.",
          "Jangan pula menganggap access token sebagai bukti siapa yang login, atau melewatkan cek aud."
        ],
        "takeaway": "Decode bukan verifikasi: cek signature dulu, dengan algoritma yang kamu harapkan.",
        "subs": {
          "shop": "ditolak: tanpa signature"
        },
        "metrics": [
          {
            "label": "Login palsu",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (kosong)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example juga memakai \"Login dengan accounts.example\". Pemiliknya me-replay ID token Ana, yang bertanda tangan valid, ke shop.example. Cek mana yang menghentikannya?",
        "options": [
          "Cek signature, karena token-nya disalin",
          "Cek aud: token itu menyebut client ID milik quiz.example",
          "Cek exp, karena token salinan selalu kedaluwarsa",
          "Tidak ada: token bertanda tangan valid harus diterima"
        ],
        "why": "Signature-nya asli, dan token-nya mungkin masih baru. aud menyatakan untuk app mana token diterbitkan; token untuk app lain harus ditolak."
      },
      {
        "q": "Seorang developer men-decode base64url ID token dan memercayai sub selama exp masih di masa depan. Apa yang salah?",
        "options": [
          "sub berubah tiap login, jadi tak bisa mengidentifikasi Ana",
          "Hanya provider yang boleh mengecek exp, bukan app-nya",
          "Siapa pun bisa menulis payload itu; tanpa verifikasi, ia tak membuktikan apa pun",
          "base64url tak bisa membawa JSON dengan aman, jadi claim hilang"
        ],
        "why": "Decode tak butuh key, jadi siapa pun bisa membuat payload dengan sub dan exp apa saja. Hanya signature, dicek dengan public key provider, yang menunjukkan bahwa ia benar-benar dari provider."
      }
    ]
  },
  "video-drm": {
    "title": "DRM video: Widevine dan media terenkripsi",
    "summary": "Ana menonton film dari stream.example: satu file terenkripsi AES untuk semua orang, dan lisensi yang memberikan key ke CDM perangkatnya, tak pernah ke halaman web.",
    "nodes": {
      "pack": {
        "label": "Packager",
        "sub": "enkripsi sekali",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, terenkripsi"
      },
      "player": {
        "label": "Player Ana",
        "sub": "web app di browser",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "Server lisensi",
        "sub": "memegang content key",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "Widevine CDM",
        "sub": "modul tertutup",
        "tag": "di browser / OS"
      },
      "disp": {
        "label": "Layar",
        "sub": "Ana menonton"
      },
      "mal": {
        "label": "Mallory",
        "sub": "ingin salinan",
        "tag": "penyerang"
      }
    },
    "edges": {
      "p-c": "ciphertext",
      "p-l": "key",
      "c-pl": "segmen",
      "m-d": "frame",
      "d-x": "kamera",
      "m-x": "key?"
    },
    "steps": [
      {
        "title": "Satu file, dienkripsi sekali",
        "text": [
          "stream.example mengenkripsi film sekali dengan AES-128 dan content key acak, memakai <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): skema <code>cenc</code> adalah AES-CTR, <code>cbcs</code> adalah AES-CBC pada pola blok.",
          "Semua orang mengunduh byte yang sama dari CDN. File-nya menyebut key ID, tak pernah key-nya."
        ],
        "metrics": [
          {
            "label": "Content key",
            "value": "128 bit"
          },
          {
            "label": "Salinan terenkripsi",
            "value": "1"
          }
        ],
        "callout": "skema cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "Play menabrak file terkunci",
        "text": [
          "Ana menekan play. App player mengunduh segmen 4 detik dan melihat semuanya dienkripsi di bawah KID 3f2a…9c.",
          "Lewat <b>Encrypted Media Extensions</b> (EME) di browser, sebuah API W3C, halaman menyerahkan key ID itu ke CDM. Halamannya sendiri tak pernah mendekripsi apa pun."
        ],
        "metrics": [
          {
            "label": "Segmen",
            "value": "4 dtk"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "CDM meminta lisensi",
        "text": [
          "<b>CDM</b> (Content Decryption Module), di sini Widevine, adalah modul tertutup yang ikut bersama browser atau OS. Ia membuat request lisensi untuk key ID itu.",
          "App hanya meneruskan blob tertutup ini ke server lisensi; ia tak bisa membaca atau mengubahnya."
        ],
        "metrics": [
          {
            "label": "Request terbaca app",
            "value": "tidak"
          }
        ],
        "flows": [
          "request",
          "request"
        ]
      },
      {
        "title": "Lisensi, dibungkus untuk perangkat ini",
        "text": [
          "Server mengecek langganan Ana, lalu mengembalikan <b>lisensi</b>: content key yang dienkripsi sehingga hanya CDM-nya yang bisa membukanya, ditambah aturan seperti masa berlaku.",
          "App memasukkannya dengan <code>session.update()</code>. App memegang lisensinya, tapi tak pernah key yang bisa dipakai."
        ],
        "takeaway": "Enkripsi sekali untuk semua; kirim ke tiap perangkat hanya lisensi yang bisa ia buka sendiri.",
        "subs": {
          "lic": "langganan aktif",
          "cdm": "punya content key"
        },
        "metrics": [
          {
            "label": "Key dilihat app",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "lisensi",
          "lisensi"
        ]
      },
      {
        "title": "L1: dekripsi dan decode di hardware",
        "text": [
          "Di perangkat Widevine <b>L1</b>, dekripsi dan decoding terjadi di dalam trusted execution environment, dan frame langsung menuju layar.",
          "Key dan frame hasil decode tak pernah sampai ke app atau OS biasa. Layanan streaming sampai 4K di sini."
        ],
        "subs": {
          "cdm": "L1 · di dalam TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Level keamanan",
            "value": "L1"
          },
          {
            "label": "Kualitas maks",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3: hanya software, batas lebih rendah",
        "text": [
          "Tanpa hardware itu, seperti di banyak browser desktop, CDM berjalan sebagai <b>L3</b>: software di memori biasa, dilindungi terutama oleh obfuscation.",
          "Key-nya lebih mudah digali, jadi layanan sering membatasi L3 di 480p sampai 720p."
        ],
        "subs": {
          "cdm": "L3 · software",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Level keamanan",
            "value": "L3"
          },
          {
            "label": "Kualitas maks",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Akhir yang jujur: DRM menaikkan biaya",
        "text": [
          "Mallory masih bisa mengarahkan kamera ke layar, dan key L3 sudah pernah diekstrak. DRM tidak membuat penyalinan mustahil.",
          "Ia <b>menaikkan biaya</b>: file tak bisa sekadar disalin-tempel, key per perangkat, dan kualitas terbaik hanya di perangkat yang dilindungi hardware."
        ],
        "takeaway": "DRM = AES + pengiriman key ke kode tepercaya; ia memperlambat penyalinan, bukan menghentikannya.",
        "subs": {
          "cdm": "L1 · di dalam TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Penyalinan",
            "value": "lebih sulit, tak mustahil"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah layanan punya 2 juta pelanggan. Berapa salinan terenkripsi dari satu film yang disimpannya dengan CENC?",
        "options": [
          "Satu per pelanggan, masing-masing dengan key sendiri",
          "Satu per jenis perangkat: TV, HP, dan browser",
          "Satu, dipakai bersama; tiap perangkat mendapat lisensi sendiri",
          "Tidak ada: CDN mengenkripsi tiap stream secara langsung"
        ],
        "why": "Common Encryption mengenkripsi file sekali di bawah content key. Kontrol per user dan per perangkat ada di lisensi, yang membungkus key itu untuk satu CDM."
      },
      {
        "q": "Halaman web streaming memakai EME dengan Widevine. Di mana video hasil dekripsi berada pada perangkat L1?",
        "options": [
          "Di JavaScript halaman, yang meneruskan frame ke elemen video",
          "Di dalam lingkungan tepercaya, dalam perjalanan ke layar",
          "Di server lisensi, yang men-stream frame hasil dekripsi",
          "Di cache browser, didekripsi setelah tontonan pertama"
        ],
        "why": "App hanya meneruskan request dan lisensi yang tertutup. Di L1, CDM mendekripsi dan men-decode di dalam TEE, jadi baik key maupun frame tak sampai ke halaman atau OS."
      }
    ]
  }
});
