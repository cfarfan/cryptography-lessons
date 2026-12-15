// Français: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Certificats et chaîne de confiance",
    "summary": "Un navigateur qui ouvre bank.example vérifie une chaîne de certificats signés jusqu'à une racine en laquelle il a déjà confiance, et un faux certificat casse la chaîne.",
    "nodes": {
      "browser": {
        "label": "Navigateur",
        "sub": "ouvre bank.example"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "nom + clé publique",
        "tag": "certificat feuille"
      },
      "forged": {
        "label": "bank.example",
        "sub": "clé de l'attaquant",
        "tag": "faux certificat"
      },
      "inter": {
        "label": "CA émettrice",
        "sub": "signe les certs de sites",
        "tag": "intermédiaire"
      },
      "root": {
        "label": "CA racine",
        "sub": "signe les intermédiaires",
        "tag": "certificat racine"
      },
      "store": {
        "label": "Magasin de l'OS",
        "sub": "~150 racines intégrées"
      }
    },
    "edges": {
      "l-b": "du serveur",
      "l-i": "signé par",
      "i-r": "signé par",
      "r-s": "listée ?",
      "f-s": "émetteur ?"
    },
    "steps": [
      {
        "title": "À qui est cette clé publique ?",
        "text": [
          "Vous ouvrez bank.example et le serveur envoie une clé publique. Sur le Wi-Fi d'un café, un attaquant pourrait envoyer la sienne à la place.",
          "La clé arrive donc dans un <b>certificat</b> : le nom, la clé publique et des dates, signés par une autorité de certification (CA)."
        ],
        "flows": [
          "cert"
        ]
      },
      {
        "title": "Vérifier la signature dessus",
        "text": [
          "Le certificat indique qui l'a signé : une <b>CA intermédiaire</b>. Le serveur envoie aussi le certificat de cette CA.",
          "Le navigateur vérifie la signature de la feuille avec la clé publique de l'intermédiaire. Ça correspond."
        ],
        "flows": [
          "vérifie"
        ]
      },
      {
        "title": "Remonter jusqu'à une racine de confiance",
        "text": [
          "L'intermédiaire a lui-même été signé par une CA racine. Le navigateur vérifie aussi cette signature.",
          "Le certificat racine est déjà dans le magasin de confiance de l'OS, installé avec le système, pas récupéré sur le réseau. Cette racine est l'<b>ancre de confiance</b>."
        ],
        "metrics": [
          {
            "label": "Chaîne",
            "value": "3 certs"
          },
          {
            "label": "Racines de confiance",
            "value": "~150"
          }
        ],
        "flows": [
          "vérifie",
          "trouvée"
        ]
      },
      {
        "title": "Puis les détails",
        "text": [
          "Une <b>chaîne de confiance</b> valide ne suffit pas. Le nom doit correspondre à bank.example, la date du jour doit être dans la période de validité, et le certificat ne doit pas être révoqué.",
          "Tout passe : le navigateur utilise cette clé publique pour le handshake."
        ],
        "takeaway": "Chaque certificat est garanti par celui du dessus, jusqu'à une racine que vous avez déjà.",
        "callout": "nom OK · valide 90 jours · non révoqué"
      },
      {
        "title": "Un faux certificat échoue",
        "text": [
          "Un attaquant fabrique un certificat pour bank.example avec sa propre clé et le signe avec sa propre CA.",
          "Cet émetteur n'est dans aucun magasin de confiance : la chaîne n'atteint jamais une <b>racine de confiance</b>. Le navigateur s'arrête sur un avertissement plein écran."
        ],
        "subs": {
          "browser": "connexion bloquée"
        },
        "metrics": [
          {
            "label": "Chaîne vers la racine",
            "value": "aucune"
          }
        ],
        "flows": [
          "faux cert",
          "introuvable"
        ],
        "callout": "Votre connexion n'est pas privée"
      }
    ],
    "quiz": [
      {
        "q": "Pourquoi le certificat de la CA racine ne peut-il pas simplement être envoyé par le serveur, comme l'intermédiaire ?",
        "options": [
          "Il est trop gros à envoyer",
          "Tout ce qu'envoie le serveur pourrait venir d'un attaquant ; l'ancre doit déjà être sur votre appareil",
          "Les racines sont secrètes",
          "Les navigateurs ne gèrent pas trois certificats"
        ],
        "why": "La confiance doit partir d'un endroit que l'attaquant ne peut pas toucher. Le magasin de confiance est livré avec l'OS ou le navigateur, donc la chaîne se termine sur une clé que vous avez déjà."
      },
      {
        "q": "Vous ouvrez bank.example et recevez un certificat valide et non expiré pour shop.example, qui remonte à une racine de confiance. Que fait le navigateur ?",
        "options": [
          "Il l'accepte : la chaîne et les signatures sont valides",
          "Il le rejette : le nom dans le certificat doit correspondre au site",
          "Il l'accepte si les deux sites utilisent la même CA",
          "Il demande en ligne à la CA racine de s'en porter garante"
        ],
        "why": "Un vrai certificat pour un autre site ne prouve rien sur celui-ci. Le navigateur vérifie le nom en plus des signatures, des dates et de la révocation ; un seul échec casse la connexion."
      }
    ]
  },
  "tls13-handshake": {
    "title": "Le handshake TLS 1.3",
    "summary": "Un navigateur ouvre shop.example : des key shares dans les deux premiers messages, un certificat et une signature, et la première requête part après un seul aller-retour.",
    "nodes": {
      "browser": {
        "label": "Navigateur",
        "sub": "ouvre shop.example"
      },
      "server": {
        "label": "Serveur web",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Même secret",
        "sub": "X25519 → HKDF → clés",
        "tag": "des deux côtés"
      },
      "cert": {
        "label": "Certificat",
        "sub": "shop.example, signé par une CA"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "Le ClientHello apporte un key share",
        "text": [
          "Le navigateur ouvre shop.example, à 50 ms. Son premier message liste les chiffrements qu'il accepte et contient déjà un <b>key share</b> X25519 : un point public de 32 octets.",
          "Il parie que le serveur choisira X25519, donc aucun aller-retour supplémentaire n'est nécessaire."
        ],
        "metrics": [
          {
            "label": "Aller-retour",
            "value": "50 ms"
          }
        ],
        "flows": [
          "hello + share"
        ]
      },
      {
        "title": "ServerHello : les deux partagent un secret",
        "text": [
          "Le serveur choisit AES-128-GCM, répond avec son propre key share, et les deux côtés calculent le même secret ECDHE.",
          "HKDF le transforme en <b>clés de handshake</b>. Tout ce qui suit le ServerHello est chiffré."
        ],
        "flows": [
          "share",
          null,
          null
        ]
      },
      {
        "title": "Le serveur prouve son identité",
        "text": [
          "Dans le même envoi, le serveur transmet son certificat et le <b>CertificateVerify</b> : une signature sur tout le handshake jusque-là, faite avec la clé privée du certificat.",
          "Un MAC Finished scelle la transcription."
        ],
        "labels": {
          "s-c": "chiffré"
        },
        "flows": [
          "cert",
          "cert + sig + Finished"
        ]
      },
      {
        "title": "Un aller-retour, puis la requête",
        "text": [
          "Le navigateur vérifie la chaîne de certificats et la signature, puis envoie son propre Finished avec la première requête HTTP.",
          "Les données circulent après un seul <b>aller-retour</b> (TLS 1.2 en demandait deux)."
        ],
        "takeaway": "Les key shares voyagent dans les deux premiers messages : le handshake coûte un seul aller-retour.",
        "labels": {
          "c-s": "chiffré"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50 ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100 ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "Trafic AEAD, clés jetées",
        "text": [
          "Les pages circulent maintenant sous <b>AEAD</b> (AES-GCM ou ChaCha20-Poly1305) avec des clés de trafic tirées du même secret.",
          "Les secrets ECDHE sont effacés après le handshake : les enregistrements restent sûrs même si la clé du serveur fuit plus tard."
        ],
        "subs": {
          "keys": "secrets ECDHE effacés"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "toujours"
          }
        ],
        "flows": [
          "page",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pourquoi un client TLS 1.3 peut-il envoyer sa première requête HTTP après un seul aller-retour ?",
        "options": [
          "Il saute la vérification du certificat",
          "Il envoie son key share dans le ClientHello, donc les clés existent dès l'arrivée du ServerHello",
          "Il réutilise la clé privée du serveur",
          "Il envoie la requête en clair"
        ],
        "why": "L'échange de clés se greffe sur les messages hello. Après un aller-retour, les deux côtés ont des clés et le serveur a prouvé son identité."
      },
      {
        "q": "Que prouve le CertificateVerify que le certificat seul ne prouve pas ?",
        "options": [
          "Que la CA est de confiance",
          "Que le serveur détient la clé privée du certificat, maintenant, pour ce handshake",
          "Que le site n'est pas malveillant"
        ],
        "why": "N'importe qui peut copier un certificat public. Seul le vrai serveur peut signer la transcription de ce handshake avec la clé privée correspondante."
      }
    ]
  },
  "totp": {
    "title": "Mots de passe à usage unique (TOTP)",
    "summary": "Une app d'authentification et un serveur de connexion calculent le même code à 6 chiffres à partir d'un secret partagé et de l'horloge, sans se parler.",
    "nodes": {
      "phone": {
        "label": "Authenticator",
        "sub": "l'app de votre téléphone"
      },
      "server": {
        "label": "Serveur de connexion",
        "sub": "a le même secret"
      },
      "secret": {
        "label": "Secret partagé",
        "sub": "20 octets aléatoires"
      },
      "clock": {
        "label": "Horloge",
        "sub": "T = ⌊temps unix / 30⌋"
      }
    },
    "edges": {
      "qr": "QR code, une fois",
      "p-s": "code saisi",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Une seule configuration : partager un secret",
        "text": [
          "Quand vous activez la 2FA, le serveur crée un secret aléatoire de 20 octets et l'affiche sous forme de QR code. Votre app le scanne et le stocke.",
          "Les deux côtés détiennent maintenant le même <b>secret partagé</b>. C'est la seule fois où il circule."
        ],
        "metrics": [
          {
            "label": "Secret",
            "value": "20 o"
          }
        ],
        "flows": [
          "secret"
        ]
      },
      {
        "title": "Les deux lisent l'horloge",
        "text": [
          "Chaque côté divise le temps Unix actuel par 30 et laisse tomber le reste. Ce nombre est le <b>pas de temps</b> T.",
          "À 1 765 000 000 s, T = 58 833 333, sur le téléphone comme sur le serveur."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58 833 333 (valable 30 s)"
      },
      {
        "title": "HMAC, puis réduire à 6 chiffres",
        "text": [
          "L'app calcule HMAC-SHA1(secret, T) : 20 octets. La <b>troncature dynamique</b> choisit 4 de ces octets en utilisant le dernier octet comme décalage, en fait un nombre, et garde les 6 derniers chiffres.",
          "Exemple de résultat : 492 039."
        ],
        "subs": {
          "phone": "affiche 492 039"
        },
        "metrics": [
          {
            "label": "Code",
            "value": "492 039"
          },
          {
            "label": "Chiffres",
            "value": "6"
          }
        ]
      },
      {
        "title": "Le serveur vérifie tout seul",
        "text": [
          "Vous tapez 492 039. Le serveur exécute le même HMAC avec sa copie du secret et sa propre horloge, et obtient le même code : connexion OK.",
          "Le téléphone et le serveur ne se sont jamais parlé. Les serveurs acceptent en général un pas d'écart de chaque côté pour la <b>dérive d'horloge</b>."
        ],
        "takeaway": "Même secret + même horloge = même code, sans aucun message entre eux.",
        "subs": {
          "server": "calcule 492 039 · correspond"
        },
        "flows": [
          "492 039"
        ]
      },
      {
        "title": "30 secondes plus tard, le code est mort",
        "text": [
          "T passe à 58 833 334 et l'app affiche un nouveau code. L'ancien ne correspond plus, et un bon serveur refuse d'accepter deux fois le même code.",
          "Un code volé vaut quelques secondes, pas des jours. Mais une fausse page de connexion peut encore le relayer en direct : TOTP ne <b>résiste pas au phishing</b>."
        ],
        "takeaway": "TOTP = HMAC(secret, fenêtre de temps), tronqué à 6 chiffres.",
        "subs": {
          "phone": "affiche 817 254",
          "server": "ancien code rejeté"
        },
        "metrics": [
          {
            "label": "Durée de vie du code",
            "value": "30 s"
          }
        ],
        "flows": [
          "T + 1",
          "ancien code"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'horloge de votre téléphone avance de 4 minutes. Qu'arrive-t-il à vos codes TOTP ?",
        "options": [
          "Rien, les codes ne dépendent que du secret",
          "Ils échouent : le téléphone a 8 pas de temps d'avance sur le serveur",
          "Ils marchent, mais avec 5 chiffres"
        ],
        "why": "Le pas de temps fait partie de l'entrée du HMAC. Les serveurs tolèrent environ un pas (30 s) de dérive, pas huit."
      },
      {
        "q": "Un attaquant copie la base du serveur, y compris le secret TOTP de chaque utilisateur. Que peut-il faire ?",
        "options": [
          "Rien : les codes changent toutes les 30 s",
          "Générer des codes valides pour n'importe quel utilisateur, à tout moment",
          "Seulement lire d'anciens codes"
        ],
        "why": "Le secret plus l'horloge, c'est tout ce qu'il faut. Contrairement aux hashes de mots de passe, les secrets TOTP doivent être stockés sous une forme que le serveur peut utiliser : ils exigent une protection forte."
      }
    ]
  }
});
