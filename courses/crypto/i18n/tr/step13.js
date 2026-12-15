// Türkçe: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Bir kuantum bilgisayar neyi kırar",
    "summary": "2025'te kaydedilen trafik yıllar sonra açılabilir: Shor algoritması anahtar değişimini kırar, Grover ise AES-256'yı ancak hafifçe çizer.",
    "nodes": {
      "conn": {
        "label": "TLS oturumu",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Kaydedici",
        "sub": "şifreli trafiği saklar",
        "tag": "saldırgan"
      },
      "qc": {
        "label": "Kuantum bilgisayar",
        "sub": "büyük, hata düzeltmeli",
        "tag": "gelecek"
      },
      "kx": {
        "label": "X25519 değişimi",
        "sub": "RSA ve ECC de",
        "tag": "açık anahtar"
      },
      "aes": {
        "label": "AES-256",
        "sub": "simetrik şifre",
        "tag": "simetrik"
      },
      "plain": {
        "label": "Düz metin",
        "sub": "e-postalar, kayıtlar, sohbetler"
      }
    },
    "edges": {
      "c-e": "kopya",
      "e-q": "kayıt",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "oturum anahtarı"
    },
    "steps": [
      {
        "title": "Bugün güvenli",
        "text": [
          "Bir hastane portalının TLS oturumu bir anahtarda anlaşmak için X25519, veri için AES-256-GCM kullanıyor.",
          "Normal bir bilgisayarda ikisinden birini kırmak 2¹²⁸ ya da daha fazla adım sürer: herhangi bir <b>klasik</b> saldırganın çok ötesinde."
        ],
        "metrics": [
          {
            "label": "Klasik saldırı",
            "value": "≥ 2¹²⁸ adım"
          }
        ]
      },
      {
        "title": "Şimdi topla",
        "text": [
          "Saldırgan trafiği okuyamıyor, bu yüzden sadece kaydediyor. Depolama ucuz ve sabırlı.",
          "Bu <b>harvest now, decrypt later</b>'dır (şimdi topla, sonra çöz): 2025'ten kalan kayıt daha iyi bir aracı bekler."
        ],
        "subs": {
          "eve": "2025'te kaydedildi"
        },
        "flows": [
          "şifreli metin"
        ]
      },
      {
        "title": "Shor anahtar değişimini kırar",
        "text": [
          "<b>Shor algoritmasını</b> çalıştıran büyük bir kuantum bilgisayar, çarpanlara ayırmayı ve ayrık logaritmaları, eliptik eğrilerdekiler dahil, verimli şekilde çözer.",
          "RSA, X25519, ECDSA: bu kursta şimdiye dek gördüğün her açık anahtar şeması düşer. Kaydedilen anahtar değişimi sırrını verir."
        ],
        "subs": {
          "kx": "Shor ile kırıldı"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "kırık"
          }
        ],
        "flows": [
          "kayıt",
          "Shor"
        ]
      },
      {
        "title": "Grover AES'i yalnızca yarıya indirir",
        "text": [
          "<b>Grover algoritması</b> brute force aramayı hızlandırır ama yalnızca karekök kadar. 256 bitlik bir anahtar yine yaklaşık 2¹²⁸ kuantum adımı ister.",
          "AES-256 ve SHA-256 güvende kalır. AES-128 kâğıt üzerinde 2⁶⁴'e düşer; 256 bitlik anahtarları tercih etmenin bir sebebi de bu."
        ],
        "takeaway": "Kuantum açık anahtar matematiğini kırar; simetrik kripto yalnızca daha büyük anahtarlar ister.",
        "subs": {
          "aes": "hâlâ ~2¹²⁸ adım"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "kırık"
          },
          {
            "label": "AES-256",
            "value": "~2¹²⁸ kalır"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Sonra çöz",
        "text": [
          "AES'in güçlü olması işe yaramaz: AES anahtarı kırılan değişimden çıktı, saldırgan da onu türetip 2025 trafiğini okur.",
          "10+ yıl gizli kalması gereken veri <b>bugün</b> risk altında; bu yüzden önce anahtar değişimi post-quantum'a geçmeli."
        ],
        "takeaway": "Kaydedilen trafik ancak anahtar değişimi kadar güvenlidir. Önce anahtar değişimini düzelt.",
        "subs": {
          "plain": "2025 trafiği, okunabilir"
        },
        "flows": [
          "AES anahtarı"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Büyük bir kuantum bilgisayar bunlardan en çok hangisini tehdit eder?",
        "options": [
          "AES-256 dosya şifrelemesini",
          "SHA-256 hash'lerini",
          "Geçen yıl kaydedilmiş bir ECDH anahtar değişimini",
          "30 karakterlik rastgele bir parolayı"
        ],
        "why": "Shor algoritması eliptik eğri ve RSA matematiğini doğrudan kırar. Grover brute force'un yalnızca karekökünü alır, bu yüzden 256 bitlik simetrik anahtarlar ve hash'ler geniş bir paya sahip kalır."
      },
      {
        "q": "Shor'u çalıştıracak kadar büyük kuantum bilgisayarlar henüz yok. Neden şimdi post-quantum anahtar değişimine geçmeli?",
        "options": [
          "Çünkü önce AES kırılacak",
          "Çünkü bugün kaydedilen trafik onlar ortaya çıktığında çözülebilir",
          "Çünkü klasik bilgisayarlar Shor'u zaten çalıştırabiliyor"
        ],
        "why": "Şimdi topla, sonra çöz: böyle bir makine geldikten sonra da gizli kalması gereken her şey, kaydedildiyse zaten açıktadır."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM ve hibrit anahtar değişimi",
    "summary": "Tarayıcılar artık aynı ClientHello'da bir X25519 share'i ve bir ML-KEM-768 anahtarı gönderiyor, böylece bir saldırganın ikisini de kırması gerekir.",
    "nodes": {
      "browser": {
        "label": "Tarayıcı",
        "sub": "ClientHello"
      },
      "server": {
        "label": "Web sunucusu",
        "sub": "ServerHello"
      },
      "kem": {
        "label": "ML-KEM-768",
        "sub": "lattice tabanlı KEM",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Birleştir",
        "sub": "iki sır → HKDF",
        "tag": "hibrit"
      }
    },
    "edges": {
      "c-s": "encaps. anahtarı",
      "s-c": "şifreli metin"
    },
    "steps": [
      {
        "title": "Yeni bir standart: ML-KEM",
        "text": [
          "Ağustos 2024'te NIST FIPS 203'ü yayımladı: <b>ML-KEM</b>, bilinen hiçbir kuantum algoritmasının verimli çözemediği lattice problemleri üzerine kurulu bir anahtar değişimi.",
          "Tarayıcıların kullandığı orta boy olan ML-KEM-768'dir."
        ],
        "metrics": [
          {
            "label": "Standart",
            "value": "FIPS 203"
          },
          {
            "label": "Yıl",
            "value": "2024"
          }
        ]
      },
      {
        "title": "Bir KEM nasıl çalışır",
        "text": [
          "Tarayıcı bir encapsulation key gönderir. Sunucu rastgele bir sır seçer ve onu o anahtarla bir şifreli metne kilitler; kilidi yalnızca tarayıcı açabilir.",
          "Bu bir <b>key encapsulation mechanism</b>'dır (KEM): ikisi de aynı 32 baytlık sırra ulaşır."
        ],
        "subs": {
          "browser": "decapsulate → 32 B",
          "server": "encapsulate → 32 B"
        },
        "flows": [
          "anahtar",
          "şifreli metin"
        ]
      },
      {
        "title": "Bedeli: boyut",
        "text": [
          "Bir ML-KEM-768 encapsulation key'i 1.184 bayt, şifreli metin 1.088 bayttır. X25519 her yöne 32 bayt gönderir.",
          "Handshake 2 KB'tan fazla büyür ve ClientHello artık tek bir pakete sığmayabilir. Hesaplaması hızlıdır; bedel <b>bant genişliğidir</b>."
        ],
        "labels": {
          "c-s": "1.184 B",
          "s-c": "1.088 B"
        },
        "metrics": [
          {
            "label": "ML-KEM anahtarı",
            "value": "1.184 B"
          },
          {
            "label": "Şifreli metin",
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
        "title": "Hibrit: ikisini de gönder",
        "text": [
          "Tarayıcılar <b>X25519MLKEM768</b> kullanır: hem bir ML-KEM anahtarını hem bir X25519 noktasını tutan tek bir key share (1.216 bayt), cevabı 1.120 bayt.",
          "Her taraf iki sır elde eder ve ikisini de HKDF'ye verir."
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
        "title": "İkisini de kır ya da hiçbir şey alma",
        "text": [
          "Bir kuantum bilgisayar X25519'u kırar ama ML-KEM'i kıramaz. Genç ML-KEM'de sürpriz bir kusur çıksa bile X25519 ayakta kalır.",
          "Oturum anahtarı, <b>ikisi birden</b> düşmedikçe güvende kalır. Büyük tarayıcılar bunu 2024'ten itibaren varsayılan olarak açtı."
        ],
        "takeaway": "Hibrit anahtar değişimi: gelecek için yeni matematik, güvenlik ağı olarak kanıtlanmış matematik.",
        "subs": {
          "comb": "ikisi kırılmadıkça güvenli"
        },
        "metrics": [
          {
            "label": "Kuantum saldırgan",
            "value": "engellendi"
          },
          {
            "label": "ML-KEM kusuru",
            "value": "karşılandı"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tarayıcılar neden yalnızca ML-KEM'e geçmek yerine X25519'u ML-KEM ile birleştiriyor?",
        "options": [
          "ML-KEM'i hesaplamak çok yavaş",
          "ML-KEM'in bir kusuru çıkarsa X25519 oturumu yine korur",
          "X25519 kuantuma dayanıklı",
          "TLS iki anahtar değişimi gerektirir"
        ],
        "why": "Hibrit, saldırganın ikisini de kırması gerektiği anlamına gelir. X25519 klasik saldırılara karşı iyi incelenmiştir; ML-KEM ise kuantum saldırısını karşılar."
      },
      {
        "q": "Hibrit istemci key share'i düz X25519'dan kabaca ne kadar büyük?",
        "options": [
          "Yaklaşık 2×",
          "Yaklaşık 10×",
          "Yaklaşık 38×",
          "Aynı boyutta"
        ],
        "why": "ML-KEM-768 encapsulation key'i tek başına 1.184 bayttır; 32 baytlık X25519 noktasını ekleyince share 1.216 bayt olur: tek başına X25519'un 32 baytının 38 katı."
      }
    ]
  }
});
