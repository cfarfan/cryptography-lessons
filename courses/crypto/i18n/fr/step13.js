// Français: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Ce que casse un ordinateur quantique",
    "summary": "Du trafic enregistré en 2025 pourrait être ouvert des années plus tard : l'algorithme de Shor casse l'échange de clés, alors que Grover égratigne à peine AES-256.",
    "nodes": {
      "conn": {
        "label": "Session TLS",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Enregistreur",
        "sub": "stocke le trafic chiffré",
        "tag": "attaquant"
      },
      "qc": {
        "label": "Ordinateur quantique",
        "sub": "grand, à correction d'erreurs",
        "tag": "futur"
      },
      "kx": {
        "label": "Échange X25519",
        "sub": "RSA et ECC de même",
        "tag": "clé publique"
      },
      "aes": {
        "label": "AES-256",
        "sub": "chiffrement symétrique",
        "tag": "symétrique"
      },
      "plain": {
        "label": "Texte clair",
        "sub": "e-mails, dossiers, chats"
      }
    },
    "edges": {
      "c-e": "copie",
      "e-q": "enregistrement",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "clé de session"
    },
    "steps": [
      {
        "title": "Sûr aujourd'hui",
        "text": [
          "La session TLS du portail d'un hôpital utilise X25519 pour établir une clé et AES-256-GCM pour les données.",
          "Casser l'un ou l'autre sur un ordinateur normal demande environ 2¹²⁸ étapes ou plus : bien au-delà de tout attaquant <b>classique</b>."
        ],
        "metrics": [
          {
            "label": "Attaque classique",
            "value": "≥ 2¹²⁸ étapes"
          }
        ]
      },
      {
        "title": "Récolter maintenant",
        "text": [
          "Un attaquant ne peut pas lire le trafic, alors il se contente de l'enregistrer. Le stockage est bon marché et patient.",
          "C'est le <b>harvest now, decrypt later</b> (récolter maintenant, déchiffrer plus tard) : l'enregistrement de 2025 attend un meilleur outil."
        ],
        "subs": {
          "eve": "enregistré en 2025"
        },
        "flows": [
          "chiffré"
        ]
      },
      {
        "title": "Shor casse l'échange de clés",
        "text": [
          "Un grand ordinateur quantique exécutant l'<b>algorithme de Shor</b> résout efficacement la factorisation et les logarithmes discrets, y compris sur courbes elliptiques.",
          "RSA, X25519, ECDSA : tous les schémas à clé publique vus jusqu'ici dans ce cours tombent. L'échange de clés enregistré livre son secret."
        ],
        "subs": {
          "kx": "cassé par Shor"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "cassés"
          }
        ],
        "flows": [
          "enregistrement",
          "Shor"
        ]
      },
      {
        "title": "Grover ne fait que diviser AES par deux",
        "text": [
          "L'<b>algorithme de Grover</b> accélère la recherche par force brute, mais seulement d'une racine carrée. Une clé de 256 bits demande encore environ 2¹²⁸ étapes quantiques.",
          "AES-256 et SHA-256 restent sûrs. AES-128 tombe à 2⁶⁴ sur le papier, une raison de préférer les clés de 256 bits."
        ],
        "takeaway": "Le quantique casse les maths à clé publique ; la crypto symétrique n'a besoin que de clés plus grandes.",
        "subs": {
          "aes": "encore ~2¹²⁸ étapes"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "cassés"
          },
          {
            "label": "AES-256",
            "value": "~2¹²⁸ restants"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Déchiffrer plus tard",
        "text": [
          "Qu'AES soit solide n'aide pas : la clé AES est sortie de l'échange cassé, donc l'attaquant n'a qu'à la dériver pour lire le trafic de 2025.",
          "Les données qui doivent rester secrètes plus de 10 ans sont en danger <b>dès aujourd'hui</b> : l'échange de clés doit passer au post-quantique en premier."
        ],
        "takeaway": "Un trafic enregistré n'est pas plus sûr que son échange de clés. Corrigez d'abord l'échange de clés.",
        "subs": {
          "plain": "trafic de 2025, lisible"
        },
        "flows": [
          "clé AES"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Lequel de ces éléments un grand ordinateur quantique menace-t-il le plus ?",
        "options": [
          "Le chiffrement de fichiers AES-256",
          "Les hashes SHA-256",
          "Un échange de clés ECDH enregistré l'an dernier",
          "Un mot de passe aléatoire de 30 caractères"
        ],
        "why": "L'algorithme de Shor casse purement et simplement les maths des courbes elliptiques et de RSA. Grover ne fait que prendre la racine carrée de la force brute, donc les clés symétriques et les hashes de 256 bits gardent une large marge."
      },
      {
        "q": "Les ordinateurs quantiques assez grands pour exécuter Shor n'existent pas encore. Pourquoi passer dès maintenant à un échange de clés post-quantique ?",
        "options": [
          "Parce qu'AES cassera en premier",
          "Parce que le trafic enregistré aujourd'hui pourra être déchiffré dès qu'ils existeront",
          "Parce que les ordinateurs classiques peuvent déjà exécuter Shor"
        ],
        "why": "Récolter maintenant, déchiffrer plus tard : tout ce qui doit rester secret au-delà de l'arrivée d'une telle machine est déjà exposé s'il a été enregistré."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM et échange de clés hybride",
    "summary": "Les navigateurs envoient désormais un share X25519 et une clé ML-KEM-768 dans le même ClientHello : un attaquant devrait casser les deux.",
    "nodes": {
      "browser": {
        "label": "Navigateur",
        "sub": "ClientHello"
      },
      "server": {
        "label": "Serveur web",
        "sub": "ServerHello"
      },
      "kem": {
        "label": "ML-KEM-768",
        "sub": "KEM à base de réseaux",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Combiner",
        "sub": "les deux secrets → HKDF",
        "tag": "hybride"
      }
    },
    "edges": {
      "c-s": "clé d'encaps.",
      "s-c": "chiffré"
    },
    "steps": [
      {
        "title": "Un nouveau standard : ML-KEM",
        "text": [
          "En août 2024, le NIST a publié FIPS 203 : <b>ML-KEM</b>, un échange de clés fondé sur des problèmes de réseaux euclidiens qu'aucun algorithme quantique connu ne résout efficacement.",
          "ML-KEM-768, la taille intermédiaire, est celle qu'utilisent les navigateurs."
        ],
        "metrics": [
          {
            "label": "Standard",
            "value": "FIPS 203"
          },
          {
            "label": "Année",
            "value": "2024"
          }
        ]
      },
      {
        "title": "Comment marche un KEM",
        "text": [
          "Le navigateur envoie une clé d'encapsulation. Le serveur choisit un secret aléatoire et l'enferme dans un chiffré avec cette clé ; seul le navigateur peut l'ouvrir.",
          "C'est un <b>mécanisme d'encapsulation de clé</b> (KEM) : les deux finissent avec le même secret de 32 octets."
        ],
        "subs": {
          "browser": "désencapsule → 32 o",
          "server": "encapsule → 32 o"
        },
        "flows": [
          "clé",
          "chiffré"
        ]
      },
      {
        "title": "Le prix : la taille",
        "text": [
          "Une clé d'encapsulation ML-KEM-768 fait 1 184 octets et le chiffré 1 088. X25519 envoie 32 octets dans chaque sens.",
          "Le handshake grossit de plus de 2 Ko, et le ClientHello peut ne plus tenir dans un seul paquet. Le calcul est rapide ; le coût, c'est la <b>bande passante</b>."
        ],
        "labels": {
          "c-s": "1 184 o",
          "s-c": "1 088 o"
        },
        "metrics": [
          {
            "label": "Clé ML-KEM",
            "value": "1 184 o"
          },
          {
            "label": "Chiffré",
            "value": "1 088 o"
          },
          {
            "label": "X25519",
            "value": "32 o"
          }
        ],
        "flows": [
          "1 184 o",
          "1 088 o"
        ]
      },
      {
        "title": "Hybride : envoyer les deux",
        "text": [
          "Les navigateurs utilisent <b>X25519MLKEM768</b> : un seul key share contenant à la fois une clé ML-KEM et un point X25519 (1 216 octets), auquel on répond avec 1 120.",
          "Chaque côté obtient deux secrets et les passe tous deux dans HKDF."
        ],
        "labels": {
          "c-s": "1 216 o",
          "s-c": "1 120 o"
        },
        "flows": [
          "ML-KEM + X25519",
          "chiffré + X25519",
          null,
          null
        ]
      },
      {
        "title": "Casser les deux, ou rien",
        "text": [
          "Un ordinateur quantique casse X25519 mais pas ML-KEM. Une faille surprise dans le jeune ML-KEM laisse X25519 debout.",
          "La clé de session reste sûre à moins que les <b>deux</b> tombent. Les grands navigateurs l'ont activé par défaut à partir de 2024."
        ],
        "takeaway": "Échange de clés hybride : de nouvelles maths pour l'avenir, des maths éprouvées comme filet de sécurité.",
        "subs": {
          "comb": "sûr sauf si les deux cassent"
        },
        "metrics": [
          {
            "label": "Attaquant quantique",
            "value": "bloqué"
          },
          {
            "label": "Faille ML-KEM",
            "value": "couverte"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pourquoi les navigateurs combinent-ils X25519 et ML-KEM au lieu de passer à ML-KEM seul ?",
        "options": [
          "ML-KEM est trop lent à calculer",
          "Si ML-KEM s'avère avoir une faille, X25519 protège encore la session",
          "X25519 résiste au quantique",
          "TLS exige deux échanges de clés"
        ],
        "why": "Hybride veut dire qu'un attaquant doit casser les deux. X25519 est bien étudié face aux attaques classiques ; ML-KEM couvre l'attaque quantique."
      },
      {
        "q": "De combien, environ, le key share client hybride est-il plus gros que X25519 seul ?",
        "options": [
          "Environ 2×",
          "Environ 10×",
          "Environ 38×",
          "Même taille"
        ],
        "why": "La clé d'encapsulation ML-KEM-768 fait à elle seule 1 184 octets ; ajoutez le point X25519 de 32 octets et le share fait 1 216 octets : 38 fois les 32 octets de X25519 seul."
      }
    ]
  }
});
