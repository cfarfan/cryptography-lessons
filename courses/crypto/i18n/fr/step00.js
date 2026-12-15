// Français: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Cadenas, empreinte, sceau",
    "summary": "Ana envoie à Ben une facture de 500 $ par le Wi-Fi d'un café. Eve la lit, Mallory la modifie, et chaque outil crypto arrête une attaque différente.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "facture : 500 $"
      },
      "wifi": {
        "label": "Wi-Fi du café",
        "sub": "ouvert à tous",
        "tag": "réseau"
      },
      "ben": {
        "label": "Ben",
        "sub": "paie les factures"
      },
      "eve": {
        "label": "Eve",
        "sub": "lit le trafic",
        "tag": "attaquant"
      },
      "mal": {
        "label": "Mallory",
        "sub": "modifie le trafic",
        "tag": "attaquant"
      },
      "tools": {
        "label": "Boîte à outils",
        "sub": "(vide)"
      }
    },
    "edges": {
      "a-w": "facture",
      "w-b": "facture",
      "w-e": "copie",
      "m-w": "modif"
    },
    "steps": [
      {
        "title": "Une facture traverse un réseau ouvert",
        "text": [
          "Ana envoie une facture à Ben : payer 500 $ sur son compte bancaire. Elle passe par le Wi-Fi du café, où n'importe qui à proximité peut voir ou modifier les paquets.",
          "La cryptographie fait quelques <b>promesses</b> distinctes. Voyons quelle attaque chacune arrête."
        ],
        "metrics": [
          {
            "label": "Facture",
            "value": "500 $"
          }
        ],
        "flows": [
          "500 $",
          "500 $"
        ]
      },
      {
        "title": "Eve lit tout",
        "text": [
          "Eve se contente d'écouter. Elle copie la facture et connaît maintenant le compte bancaire d'Ana et ses clients.",
          "La promesse rompue est la <b>confidentialité</b> : seuls Ana et Ben devraient pouvoir la lire."
        ],
        "metrics": [
          {
            "label": "Confidentialité",
            "value": "rompue"
          }
        ],
        "flows": [
          "500 $",
          "copie"
        ],
        "callout": "Payez 500 $ sur l'IBAN DE89 3704…"
      },
      {
        "title": "Mallory change le montant",
        "text": [
          "Mallory est pire : elle se place au milieu et réécrit 500 $ en 5 000 $, avec son propre numéro de compte.",
          "Ben ne peut pas le voir. La promesse rompue est l'<b>intégrité</b> : le message arrive exactement tel qu'il a été envoyé."
        ],
        "metrics": [
          {
            "label": "Intégrité",
            "value": "rompue"
          },
          {
            "label": "Ben paie",
            "value": "5 000 $"
          }
        ],
        "flows": [
          "500 $",
          "modif",
          "5 000 $"
        ]
      },
      {
        "title": "Le cadenas : le chiffrement",
        "text": [
          "Ana et Ben partagent une clé secrète. Ana brouille la facture avec : c'est le <b>chiffrement</b>. Eve ne copie plus que du bruit.",
          "Attention : un cadenas cache le contenu, mais à lui seul il ne prouve pas que personne n'y a touché."
        ],
        "subs": {
          "ana": "chiffre avec la clé",
          "eve": "ne voit que du bruit",
          "tools": "cadenas : secret"
        },
        "metrics": [
          {
            "label": "Confidentialité",
            "value": "tenue"
          }
        ],
        "flows": [
          "9f3a…",
          "9f3a…"
        ],
        "callout": "9f3a 1c77 e0b2 … (bruit)"
      },
      {
        "title": "L'empreinte : un hash",
        "text": [
          "Ana joint un <b>hash</b> de la facture, une courte empreinte. Toute modification de la facture le change.",
          "Mais tout le monde peut calculer un hash. Mallory modifie le montant, calcule une nouvelle empreinte, et la vérification de Ben passe toujours."
        ],
        "subs": {
          "tools": "cadenas : secret · hash : changements"
        },
        "metrics": [
          {
            "label": "Erreur accidentelle",
            "value": "détectée"
          },
          {
            "label": "Mallory",
            "value": "pas arrêtée"
          }
        ],
        "flows": [
          "5 000 $ + nouveau hash",
          "vérif OK"
        ]
      },
      {
        "title": "Le sceau : un MAC ou une signature",
        "text": [
          "Un sceau est une empreinte que seul le détenteur de la clé peut produire. Un <b>MAC</b> mêle la clé partagée au tag ; une signature numérique utilise la clé privée d'Ana.",
          "Mallory ne peut pas recalculer le sceau pour 5 000 $, donc Ben rejette la modification."
        ],
        "takeaway": "Seul un sceau à clé arrête un attaquant capable de modifier et de recalculer.",
        "subs": {
          "ben": "rejette le faux sceau",
          "mal": "modifs rejetées",
          "tools": "cadenas : secret · hash : changements · sceau : expéditeur"
        },
        "metrics": [
          {
            "label": "Intégrité",
            "value": "tenue"
          },
          {
            "label": "Authenticité",
            "value": "tenue"
          }
        ],
        "flows": [
          "5 000 $, ancien sceau",
          "sceau invalide"
        ]
      },
      {
        "title": "Chaque outil tient une promesse",
        "text": [
          "Les vrais systèmes comme HTTPS combinent les trois : chiffrer pour le secret, sceller pour l'intégrité et l'origine.",
          "Quand vous choisissez un outil, demandez-vous d'abord <b>quelle promesse</b> il vous faut. La plupart des bugs crypto viennent d'un cadenas utilisé là où il fallait un sceau, ou l'inverse."
        ],
        "takeaway": "Le cadenas cache, l'empreinte détecte les changements, le sceau prouve l'expéditeur.",
        "subs": {
          "ben": "paie 500 $"
        },
        "metrics": [
          {
            "label": "Secret",
            "value": "cadenas"
          },
          {
            "label": "Intégrité",
            "value": "sceau"
          },
          {
            "label": "Origine",
            "value": "sceau"
          }
        ],
        "flows": [
          "chiffré + scellé",
          "500 $"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une entreprise chiffre ses sauvegardes mais n'ajoute jamais de MAC ni de signature. Quelle attaque n'est PAS empêchée ?",
        "options": [
          "Quelqu'un qui lit les fichiers de sauvegarde",
          "Quelqu'un qui modifie les sauvegardes en silence",
          "Quelqu'un qui devine le contenu à partir du chiffré"
        ],
        "why": "Le chiffrement apporte le secret. Détecter les modifications exige une protection d'intégrité : un MAC, une signature ou un chiffrement authentifié."
      },
      {
        "q": "Une page de téléchargement affiche un hash SHA-256 à côté du fichier, les deux servis par le même serveur piraté. Que prouve le hash ?",
        "options": [
          "Que le fichier est l'original",
          "Rien d'utile : l'attaquant peut remplacer les deux",
          "Que le serveur est authentique"
        ],
        "why": "Un hash n'a pas de clé : qui peut modifier le fichier peut aussi publier un hash correspondant. Prouver l'origine exige un sceau : un MAC ou une signature."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Clé secrète, design public",
    "summary": "Un attaquant a toute la spécification d'AES et le chiffré ; seule la clé de 128 bits lui manque, et essayer toutes les clés prendrait environ 10¹⁹ ans.",
    "nodes": {
      "design": {
        "label": "Design d'AES",
        "sub": "publié, relu",
        "tag": "public"
      },
      "key": {
        "label": "Clé secrète",
        "sub": "128 bits aléatoires",
        "tag": "secret"
      },
      "enc": {
        "label": "Chiffrer",
        "sub": "AES-128",
        "tag": "chiffrement"
      },
      "ct": {
        "label": "Chiffré",
        "sub": "visible sur le réseau"
      },
      "atk": {
        "label": "Attaquant",
        "sub": "connaît AES, pas la clé",
        "tag": "attaquant"
      },
      "rig": {
        "label": "Machine de cassage",
        "sub": "10¹² clés / seconde",
        "tag": "attaquant"
      }
    },
    "edges": {
      "d-e": "algorithme",
      "k-e": "clé",
      "e-c": "chiffré",
      "d-a": "lit la spec",
      "r-c": "essaie une clé"
    },
    "steps": [
      {
        "title": "Deux entrées : le design et la clé",
        "text": [
          "Un chiffrement comme AES a deux parties : l'algorithme, qui est public, et une clé, que vous seul connaissez.",
          "<b>Principe de Kerckhoffs</b> : un système doit rester sûr même si tout, sauf la clé, est public."
        ],
        "metrics": [
          {
            "label": "Public",
            "value": "algorithme"
          },
          {
            "label": "Secret",
            "value": "la clé seule"
          }
        ],
        "flows": [
          "AES",
          "clé",
          "9f3a…"
        ]
      },
      {
        "title": "Supposez que l'attaquant connaît le design",
        "text": [
          "L'attaquant lit la spec d'AES, télécharge du code open source et capture le chiffré. Aucun problème.",
          "Cacher l'algorithme à la place, la <b>sécurité par l'obscurité</b>, échoue dès que quelqu'un le décortique par rétro-ingénierie, et un design secret n'est jamais relu publiquement."
        ],
        "flows": [
          "spec"
        ],
        "callout": "J'ai la spec, le code et le chiffré. Pas la clé."
      },
      {
        "title": "Il ne reste qu'à deviner la clé",
        "text": [
          "Sans faille dans AES, la seule attaque est la <b>force brute</b> : essayer les clés une à une jusqu'à ce que le chiffré se déchiffre en quelque chose de sensé.",
          "Cette machine essaie mille milliards (10¹²) de clés par seconde."
        ],
        "metrics": [
          {
            "label": "Clés possibles",
            "value": "2¹²⁸ ≈ 3,4×10³⁸"
          },
          {
            "label": "Vitesse",
            "value": "10¹² / s"
          }
        ],
        "flows": [
          "clé n° 1",
          "clé n° 2",
          "clé n° 3"
        ]
      },
      {
        "title": "10¹⁹ ans",
        "text": [
          "3,4×10³⁸ clés à 10¹² par seconde, cela fait environ 3,4×10²⁶ secondes : à peu près <b>10¹⁹ ans</b> pour toutes les essayer.",
          "L'univers a environ 1,4×10¹⁰ ans. Un milliard de ces machines auraient encore besoin de dix milliards d'années."
        ],
        "takeaway": "Une clé de 128 bits ne se casse pas par force brute. Les attaquants cherchent d'autres faiblesses.",
        "metrics": [
          {
            "label": "Temps pour tout essayer",
            "value": "≈ 10¹⁹ ans"
          },
          {
            "label": "Âge de l'univers",
            "value": "1,4×10¹⁰ ans"
          }
        ],
        "flows": [
          "cherche encore"
        ]
      },
      {
        "title": "Une clé de 40 bits tombe en une seconde",
        "text": [
          "Dans les années 1990, les règles d'export américaines limitaient certains produits à des clés de 40 bits : la crypto dite <b>export-grade</b>.",
          "2⁴⁰ fait environ 1,1×10¹² clés : cette même machine les essaie toutes en une seconde environ."
        ],
        "subs": {
          "key": "40 bits (export grade)"
        },
        "metrics": [
          {
            "label": "Clés possibles",
            "value": "2⁴⁰ ≈ 1,1×10¹²"
          },
          {
            "label": "Temps pour tout essayer",
            "value": "≈ 1 seconde"
          }
        ],
        "flows": [
          "trouvée"
        ]
      },
      {
        "title": "Chaque bit double le travail",
        "text": [
          "Passer de 40 à 128 bits ne rend pas l'attaque 3 fois plus dure : 2⁸⁸ fois plus dure, car chaque bit en plus <b>double</b> le nombre de clés.",
          "Alors gardez le design public, la clé secrète, et la clé longue."
        ],
        "takeaway": "Algorithme public, clé secrète, clé longue.",
        "subs": {
          "key": "128 bits aléatoires"
        },
        "metrics": [
          {
            "label": "40 → 128 bits",
            "value": "2⁸⁸ × plus de travail"
          }
        ],
        "flows": [
          "clé de 128 bits",
          "9f3a…"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DES utilise des clés de 56 bits. À 10¹² clés par seconde, combien de temps faut-il à peu près pour toutes les essayer ?",
        "options": [
          "Environ 20 heures",
          "Environ 2 000 ans",
          "Environ 10¹⁹ ans",
          "Environ une seconde"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ clés ÷ 10¹² par seconde ≈ 72 000 secondes, soit environ 20 heures. C'est pourquoi DES a été abandonné."
      },
      {
        "q": "Un éditeur affirme : « Notre chiffrement est propriétaire et secret, donc plus sûr qu'AES. » Quelle est la meilleure réponse ?",
        "options": [
          "D'accord : on ne peut pas attaquer ce qu'on ne voit pas",
          "Un design secret finit par fuiter et n'a jamais été relu publiquement ; seule la clé doit être secrète",
          "Seulement si sa clé dépasse 128 bits"
        ],
        "why": "Principe de Kerckhoffs : supposez que l'attaquant connaît l'algorithme. Les chiffrements publics et bien étudiés inspirent confiance justement parce que de nombreux experts ont échoué à les casser."
      }
    ]
  }
});
