// Français: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES chiffre des blocs de 16 octets",
    "summary": "Un rapport d'1 Mo devient 65 536 blocs de 16 octets ; AES transforme chacun en un autre bloc de 16 octets sous la clé, en 10, 12 ou 14 tours.",
    "nodes": {
      "file": {
        "label": "Rapport.pdf",
        "sub": "1 Mo = 1 048 576 octets"
      },
      "p1": {
        "label": "P1",
        "tag": "16 octets"
      },
      "p2": {
        "label": "P2"
      },
      "p3": {
        "label": "P3"
      },
      "pd": {
        "label": "…"
      },
      "pn": {
        "label": "P65 536"
      },
      "key": {
        "label": "Clé",
        "sub": "128 bits"
      },
      "aes": {
        "label": "AES",
        "sub": "16 octets en entrée, 16 en sortie",
        "tag": "chiffrement par bloc"
      },
      "rounds": {
        "label": "Un tour d'AES",
        "sub": "SubBytes → ShiftRows → MixColumns → AddRoundKey"
      },
      "c1": {
        "label": "C1"
      },
      "c2": {
        "label": "C2"
      },
      "c3": {
        "label": "C3"
      },
      "cd": {
        "label": "…"
      },
      "cn": {
        "label": "C65 536"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Un fichier d'1 Mo, une machine à 16 octets",
        "text": [
          "Vous devez chiffrer un rapport d'1 Mo avec AES. AES ne voit jamais un fichier : il ne prend que 16 octets exactement (128 bits) à la fois.",
          "Ce morceau fixe, c'est la <b>taille de bloc</b>."
        ],
        "metrics": [
          {
            "label": "Fichier",
            "value": "1 048 576 octets"
          },
          {
            "label": "Bloc AES",
            "value": "16 octets"
          }
        ]
      },
      {
        "title": "Découper le fichier en blocs",
        "text": [
          "Découpez le fichier en <b>blocs</b> de 16 octets : 1 048 576 ÷ 16 = 65 536 blocs.",
          "Un fichier dont la taille n'est pas un multiple de 16 reçoit du padding, ou un mode qui n'en a pas besoin."
        ],
        "metrics": [
          {
            "label": "Blocs",
            "value": "65 536"
          }
        ],
        "flows": [
          "découpe"
        ]
      },
      {
        "title": "Un bloc entre, un bloc sort",
        "text": [
          "Le bloc P1 et la clé entrent dans AES ; le bloc C1 en sort, là encore 16 octets exactement.",
          "Un <b>chiffrement par bloc</b> est un mélange à clé des 2<sup>128</sup> blocs possibles : chaque clé choisit un mélange réversible, donc la même clé retransforme C1 en P1."
        ],
        "takeaway": "Même taille en entrée et en sortie ; seule la clé peut défaire le mélange.",
        "flows": [
          "P1",
          "clé",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 octets)"
      },
      {
        "title": "À l'intérieur : le même tour, répété",
        "text": [
          "AES brouille un bloc en <b>tours</b> : substituer les octets, décaler les lignes, mélanger les colonnes, ajouter une clé de tour. Plus la clé est longue, plus il y a de tours.",
          "Le bloc reste de 16 octets quelle que soit la taille de clé ; seuls la clé et le nombre de tours changent."
        ],
        "subs": {
          "key": "128, 192 ou 256 bits",
          "aes": "AES-128 : 10 tours"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 tours"
          },
          {
            "label": "AES-192",
            "value": "12 tours"
          },
          {
            "label": "AES-256",
            "value": "14 tours"
          }
        ],
        "flows": [
          "clés de tour"
        ]
      },
      {
        "title": "Maintenant, 65 536 fois",
        "text": [
          "Chaque bloc passe par le même AES avec la même clé. Avec les instructions AES du CPU, le mégaoctet entier prend environ une milliseconde, voire moins.",
          "La façon de relier les blocs entre eux, c'est le rôle d'un <b>mode opératoire</b> : les leçons suivantes."
        ],
        "takeaway": "AES est une machine à 16 octets ; un mode en fait un chiffrement de fichiers.",
        "metrics": [
          {
            "label": "Appels AES",
            "value": "65 536"
          },
          {
            "label": "Sortie",
            "value": "1 048 576 octets"
          }
        ],
        "flows": [
          "P2",
          "P3",
          "P65 536",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vous passez d'AES-128 à AES-256. Qu'est-ce qui change ?",
        "options": [
          "Le bloc passe à 32 octets",
          "La clé passe à 256 bits et les tours de 10 à 14",
          "Le chiffré devient deux fois plus long",
          "Rien : les noms, c'est du marketing"
        ],
        "why": "AES utilise toujours des blocs de 16 octets. Le nombre dans le nom est la taille de clé, qui fixe aussi le nombre de tours : 10, 12 ou 14."
      },
      {
        "q": "Combien de blocs AES de 16 octets contient un message de 64 Ko (65 536 octets) ?",
        "options": [
          "4 096",
          "65 536",
          "1 024",
          "16"
        ],
        "why": "Divisez la taille par la taille de bloc : 65 536 ÷ 16 = 4 096 blocs."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB laisse fuiter les motifs",
    "summary": "Une petite icône smiley chiffrée bloc par bloc en mode ECB montre toujours son sourire ; CTR la transforme en bruit.",
    "nodes": {
      "l00": {
        "label": "00"
      },
      "e00": {
        "label": "c4"
      },
      "t00": {
        "label": "9b"
      },
      "l01": {
        "label": "FF"
      },
      "e01": {
        "label": "7e"
      },
      "t01": {
        "label": "41"
      },
      "l02": {
        "label": "00"
      },
      "e02": {
        "label": "c4"
      },
      "t02": {
        "label": "e7"
      },
      "l03": {
        "label": "FF"
      },
      "e03": {
        "label": "7e"
      },
      "t03": {
        "label": "0d"
      },
      "l04": {
        "label": "00"
      },
      "e04": {
        "label": "c4"
      },
      "t04": {
        "label": "5a"
      },
      "l10": {
        "label": "00"
      },
      "e10": {
        "label": "c4"
      },
      "t10": {
        "label": "c3"
      },
      "l11": {
        "label": "FF"
      },
      "e11": {
        "label": "7e"
      },
      "t11": {
        "label": "28"
      },
      "l12": {
        "label": "00"
      },
      "e12": {
        "label": "c4"
      },
      "t12": {
        "label": "f6"
      },
      "l13": {
        "label": "FF"
      },
      "e13": {
        "label": "7e"
      },
      "t13": {
        "label": "73"
      },
      "l14": {
        "label": "00"
      },
      "e14": {
        "label": "c4"
      },
      "t14": {
        "label": "b0"
      },
      "l20": {
        "label": "00"
      },
      "e20": {
        "label": "c4"
      },
      "t20": {
        "label": "1e"
      },
      "l21": {
        "label": "00"
      },
      "e21": {
        "label": "c4"
      },
      "t21": {
        "label": "8c"
      },
      "l22": {
        "label": "00"
      },
      "e22": {
        "label": "c4"
      },
      "t22": {
        "label": "64"
      },
      "l23": {
        "label": "00"
      },
      "e23": {
        "label": "c4"
      },
      "t23": {
        "label": "d9"
      },
      "l24": {
        "label": "00"
      },
      "e24": {
        "label": "c4"
      },
      "t24": {
        "label": "37"
      },
      "l30": {
        "label": "FF"
      },
      "e30": {
        "label": "7e"
      },
      "t30": {
        "label": "a2"
      },
      "l31": {
        "label": "00"
      },
      "e31": {
        "label": "c4"
      },
      "t31": {
        "label": "5f"
      },
      "l32": {
        "label": "00"
      },
      "e32": {
        "label": "c4"
      },
      "t32": {
        "label": "06"
      },
      "l33": {
        "label": "00"
      },
      "e33": {
        "label": "c4"
      },
      "t33": {
        "label": "eb"
      },
      "l34": {
        "label": "FF"
      },
      "e34": {
        "label": "7e"
      },
      "t34": {
        "label": "91"
      },
      "l40": {
        "label": "00"
      },
      "e40": {
        "label": "c4"
      },
      "t40": {
        "label": "4c"
      },
      "l41": {
        "label": "FF"
      },
      "e41": {
        "label": "7e"
      },
      "t41": {
        "label": "b8"
      },
      "l42": {
        "label": "FF"
      },
      "e42": {
        "label": "7e"
      },
      "t42": {
        "label": "2d"
      },
      "l43": {
        "label": "FF"
      },
      "e43": {
        "label": "7e"
      },
      "t43": {
        "label": "70"
      },
      "l44": {
        "label": "00"
      },
      "e44": {
        "label": "c4"
      },
      "t44": {
        "label": "f3"
      },
      "enc": {
        "label": "AES",
        "sub": "ECB mode"
      }
    },
    "edges": {},
    "groups": {
      "gl": "Texte clair : 25 blocs",
      "ge": "Chiffré ECB",
      "gt": "Chiffré CTR"
    },
    "steps": [
      {
        "title": "Une icône faite de blocs",
        "text": [
          "Voici une petite icône de 5×5. Chaque case représente un bloc de 16 octets : les blocs de fond sont tous des octets <code>00</code>, les blocs d'encre tous des <code>FF</code>.",
          "L'image ne contient donc que deux blocs différents. Cette <b>répétition</b> est normale dans les vrais fichiers."
        ],
        "metrics": [
          {
            "label": "Blocs",
            "value": "25"
          },
          {
            "label": "Blocs différents",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB : chaque bloc de son côté",
        "text": [
          "Le mode le plus simple, <b>ECB</b> (electronic codebook), chiffre chaque bloc séparément avec la même clé.",
          "Chaque bloc <code>00</code> devient <code>c4…</code> et chaque bloc <code>FF</code> devient <code>7e…</code>. Même entrée, même sortie, à chaque fois."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "Le sourire survit au chiffrement",
        "text": [
          "Personne ne peut lire <code>7e…</code> sans la clé. Mais tout le monde voit où sont les blocs égaux, et le contour, c'est la <b>fuite</b>.",
          "C'est pareil pour des enregistrements répétés dans une base ou des en-têtes fixes dans un fichier."
        ],
        "takeaway": "ECB cache les octets, mais pas quels blocs sont égaux.",
        "metrics": [
          {
            "label": "Blocs chiffrés différents",
            "value": "2"
          },
          {
            "label": "Sourire visible",
            "value": "oui"
          }
        ]
      },
      {
        "title": "CTR : chaque position a sa propre valeur",
        "text": [
          "En mode <b>CTR</b>, chaque bloc est mêlé à une valeur de compteur différente avant de devenir du chiffré (CBC, lui, y enchaîne le bloc précédent).",
          "Les 16 blocs de fond égaux donnent maintenant 16 chiffrés sans rapport. Le sourire a disparu."
        ],
        "subs": {
          "enc": "mode CTR"
        },
        "metrics": [
          {
            "label": "Blocs chiffrés différents",
            "value": "25"
          },
          {
            "label": "Sourire visible",
            "value": "non"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Règle : n'utilisez jamais ECB",
        "text": [
          "Les bibliothèques proposent encore ECB, souvent par défaut quand aucun mode n'est précisé. Choisissez un <b>mode authentifié</b> comme AES-GCM, qui repose sur CTR."
        ],
        "takeaway": "Des blocs clairs égaux ne doivent pas donner des blocs chiffrés égaux.",
        "metrics": [
          {
            "label": "ECB",
            "value": "à éviter"
          },
          {
            "label": "GCM",
            "value": "à utiliser"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une table stocke le pays de chaque client, chiffré avec AES-ECB sous une seule clé. Qu'est-ce qu'un attaquant qui a la table peut apprendre ?",
        "options": [
          "Rien : AES est sûr",
          "Quels clients partagent un pays, et combien il y en a par pays",
          "La clé de chiffrement",
          "Seulement le nombre de lignes"
        ],
        "why": "ECB fait correspondre des blocs clairs égaux à des blocs chiffrés égaux : les pays égaux apparaissent comme des chiffrés égaux et se comptent."
      },
      {
        "q": "Pourquoi le mode CTR cache-t-il le sourire ?",
        "options": [
          "Il utilise une clé plus longue",
          "Il compresse d'abord l'image",
          "Chaque position de bloc a un compteur différent, donc des blocs égaux se chiffrent différemment",
          "Il saute les blocs de fond"
        ],
        "why": "Le compteur rend chaque position unique. Des blocs clairs égaux à des positions différentes ne donnent plus de chiffrés égaux."
      }
    ]
  },
  "ctr-mode": {
    "title": "Mode CTR : un keystream",
    "summary": "CTR chiffre un compteur pour produire un keystream et le XOR avec les données : un lecteur peut sauter à la minute 40 d'un film chiffré sans toucher aux 40 premières minutes.",
    "nodes": {
      "ctr": {
        "label": "Bloc compteur",
        "sub": "nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "même clé"
      },
      "ks": {
        "label": "Keystream",
        "sub": "bloc 0 · 16 octets"
      },
      "pt": {
        "label": "Données du film",
        "sub": "bloc clair 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "bit à bit"
      },
      "ct": {
        "label": "Chiffré",
        "sub": "bloc 0"
      },
      "player": {
        "label": "Lecteur vidéo",
        "sub": "saut à 40:00"
      }
    },
    "edges": {
      "pl-c": "saut"
    },
    "steps": [
      {
        "title": "Chiffrer un compteur, pas le film",
        "text": [
          "Un service de streaming stocke un film de 90 minutes, 1,35 Go, chiffré avec AES. En <b>mode CTR</b>, AES ne voit jamais le film.",
          "Il chiffre à la place un bloc compteur : un nonce propre à ce film, suivi d'un numéro de bloc qui commence à 0."
        ],
        "metrics": [
          {
            "label": "Film",
            "value": "90 min · 1,35 Go"
          }
        ],
        "flows": [
          "nonce ‖ 0"
        ]
      },
      {
        "title": "La sortie est un keystream",
        "text": [
          "AES transforme le bloc compteur en 16 octets d'apparence aléatoire. Sans la clé, personne ne peut les prédire.",
          "Ces octets forment le <b>keystream</b> : un masque jetable fabriqué à la demande."
        ],
        "flows": [
          "nonce ‖ 0",
          "keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 octets)"
      },
      {
        "title": "XOR du keystream avec les données",
        "text": [
          "Chiffré = bloc du film <b>XOR</b> keystream. Le XOR inverse chaque bit de données là où le keystream a un 1.",
          "Déchiffrer, c'est la même opération : XOR du chiffré avec le même keystream, et le film revient."
        ],
        "takeaway": "CTR transforme un chiffrement par bloc en chiffrement par flot.",
        "flows": [
          "keystream",
          "octets du film",
          "chiffré"
        ],
        "callout": "données 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "Les blocs ne s'attendent pas",
        "text": [
          "Le bloc 1 utilise le compteur 1, le bloc 2 le compteur 2, et ainsi de suite. Aucun bloc ne dépend d'un autre : huit cœurs de CPU peuvent produire du keystream en même temps.",
          "CTR est <b>parallèle</b>, et les données n'ont besoin d'aucun padding."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "blocs 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Blocs du film",
            "value": "84 375 000"
          },
          {
            "label": "Ordre requis",
            "value": "aucun"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Sauter direct à la minute 40",
        "text": [
          "Le spectateur saute à 40:00. À 15 Mo par minute, c'est l'octet 600 000 000, donc le bloc 37 500 000.",
          "Le lecteur règle le compteur sur 37 500 000 et déchiffre à partir de là. Les 40 premières minutes ne sont jamais touchées. CTR permet l'<b>accès direct</b>."
        ],
        "takeaway": "On atteint n'importe quel bloc directement : il suffit de calculer son compteur. Le nonce ne doit jamais se répéter, comme le montre la leçon suivante.",
        "subs": {
          "ctr": "nonce ‖ 37 500 000",
          "ks": "bloc 37 500 000",
          "pt": "bloc chiffré 37 500 000",
          "xor": "donne le film à 40:00"
        },
        "metrics": [
          {
            "label": "Blocs sautés",
            "value": "37 500 000"
          },
          {
            "label": "Déchiffré avant",
            "value": "0 octet"
          }
        ],
        "flows": [
          "40:00",
          "nonce ‖ 37 500 000",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "En mode CTR, qu'est-ce qui passe réellement dans le chiffrement par bloc AES ?",
        "options": [
          "Les blocs de texte clair",
          "Le chiffré du bloc précédent",
          "Des blocs nonce ‖ compteur",
          "La clé elle-même"
        ],
        "why": "CTR chiffre des blocs compteur pour produire le keystream ; les données ne rencontrent la sortie d'AES que par le XOR."
      },
      {
        "q": "Un log chiffré de 1,6 Go utilise CTR. Il vous faut les octets 800 000 000 à 800 000 015. Quel bloc déchiffrez-vous ?",
        "options": [
          "Le bloc 50 000 000, directement",
          "Tous les blocs de 0 à 50 000 000",
          "Le bloc 800 000 000",
          "Il faut déchiffrer tout le fichier"
        ],
        "why": "800 000 000 ÷ 16 = 50 000 000. Réglez le compteur là et produisez un bloc de keystream ; CTR n'a besoin de rien avant."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Ne réutilisez jamais un nonce",
    "summary": "Une app de chat envoie deux messages avec la même clé et le même nonce ; le XOR des chiffrés annule le keystream, et un message deviné révèle l'autre.",
    "nodes": {
      "p1": {
        "label": "Message 1",
        "sub": "« Salut Ben ! »"
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(clé, nonce 7)"
      },
      "p2": {
        "label": "Message 2",
        "sub": "« Le PIN est 4417 »"
      },
      "c1": {
        "label": "Chiffré 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "enregistre le trafic",
        "tag": "attaquant"
      },
      "c2": {
        "label": "Chiffré 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K s'annule)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Le message 1 part",
        "text": [
          "Une app de chat chiffre avec AES-CTR. Le message 1, « Salut Ben ! », est XORé avec le keystream K produit à partir de la clé et du <b>nonce</b> 7.",
          "Un nonce est un « number used once », un nombre à usage unique. Ici, un bug le remet à 7 à chaque redémarrage de l'app."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7"
          }
        ],
        "flows": [
          "K",
          "P1"
        ]
      },
      {
        "title": "L'app redémarre ; encore le même nonce",
        "text": [
          "Le message 2, « Le PIN est 4417 », est chiffré avec la même clé et le nonce 7. Mêmes entrées pour AES, donc <b>même keystream</b> K.",
          "Chaque chiffré, pris seul, reste illisible."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (encore)"
          }
        ],
        "flows": [
          "même K",
          "P2"
        ]
      },
      {
        "title": "Eve enregistre les deux chiffrés",
        "text": [
          "Eve est sur le réseau et sauvegarde C1 et C2. Elle n'a pas la clé, et chacun ressemble à des octets aléatoires.",
          "Mais elle remarque le même nonce dans les deux en-têtes de paquet : une <b>réutilisation de nonce</b>."
        ],
        "subs": {
          "eve": "a C1, C2, nonce 7 deux fois"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "XOR des deux, et la clé disparaît",
        "text": [
          "Eve fait le XOR de C1 et C2. Comme K ⊕ K = 0, le keystream s'annule complètement.",
          "Il reste <b>P1 ⊕ P2</b> : les deux textes clairs mêlés, sans aucune clé en jeu."
        ],
        "takeaway": "Réutiliser un keystream supprime le chiffrement entre les deux messages.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Une supposition débloque l'autre",
        "text": [
          "Le message 1 est la salutation standard de l'app, donc Eve devine « Salut Ben ! ». Un XOR de cela avec P1 ⊕ P2, et il en sort P2 : « Le PIN est 4417 ».",
          "C'est une attaque à <b>texte clair connu</b> ; même des suppositions partielles révèlent les parties correspondantes."
        ],
        "subs": {
          "res": "⊕ « Salut Ben ! » = « Le PIN est 4417 »"
        },
        "metrics": [
          {
            "label": "Clé retrouvée",
            "value": "non"
          },
          {
            "label": "Message 2 lu",
            "value": "oui"
          }
        ]
      },
      {
        "title": "La solution : un nonce neuf par message",
        "text": [
          "Utilisez un <b>nonce unique</b> par message sous une même clé : un compteur conservé entre les redémarrages, ou un aléatoire. Le nonce d'AES-GCM fait 96 bits ; avec des nonces aléatoires, arrêtez-vous à 2<sup>32</sup> messages par clé.",
          "XChaCha20, une variante de ChaCha20 (étape 7), a un nonce de 192 bits : des nonces aléatoires y sont sûrs."
        ],
        "takeaway": "Même clé + même nonce = même keystream. Ne laissez jamais la paire se répéter.",
        "subs": {
          "ks": "nonce 7, puis 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "Nonce GCM",
            "value": "96 bits"
          },
          {
            "label": "Limite nonce aléatoire",
            "value": "2³² msg/clé"
          }
        ],
        "flows": [
          "K7",
          "K8"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Deux fichiers ont été chiffrés avec AES-CTR sous la même clé et le même nonce. Vous connaissez le fichier A. Que pouvez-vous apprendre du fichier B ?",
        "options": [
          "Rien sans la clé",
          "Seulement sa longueur",
          "Tout B, partout où A le couvre",
          "La clé elle-même"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. Un XOR avec le A connu, et vous obtenez B pour chaque octet où A existe. La clé reste cachée, mais on n'en a plus besoin."
      },
      {
        "q": "Quel schéma de nonce est sûr pour AES-GCM sous une seule clé ?",
        "options": [
          "Un compteur stocké sur disque, qui survit aux redémarrages",
          "L'heure actuelle en secondes",
          "Toujours 0, puisque la clé est secrète",
          "La longueur du message"
        ],
        "why": "Le nonce doit seulement être unique par clé. Un compteur persistant le garantit ; les horodatages se répètent dans la même seconde et les constantes à chaque fois."
      }
    ]
  }
});
