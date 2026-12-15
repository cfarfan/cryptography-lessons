// Français: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Des points sur une courbe",
    "summary": "Une clé privée est un nombre k et la clé publique est le point k·G : facile à calculer, pratiquement impossible à défaire, et environ 12 fois plus petite qu'une clé RSA de même force.",
    "nodes": {
      "k": {
        "label": "Clé privée k",
        "sub": "jouet : k = 7",
        "tag": "secret"
      },
      "g": {
        "label": "Point de base G",
        "sub": "jouet : (15, 13)",
        "tag": "public"
      },
      "mul": {
        "label": "Multiplier k·G",
        "sub": "ajouter G à lui-même k fois",
        "tag": "maths"
      },
      "pub": {
        "label": "Clé publique P",
        "sub": "jouet : 7·G = (10, 15)",
        "tag": "public"
      },
      "eve": {
        "label": "Attaquant",
        "sub": "connaît G et P",
        "tag": "attaquant"
      },
      "curve": {
        "label": "Courbe jouet",
        "sub": "y² = x³ + 7, mod 17 · 18 points"
      },
      "rsa": {
        "label": "Clé RSA-3072",
        "sub": "module : 384 octets",
        "tag": "même force"
      }
    },
    "edges": {
      "k-m": "k",
      "g-m": "G",
      "m-p": "k·G",
      "p-e": "P",
      "e-k": "k = ?"
    },
    "steps": [
      {
        "title": "Une courbe est un ensemble de points",
        "text": [
          "Une <b>courbe elliptique</b>, c'est l'ensemble des points (x, y) qui vérifient une équation comme y² = x³ + 7, tous les calculs étant faits modulo un nombre premier.",
          "Notre courbe jouet utilise le premier 17 et n'a que 18 points. Tout le monde s'accorde sur un point de départ public, G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Premier jouet",
            "value": "17"
          },
          {
            "label": "Points",
            "value": "18"
          }
        ]
      },
      {
        "title": "Clé publique = k fois G",
        "text": [
          "On peut additionner deux points pour obtenir un troisième point de la courbe. Ajouter G à lui-même k fois s'écrit k·G.",
          "Votre <b>clé privée</b> n'est que le nombre k. Votre clé publique est le point P = k·G. Avec le k jouet = 7, P = (10, 15)."
        ],
        "takeaway": "Clé privée : un nombre. Clé publique : un point.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Rapide : double-and-add",
        "text": [
          "Les vraies clés sont des nombres de 256 bits, environ 10⁷⁷. Ajouter G autant de fois ne finirait jamais.",
          "Le <b>double-and-add</b> double G encore et encore (2G, 4G, 8G…) et additionne ceux qui correspondent aux bits de k. Cela fait environ 256 doublements plus environ 128 additions (≈ 384 opérations sur les points) : bien moins d'une milliseconde."
        ],
        "subs": {
          "k": "un nombre de 256 bits",
          "g": "fixé par la courbe",
          "mul": "~256 doublements + additions",
          "pub": "un point (x, y)"
        },
        "metrics": [
          {
            "label": "Opérations de points",
            "value": "~384"
          },
          {
            "label": "Temps",
            "value": "< 1 ms"
          }
        ],
        "flows": [
          "k de 256 bits",
          "P"
        ],
        "callout": "jouet : 7 = 4 + 2 + 1, donc 7·G = 4G + 2G + G"
      },
      {
        "title": "Difficile : revenir de P à k",
        "text": [
          "Un attaquant voit G et P et veut k. C'est le problème du <b>logarithme discret sur courbe elliptique</b>.",
          "Les points sautent partout sur la courbe sans motif, donc aucun raccourci. La meilleure attaque connue demande environ 2¹²⁸ étapes sur une courbe de 256 bits."
        ],
        "takeaway": "k → P est rapide ; P → k est hors de portée. Tout repose sur cet écart.",
        "metrics": [
          {
            "label": "Aller",
            "value": "< 1 ms"
          },
          {
            "label": "Retour",
            "value": "~2¹²⁸ étapes"
          }
        ],
        "flows": [
          "P",
          "k ?"
        ]
      },
      {
        "title": "Même force, clés bien plus petites",
        "text": [
          "Une courbe de 256 bits donne environ <b>128 bits de sécurité</b>, à peu près autant que RSA avec un module de 3072 bits.",
          "La clé publique de courbe tient dans environ 32 octets ; le module RSA en demande 384. Des clés plus petites, ce sont des handshakes et des certificats plus petits."
        ],
        "takeaway": "ECC : la sécurité de RSA avec des clés environ dix fois plus petites.",
        "subs": {
          "pub": "environ 32 octets"
        },
        "metrics": [
          {
            "label": "Clé de courbe",
            "value": "32 o"
          },
          {
            "label": "RSA-3072",
            "value": "384 o"
          },
          {
            "label": "Sécurité",
            "value": "~128 bits"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vous connaissez G et la clé publique de quelqu'un, P = k·G. Pourquoi ne pouvez-vous pas trouver k en ajoutant G à lui-même jusqu'à atteindre P ?",
        "options": [
          "L'addition de points est une opération secrète",
          "k est de l'ordre de 2²⁵⁶, il faudrait bien trop d'additions",
          "P est chiffré avec AES",
          "La courbe change tous les jours"
        ],
        "why": "La courbe et G sont publics. La seule protection est la taille : aller de G à P pas à pas prend à peu près autant d'étapes que k, et les attaques plus malignes en demandent encore environ 2¹²⁸."
      },
      {
        "q": "Un petit capteur a besoin d'environ 128 bits de sécurité et a peu de place pour les clés. Quelle clé publique est la plus petite ?",
        "options": [
          "RSA-3072, 384 octets",
          "RSA-2048, 256 octets",
          "Une clé de courbe de 256 bits, environ 32 octets"
        ],
        "why": "Une courbe de 256 bits donne ~128 bits de sécurité en environ 32 octets. RSA-2048 est non seulement plus gros mais plus faible (~112 bits)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH et X25519",
    "summary": "Deux téléphones échangent des points publics de 32 octets au grand jour et chacun les multiplie par son propre secret : tous deux tombent sur le même point, ce qu'Eve, qui écoute, ne peut pas faire.",
    "nodes": {
      "alice": {
        "label": "Téléphone d'Ana",
        "sub": "secret a"
      },
      "bob": {
        "label": "Téléphone de Ben",
        "sub": "secret b"
      },
      "eve": {
        "label": "Eve",
        "sub": "voit G, A et B",
        "tag": "attaquant"
      },
      "sa": {
        "label": "a·B",
        "sub": "jouet : 3·(5G) = 15G",
        "tag": "Ana obtient"
      },
      "sb": {
        "label": "b·A",
        "sub": "jouet : 5·(3G) = 15G",
        "tag": "Ben obtient"
      },
      "keys": {
        "label": "Clés de session",
        "sub": "HKDF(secret) → clés AES",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "copie",
      "b-e": "copie"
    },
    "steps": [
      {
        "title": "Chaque côté choisit un nombre secret",
        "text": [
          "Ana et Ben veulent une clé commune, mais chaque message entre eux traverse l'internet ouvert.",
          "Chacun choisit un secret aléatoire (a, b) et calcule un point public : A = a·G, B = b·G. Avec <b>X25519</b>, chaque clé publique fait 32 octets. Jouet : a = 3, b = 5."
        ],
        "subs": {
          "alice": "secret a · jouet a = 3",
          "bob": "secret b · jouet b = 5"
        },
        "metrics": [
          {
            "label": "Clé publique",
            "value": "32 o"
          },
          {
            "label": "Secret",
            "value": "32 o"
          }
        ]
      },
      {
        "title": "Échanger les points publics au grand jour",
        "text": [
          "Ils s'envoient A et B. Rien de secret ne circule.",
          "TLS 1.3 transporte A dans le ClientHello et B dans le ServerHello sous forme de <b>key share</b> ; Signal fait de même avec les prekeys."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Les deux tombent sur le même point",
        "text": [
          "Ana multiplie le point de Ben par son secret : a·B. Ben fait b·A. Les deux valent a·b·G, le <b>secret commun</b>.",
          "Jouet : 3·(5G) = 5·(3G) = 15G. L'ordre n'a pas d'importance."
        ],
        "takeaway": "a·(b·G) = b·(a·G) : le même secret, jamais envoyé.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve est bloquée",
        "text": [
          "Eve a copié G, A et B. Pour obtenir a·b·G, il lui faut a ou b, donc résoudre le log discret de la courbe.",
          "Additionner A et B donne (a + b)·G, ce qui ne sert à rien. Cet écart, c'est le <b>problème de Diffie–Hellman</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, pas 15G. Ni a, ni b."
      },
      {
        "title": "Passer le secret dans une KDF",
        "text": [
          "Une coordonnée de courbe n'est pas faite d'octets uniformément aléatoires : elle ne devient jamais directement une clé.",
          "Chaque côté la fait passer dans une <b>KDF</b> comme HKDF, mêlée à la transcription du handshake, pour obtenir des clés AES. Les deux obtiennent des clés identiques."
        ],
        "metrics": [
          {
            "label": "Secret commun",
            "value": "32 o"
          },
          {
            "label": "Clés",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32 o",
          "32 o"
        ]
      },
      {
        "title": "Jeter a et b",
        "text": [
          "Après le handshake, les deux téléphones effacent a et b. À la session suivante, de nouveaux.",
          "Même si une clé de long terme fuit plus tard, le trafic enregistré reste verrouillé : c'est la <b>forward secrecy</b>."
        ],
        "takeaway": "Des secrets de courbe neufs à chaque session, un point commun, une KDF par-dessus.",
        "subs": {
          "alice": "a effacé",
          "bob": "b effacé"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "oui"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une attaquante enregistre un handshake X25519 aujourd'hui et vole la clé du certificat du serveur l'an prochain. Peut-elle déchiffrer l'enregistrement ?",
        "options": [
          "Oui, la clé du certificat déchiffre la session",
          "Non, le secret de session venait de a et b à usage unique, qui ont été effacés",
          "Oui, mais seulement si la session utilisait AES-128"
        ],
        "why": "Avec l'ECDH éphémère, la clé du certificat ne fait que signer ; la clé de session venait de a et b, qui n'existent plus. C'est la forward secrecy."
      },
      {
        "q": "Pourquoi Ana et Ben passent-ils le point commun dans HKDF au lieu de l'utiliser directement comme clé AES ?",
        "options": [
          "Pour le raccourcir sur le réseau",
          "Parce qu'une coordonnée de courbe n'est pas faite d'octets uniformément aléatoires, et qu'un secret doit donner plusieurs clés séparées",
          "Pour qu'Eve ne voie pas le point"
        ],
        "why": "Une KDF transforme un secret structuré en clés uniformes et indépendantes (client→serveur, serveur→client, etc.)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES : chiffrer vers une clé publique",
    "summary": "Vous chiffrez un fichier de 2 Mo pour un collègue hors ligne : une paire de clés à usage unique, ECDH avec sa clé publique, une KDF et AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Clé du collègue",
        "sub": "publique B · 32 o",
        "tag": "public"
      },
      "eph": {
        "label": "Paire jetable",
        "sub": "secret e · E = e·G",
        "tag": "éphémère"
      },
      "file": {
        "label": "Votre fichier",
        "sub": "report.pdf · 2 Mo"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "chiffrement + tag",
        "tag": "chiffrement"
      },
      "pkg": {
        "label": "Ce que vous envoyez",
        "sub": "E + chiffré + tag"
      },
      "bob": {
        "label": "Collègue",
        "sub": "secret b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "clé AES",
      "f-a": "texte clair",
      "e-p": "E",
      "a-p": "scellé",
      "p-b": "envoi"
    },
    "steps": [
      {
        "title": "Chiffrer pour quelqu'un hors ligne",
        "text": [
          "Vous devez envoyer un rapport de 2 Mo à un collègue qui dort. Vous n'avez que sa clé publique B.",
          "Il n'existe pas d'opération « chiffrer avec une clé de courbe », donc vous utilisez le <b>chiffrement hybride</b> : la courbe établit une clé, AES chiffre les données."
        ],
        "metrics": [
          {
            "label": "Fichier",
            "value": "2 Mo"
          },
          {
            "label": "Sa clé",
            "value": "32 o"
          }
        ]
      },
      {
        "title": "Créer une paire de clés jetable",
        "text": [
          "Vous générez un secret aléatoire neuf e et son point E = e·G.",
          "Cette paire de <b>clés éphémères</b> n'existe que pour ce fichier ; le collègue n'a besoin ni de répondre ni d'être en ligne."
        ]
      },
      {
        "title": "ECDH avec sa clé publique",
        "text": [
          "Multipliez son point public par votre secret jetable : e·B. C'est de l'ECDH ordinaire, avec simplement un côté hors ligne.",
          "HKDF transforme le point commun en une <b>clé AES</b> de 256 bits."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "AES-GCM chiffre le fichier",
        "text": [
          "AES-256-GCM chiffre le fichier de 2 Mo avec cette clé et ajoute un <b>tag d'authentification</b> de 16 octets, qui casse si un seul octet est modifié.",
          "Le chiffré a la même taille que le fichier."
        ],
        "metrics": [
          {
            "label": "Chiffré",
            "value": "2 Mo"
          },
          {
            "label": "Tag",
            "value": "16 o"
          }
        ],
        "flows": [
          "clé",
          "2 Mo"
        ]
      },
      {
        "title": "Envoyer E avec le chiffré, effacer e",
        "text": [
          "Vous envoyez le point public jetable E, le chiffré et le tag, puis vous effacez e.",
          "Le surcoût est minime : 32 + 16 = 48 octets. E est public, il peut donc voyager en clair comme <b>en-tête</b>."
        ],
        "subs": {
          "eph": "e effacé · E envoyé"
        },
        "metrics": [
          {
            "label": "Surcoût",
            "value": "48 o"
          }
        ],
        "flows": [
          "E",
          "chiffré + tag"
        ]
      },
      {
        "title": "Le collègue reconstruit la même clé",
        "text": [
          "Le collègue calcule b·E. Comme b·(e·G) = e·(b·G), c'est le même point, donc HKDF donne la même clé AES.",
          "GCM vérifie d'abord le tag ; un seul octet inversé et le <b>déchiffrement</b> refuse."
        ],
        "takeaway": "ECIES = ECDH jetable + KDF + AES-GCM. Seul le détenteur de b peut l'ouvrir.",
        "subs": {
          "bob": "b·E → même clé"
        },
        "flows": [
          "paquet"
        ]
      }
    ],
    "quiz": [
      {
        "q": "En ECIES, lequel de ces éléments l'expéditeur doit-il avoir au préalable ?",
        "options": [
          "La clé privée du destinataire",
          "Seulement la clé publique du destinataire",
          "Un mot de passe partagé avec le destinataire",
          "Une connexion active avec le destinataire"
        ],
        "why": "L'expéditeur crée sa propre paire de clés jetable et fait un ECDH avec la clé publique du destinataire. Rien de secret n'est partagé à l'avance."
      },
      {
        "q": "Un outil chiffre 1 000 fichiers pour le même collègue mais réutilise un seul secret éphémère e pour tous. Qu'est-ce qui ne va pas ?",
        "options": [
          "Rien, e n'est jamais envoyé",
          "Chaque fichier a la même clé AES : une clé qui fuit les ouvre tous",
          "Les fichiers grossissent"
        ],
        "why": "Même e et même B donnent le même point commun et la même clé AES (avec un risque de réutilisation de nonce GCM). La paire doit être neuve pour chaque message."
      }
    ]
  }
});
