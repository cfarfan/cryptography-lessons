// Bahasa Indonesia: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Mulai",
      "phase": "Mulai",
      "intro": [
        "Kriptografi memberimu beberapa janji yang berbeda, dan tiap alat hanya memenuhi sebagian. Mencampuradukkannya adalah kesalahan paling umum.",
        "• **Kerahasiaan**: hanya orang yang tepat yang bisa membacanya (enkripsi).",
        "• **Integritas**: tak ada yang mengubahnya di perjalanan (hash, MAC).",
        "• **Keaslian**: benar-benar datang dari yang mengaku mengirimnya (MAC, signature).",
        "• Algoritmanya publik; hanya **key**-nya yang rahasia (prinsip Kerckhoffs)."
      ]
    },
    "step-1": {
      "title": "Hash",
      "phase": "Integritas",
      "intro": [
        "**Hash kriptografis** mengubah input apa pun menjadi sidik jari pendek berukuran tetap. Cepat dihitung, dan praktis mustahil dibalik atau dibuat bertabrakan.",
        "• Input sama, digest sama; satu bit berubah mengubah sekitar separuh output.",
        "• Keamanan terhadap collision hanya separuh ukuran output (birthday bound).",
        "• MD5 dan SHA-1 sudah jebol untuk collision; pakai SHA-256, SHA-3, atau BLAKE2."
      ]
    },
    "step-2": {
      "title": "MAC",
      "phase": "Integritas",
      "intro": [
        "Hash tidak membuktikan siapa pengirim pesan: siapa pun bisa menghitungnya ulang. **MAC** mencampurkan secret key, jadi hanya pemegang key yang bisa membuat tag yang valid.",
        "• Pakai HMAC (atau tag bawaan cipher), jangan hash(key + pesan) buatan sendiri.",
        "• Verifikasi tag dengan perbandingan constant-time.",
        "• MAC membuktikan integritas dan asal pesan di antara pihak yang berbagi key."
      ]
    },
    "step-3": {
      "title": "Password",
      "phase": "Integritas",
      "intro": [
        "Password adalah rahasia ber-entropi rendah yang dipakai ulang orang. Saat database bocor, cara kamu menyimpannya menentukan apakah penyerang mendapat jutaan atau hampir tidak ada.",
        "• Jangan pernah menyimpan password atau hash cepatnya.",
        "• Tambahkan **salt** acak yang unik per user.",
        "• Pakai hash password yang lambat: Argon2id atau scrypt (memory-hard), kalau tidak bcrypt."
      ]
    },
    "step-4": {
      "title": "Keacakan",
      "phase": "Key",
      "intro": [
        "Setiap key, nonce, dan token berawal dari bit acak. Kalau penyerang bisa menebaknya, cipher terkuat pun tak menolong.",
        "• Pakai **CSPRNG** milik sistem operasi, jangan PRNG serbaguna.",
        "• Kekuatan dihitung dalam bit entropi: tiap bit menggandakan jumlah tebakan."
      ]
    },
    "step-5": {
      "title": "Key Exchange",
      "phase": "Key",
      "intro": [
        "Dua pihak yang belum pernah bertemu bisa menyepakati rahasia bersama sementara semua orang mendengar. **Diffie–Hellman** memungkinkannya, dan ia ada di hampir setiap koneksi aman.",
        "• Tiap pihak menyimpan angka privat dan memublikasikan nilai turunannya.",
        "• Keduanya sampai di rahasia yang sama; penyadap harus memecahkan logaritma diskret.",
        "• Key exchange tanpa autentikasi kalah oleh man in the middle."
      ]
    },
    "step-6": {
      "title": "Cipher Simetris",
      "phase": "Enkripsi",
      "intro": [
        "**Cipher simetris** memakai key yang sama untuk enkripsi dan dekripsi. Cukup cepat untuk gigabyte, karena itu ia membawa hampir semua data terenkripsi.",
        "• AES mengenkripsi blok 16 byte; **mode** menentukan cara blok dirangkai.",
        "• ECB membocorkan pola; CTR dan GCM butuh nonce unik per pesan.",
        "• Memakai ulang nonce dengan key yang sama bisa membuka plaintext."
      ]
    },
    "step-7": {
      "title": "Authenticated Encryption",
      "phase": "Enkripsi",
      "intro": [
        "Enkripsi menyembunyikan data tapi tidak mencegah perubahan. **Authenticated encryption** (AEAD) menambahkan tag, jadi setiap perubahan pada ciphertext ditolak sebelum dekripsi.",
        "• Pakai AES-GCM atau ChaCha20-Poly1305, bukan mode polos.",
        "• Pesan error dan timing bisa membocorkan plaintext (padding oracle)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Public key",
      "intro": [
        "**RSA** memberi semua orang public key untuk mengenkripsi dan menyimpan private key untuk dekripsi. Keamanannya bertumpu pada sulitnya memfaktorkan bilangan raksasa.",
        "• RSA mentah ('textbook') deterministik dan tidak aman; pakai padding OAEP.",
        "• RSA lambat, jadi ia melindungi key acak kecil dan AES yang mengenkripsi datanya."
      ]
    },
    "step-9": {
      "title": "Kurva Eliptik",
      "phase": "Public key",
      "intro": [
        "**Kriptografi kurva eliptik** memberi keamanan setara RSA dengan key jauh lebih kecil: key kurva 256 bit kira-kira sekuat key RSA 3072 bit.",
        "• Mengalikan titik dengan angka itu mudah; membaliknya tidak.",
        "• ECDH (X25519) menyepakati key; ECIES mengenkripsi ke public key."
      ]
    },
    "step-10": {
      "title": "Signature",
      "phase": "Public key",
      "intro": [
        "**Digital signature** dibuat dengan private key dan dicek dengan public key. Siapa pun bisa memverifikasinya, tak ada orang lain yang bisa memalsukannya, dan mengubah satu byte merusaknya.",
        "• RSA, ECDSA, dan EdDSA semuanya menandatangani hash dari pesan.",
        "• ECDSA butuh nonce rahasia baru per signature; Ed25519 menurunkannya dengan aman."
      ]
    },
    "step-11": {
      "title": "Di Dunia Nyata",
      "phase": "Protokol",
      "intro": [
        "Sistem nyata menggabungkan semua kepingan: sertifikat mengikat nama ke key, TLS merangkai key exchange, signature, dan AEAD jadi satu handshake, dan kode sekali pakai memakai ulang HMAC.",
        "• Browser memercayai situs lewat rantai sertifikat yang ditandatangani.",
        "• TLS 1.3 menyiapkan koneksi terenkripsi dalam satu round trip."
      ]
    },
    "step-12": {
      "title": "Identitas dan Media",
      "phase": "Protokol",
      "intro": [
        "Login, memberi akses, dan melindungi film semuanya memakai alat yang sama: signature, challenge acak, hash, dan AES.",
        "• Passkey menandatangani challenge baru dengan key per situs, jadi tak ada password untuk di-phishing atau bocor.",
        "• OAuth memberi app access token terbatas berumur pendek, bukan password-mu; PKCE mengikat kode sekali pakai ke app yang memintanya.",
        "• OpenID Connect menambahkan ID token: JWT bertanda tangan yang menyatakan siapa kamu, dan app wajib memverifikasinya sebelum memercayainya.",
        "• DRM video mengenkripsi film sekali dengan AES dan memberi tiap player content key dalam lisensi yang dibungkus untuk perangkatnya."
      ]
    },
    "step-13": {
      "title": "Post-Quantum",
      "phase": "Protokol",
      "intro": [
        "Komputer kuantum besar akan menjebol RSA dan kurva eliptik, tapi bukan AES-256 atau SHA-256. Data yang direkam hari ini bisa didekripsi nanti, jadi peralihan sudah dimulai.",
        "• NIST menstandarkan ML-KEM (key exchange) dan ML-DSA (signature) pada 2024.",
        "• Browser menggabungkan X25519 dengan ML-KEM, jadi jebolnya salah satu saja tidak cukup."
      ]
    }
  }
});
