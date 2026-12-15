// Français: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Une paire de clés RSA",
    "summary": "Avec les nombres premiers jouets 61 et 53, Ben construit une paire de clés RSA, Ana chiffre 65 en 2790, et seul l'exposant privé fait le chemin inverse.",
    "nodes": {
      "primes": {
        "label": "Premiers secrets",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Clé publique",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Clé privée",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "voit n et e",
        "tag": "attaquant"
      },
      "ana": {
        "label": "Ana",
        "sub": "message m = 65"
      },
      "ct": {
        "label": "Chiffré",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "crée les clés"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "via φ",
      "pub-ana": "publiée",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Partir de deux nombres premiers secrets",
        "text": [
          "Ben veut que n'importe qui puisse lui envoyer des secrets. Il choisit deux <b>nombres premiers</b> aléatoires, p = 61 et q = 53, et ne les dit à personne.",
          "Ce sont des tailles jouets pour que les calculs tiennent à l'écran. Les vrais premiers RSA font chacun 1 024 bits ou plus."
        ],
        "metrics": [
          {
            "label": "p, q (jouet)",
            "value": "61, 53"
          },
          {
            "label": "Vrais p, q",
            "value": "1 024+ bits chacun"
          }
        ]
      },
      {
        "title": "La clé publique : n et e",
        "text": [
          "Ben les multiplie : n = 61 × 53 = 3233. Avec un petit exposant e = 17, la paire (n, e) est sa <b>clé publique</b>.",
          "Il peut la publier n'importe où. Multiplier était facile ; revenir de 3233 à 61 et 53, c'est le sens difficile."
        ],
        "metrics": [
          {
            "label": "n",
            "value": "3233"
          },
          {
            "label": "e",
            "value": "17"
          }
        ],
        "flows": [
          "61 × 53"
        ]
      },
      {
        "title": "La clé privée : d",
        "text": [
          "Ben calcule φ = (p − 1)(q − 1) = 60 × 52 = 3120, puis le nombre d tel que e·d ≡ 1 (mod φ) : d = 2753.",
          "Ce d est la <b>clé privée</b>. Le calculer exige φ, et φ exige p et q."
        ],
        "metrics": [
          {
            "label": "φ",
            "value": "3120"
          },
          {
            "label": "d",
            "value": "2753"
          }
        ],
        "flows": [
          "φ = 3120"
        ],
        "callout": "17 × 2753 = 46 801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana chiffre avec la clé publique",
        "text": [
          "Ana récupère (3233, 17) et chiffre son message m = 65 : <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "N'importe qui pourrait faire cette étape. C'est tout l'intérêt du <b>chiffrement à clé publique</b>."
        ],
        "metrics": [
          {
            "label": "m",
            "value": "65"
          },
          {
            "label": "c",
            "value": "2790"
          }
        ],
        "flows": [
          "(3233, 17)",
          "65"
        ]
      },
      {
        "title": "Seul Ben peut déchiffrer",
        "text": [
          "Ben calcule <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. Le message est de retour.",
          "Élever à la puissance e puis d s'annule, car e·d ≡ 1 (mod φ). C'est la <b>trappe</b> de RSA."
        ],
        "takeaway": "Chiffrer avec (n, e) ; déchiffrer avec d. Même n, exposants différents.",
        "subs": {
          "ben": "retrouve m = 65"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "La sécurité repose sur la factorisation",
        "text": [
          "Eve voit n = 3233 et e = 17. Si elle sait <b>factoriser</b> n en 61 × 53, elle reconstruit φ et d. Avec des nombres jouets, elle y arrive instantanément.",
          "Un vrai n fait de 2048 à 4096 bits (617 à 1 234 chiffres). Aucune méthode connue ne le factorise en un temps utile."
        ],
        "takeaway": "Qui factorise n obtient la clé privée. Un grand n met cela hors de portée.",
        "subs": {
          "eve": "3233 = 61 × 53 (jouet : facile)"
        },
        "metrics": [
          {
            "label": "n jouet",
            "value": "factorisé à l'instant"
          },
          {
            "label": "Vrai n",
            "value": "2048–4096 bits"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RSA jouet avec p = 5, q = 11 et e = 3. Que valent n et φ ?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Ensuite, d est l'inverse de 3 mod 40, soit 27."
      },
      {
        "q": "Lesquels de ces éléments Ben peut-il publier sans risque ?",
        "options": [
          "p et q",
          "d",
          "φ",
          "n et e"
        ],
        "why": "La clé publique est (n, e). Chacun de p, q, φ ou d permet à n'importe qui de calculer la clé privée."
      }
    ]
  },
  "textbook-rsa": {
    "title": "Le RSA « de manuel » est cassé",
    "summary": "Un vote « oui »/« non » chiffré en RSA brut se lit par quiconque chiffre les deux réponses avec la clé publique et compare ; l'aléa d'OAEP l'en empêche.",
    "nodes": {
      "pub": {
        "label": "Clé publique du scrutin",
        "sub": "(n, e) : accessible à tous"
      },
      "voter": {
        "label": "Électeur",
        "sub": "vote « oui »"
      },
      "enc": {
        "label": "Chiffrement RSA",
        "sub": "c = m^e mod n, brut"
      },
      "box": {
        "label": "Serveur des bulletins",
        "sub": "stocke c"
      },
      "eve": {
        "label": "Eve",
        "sub": "voit passer les bulletins",
        "tag": "attaquant"
      },
      "table": {
        "label": "Table d'Eve",
        "sub": "« oui » → 5c1f… · « non » → 0e73…"
      }
    },
    "edges": {
      "e-eve": "copie",
      "eve-t": "compare"
    },
    "steps": [
      {
        "title": "Un vote secret avec RSA",
        "text": [
          "Un vote en ligne chiffre chaque bulletin avec la clé publique RSA du scrutin, directement avec la formule : <code>c = m^e mod n</code>, sans padding.",
          "C'est le <b>RSA de manuel</b> (textbook RSA). Il n'y a que deux messages possibles : « oui » et « non »."
        ],
        "metrics": [
          {
            "label": "Votes possibles",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "« oui »",
          "5c1f…"
        ]
      },
      {
        "title": "Même vote, même chiffré",
        "text": [
          "Rien d'aléatoire n'entre dans la formule. Chaque « oui » se chiffre exactement en <code>5c1f…</code>, à chaque fois, pour chaque électeur.",
          "Le RSA de manuel est <b>déterministe</b>."
        ],
        "flows": [
          "« oui »",
          "5c1f…"
        ],
        "callout": "« oui » → 5c1f…, encore et encore"
      },
      {
        "title": "Eve chiffre chaque vote possible",
        "text": [
          "La clé publique est publique : Eve chiffre elle-même « oui » et « non ». Deux chiffrements construisent toute sa <b>table de correspondance</b>.",
          "Elle n'a jamais besoin de la clé privée."
        ],
        "metrics": [
          {
            "label": "Chiffrements pour Eve",
            "value": "2"
          }
        ],
        "flows": [
          "« oui », « non »"
        ]
      },
      {
        "title": "Ça correspond, et le vote est connu",
        "text": [
          "Eve copie un bulletin sur le réseau et le cherche dans sa table : <code>5c1f…</code>, c'est « oui ». Chaque bulletin se lit de la même façon.",
          "Avec peu de messages possibles, un chiffrement déterministe n'est qu'une <b>table de lookup</b>."
        ],
        "takeaway": "Chiffrement déterministe + petit ensemble de messages = aucun secret.",
        "subs": {
          "table": "5c1f… = « oui » ✓"
        },
        "metrics": [
          {
            "label": "Bulletins lus",
            "value": "tous"
          }
        ],
        "flows": [
          "5c1f…",
          "trouvé : « oui »"
        ]
      },
      {
        "title": "OAEP ajoute de l'aléa",
        "text": [
          "Le padding <b>OAEP</b> mêle des octets aléatoires neufs au message avant l'étape RSA. Le même « oui » donne maintenant un chiffré différent à chaque fois.",
          "La table d'Eve ne trouve plus rien, et OAEP bloque aussi d'autres astuces de falsification."
        ],
        "takeaway": "N'utilisez jamais RSA brut. Chiffrez avec RSA-OAEP (et signez avec RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP : padding aléatoire",
          "table": "91a4… → introuvable"
        },
        "metrics": [
          {
            "label": "Même vote, même chiffré",
            "value": "jamais"
          }
        ],
        "flows": [
          "« oui »",
          "91a4…",
          "91a4…",
          "introuvable"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un hôpital chiffre le groupe sanguin de chaque patient (8 valeurs possibles) en RSA brut sous une clé publiée. Est-ce difficile de tous les lire ?",
        "options": [
          "Impossible sans la clé privée",
          "Facile : chiffrer les 8 valeurs et comparer",
          "Il faut factoriser n",
          "Possible seulement avec un ordinateur quantique"
        ],
        "why": "Le RSA brut est déterministe et la clé est publique : 8 chiffrements donnent une table de correspondance complète."
      },
      {
        "q": "Que change OAEP ?",
        "options": [
          "Il allonge la clé",
          "Il cache la clé publique",
          "Il mêle des octets aléatoires à chaque message, donc les chiffrés ne se répètent jamais",
          "Il remplace RSA par AES"
        ],
        "why": "OAEP est un padding aléatoire appliqué avant l'opération RSA. Même message, chiffré différent à chaque fois : deviner et comparer échoue."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Chiffrement hybride",
    "summary": "Pour envoyer une sauvegarde de 2 Go vers la clé publique RSA de quelqu'un, chiffrez les données avec une clé AES-GCM neuve et n'utilisez RSA que pour emballer cette clé de 32 octets.",
    "nodes": {
      "backup": {
        "label": "Sauvegarde",
        "sub": "2 Go"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "rapide, toute taille"
      },
      "key": {
        "label": "Clé AES",
        "sub": "32 octets aléatoires"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "clé publique du destinataire"
      },
      "pkg": {
        "label": "Paquet chiffré",
        "sub": "vide"
      },
      "rcpt": {
        "label": "Destinataire",
        "sub": "détient la clé privée"
      }
    },
    "edges": {
      "b-r": "les 2 Go ?"
    },
    "steps": [
      {
        "title": "RSA ne peut pas porter 2 Go",
        "text": [
          "Vous devez envoyer une sauvegarde de 2 Go à un partenaire qui ne vous a donné qu'une clé publique RSA-2048. RSA-OAEP avec SHA-256 accepte au plus <b>190 octets</b> par opération.",
          "Cela ferait plus de 10 millions d'opérations RSA, chacune des milliers de fois plus lente qu'AES sur les mêmes octets."
        ],
        "metrics": [
          {
            "label": "Limite RSA-2048 OAEP",
            "value": "190 octets"
          },
          {
            "label": "Opérations requises",
            "value": "> 10 millions"
          }
        ],
        "flows": [
          "2 Go"
        ]
      },
      {
        "title": "Créer une clé AES neuve",
        "text": [
          "À la place, générez une clé AES aléatoire de 256 bits rien que pour cette sauvegarde : 32 octets tirés d'un générateur aléatoire sûr.",
          "Cette clé à usage unique est la <b>clé de données</b> (ou clé de session)."
        ],
        "metrics": [
          {
            "label": "Clé de données",
            "value": "32 octets"
          }
        ]
      },
      {
        "title": "AES-GCM chiffre les données",
        "text": [
          "AES-256-GCM chiffre les 2 Go avec la clé de données et ajoute un tag de 16 octets. Avec du matériel AES, cela prend environ une seconde.",
          "Cette partie porte le gros du volume : la vitesse du <b>symétrique</b> pour les grosses données."
        ],
        "subs": {
          "pkg": "2 Go chiffrés + tag"
        },
        "flows": [
          "clé",
          "2 Go",
          "chiffré"
        ]
      },
      {
        "title": "RSA n'emballe que la clé",
        "text": [
          "RSA-OAEP chiffre maintenant juste la clé AES de 32 octets avec la clé publique du destinataire. Il en sort 256 octets : la <b>clé emballée</b> (wrapped key).",
          "Une seule opération RSA, bien sous la limite de 190 octets."
        ],
        "takeaway": "L'asymétrique pour la clé, le symétrique pour les données.",
        "subs": {
          "pkg": "2 Go chiffrés + clé emballée de 256 octets"
        },
        "metrics": [
          {
            "label": "Opérations RSA",
            "value": "1"
          },
          {
            "label": "Surcoût",
            "value": "256 + 16 octets"
          }
        ],
        "flows": [
          "32 o",
          "256 o"
        ]
      },
      {
        "title": "Le destinataire fait l'inverse",
        "text": [
          "La clé privée du destinataire déballe la clé AES ; AES-GCM vérifie le tag et déchiffre les 2 Go.",
          "C'est le <b>chiffrement hybride</b>, le schéma derrière PGP, S/MIME et l'« envelope encryption » du cloud."
        ],
        "takeaway": "La crypto à clé publique transporte un petit secret ; un AEAD symétrique transporte les données.",
        "subs": {
          "rcpt": "déballe la clé → déchiffre 2 Go"
        },
        "flows": [
          "paquet"
        ]
      }
    ],
    "quiz": [
      {
        "q": "En chiffrement hybride, que chiffre réellement la clé publique RSA ?",
        "options": [
          "Tout le fichier, en morceaux de 190 octets",
          "Seulement une clé symétrique aléatoire",
          "Le hash du fichier",
          "Le tag AES-GCM"
        ],
        "why": "RSA emballe la courte clé de données aléatoire. Les données elles-mêmes passent par l'AEAD symétrique rapide."
      },
      {
        "q": "Vous envoyez la même sauvegarde de 2 Go à trois destinataires. Quelle est l'approche correcte la moins coûteuse ?",
        "options": [
          "Chiffrer la sauvegarde trois fois avec trois clés AES",
          "La chiffrer une fois avec une clé AES, et emballer cette clé trois fois, une par clé RSA de destinataire",
          "La chiffrer trois fois avec RSA",
          "Envoyer la clé AES en clair avec le fichier"
        ],
        "why": "Le chiffrement du volume se fait une seule fois. Chaque destinataire n'a besoin que de sa propre copie emballée de 256 octets de la même clé de données."
      }
    ]
  }
});
