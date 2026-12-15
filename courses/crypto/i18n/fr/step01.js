// Français: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Un hash est une empreinte",
    "summary": "Vous téléchargez une ISO Linux de 4 Go et la comparez au SHA-256 publié : 32 octets qui changent du tout au tout si un seul bit du fichier change.",
    "nodes": {
      "iso": {
        "label": "linux.iso",
        "sub": "téléchargement 4 Go"
      },
      "bad": {
        "label": "Copie corrompue",
        "sub": "un bit inversé"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "fonction de hash",
        "tag": "hash"
      },
      "dig": {
        "label": "Votre digest",
        "sub": "32 octets"
      },
      "pub": {
        "label": "Hash publié",
        "sub": "page de release, HTTPS"
      }
    },
    "edges": {
      "i-s": "lit 4 Go",
      "s-d": "digest",
      "p-d": "comparer",
      "b-s": "lit 4 Go",
      "d-i": "inverser ?"
    },
    "steps": [
      {
        "title": "Ce fichier de 4 Go est-il le vrai ?",
        "text": [
          "Vous téléchargez un installeur Linux de 4 Go depuis un miroir. Quelques bits pourraient être abîmés, ou le miroir pourrait servir un fichier trafiqué.",
          "Une <b>fonction de hash</b> comme SHA-256 lit chaque octet et produit un court digest : une empreinte du fichier."
        ],
        "metrics": [
          {
            "label": "Entrée",
            "value": "4 Go"
          },
          {
            "label": "Digest",
            "value": "32 octets"
          }
        ],
        "flows": [
          "4 Go",
          "e3b7…41fa"
        ]
      },
      {
        "title": "Même entrée, même digest, taille fixe",
        "text": [
          "Hashez à nouveau le même fichier et vous obtenez exactement les mêmes 64 caractères hexa. Le hash est <b>déterministe</b>.",
          "Un fichier de 1 octet et un fichier de 4 Go donnent tous deux 256 bits. La taille du digest ne dépend jamais de l'entrée."
        ],
        "subs": {
          "dig": "256 bits · e3b7…41fa"
        },
        "flows": [
          "mêmes 4 Go",
          "e3b7…41fa"
        ],
        "callout": "Essai 1 : e3b7…41fa · Essai 2 : e3b7…41fa"
      },
      {
        "title": "Comparer avec le hash publié",
        "text": [
          "Le projet publie le SHA-256 de chaque release sur son propre site. Vous comparez votre digest avec.",
          "Les 64 caractères correspondent : votre fichier est la release, bit pour bit. C'est une vérification d'<b>intégrité</b>."
        ],
        "takeaway": "Digests égaux veut dire, en pratique, fichiers égaux.",
        "metrics": [
          {
            "label": "Correspondance",
            "value": "64 / 64 hexa"
          }
        ],
        "flows": [
          "e3b7…41fa"
        ]
      },
      {
        "title": "Un bit inversé, la moitié du digest change",
        "text": [
          "Hashez maintenant une copie où un seul bit sur 32 milliards est inversé. Le nouveau digest semble sans aucun rapport.",
          "Environ la moitié des 256 bits de sortie changent. C'est l'<b>effet avalanche</b> : il n'existe pas de digest « presque identique »."
        ],
        "subs": {
          "dig": "256 bits · 07c2…b19e"
        },
        "metrics": [
          {
            "label": "Bits d'entrée changés",
            "value": "1 sur 3,2×10¹⁰"
          },
          {
            "label": "Bits du digest changés",
            "value": "≈ 128 sur 256"
          }
        ],
        "flows": [
          "1 bit faux",
          "07c2…b19e"
        ]
      },
      {
        "title": "Impossible de revenir en arrière",
        "text": [
          "Quelqu'un pourrait-il reconstruire le fichier de 4 Go à partir de son digest de 32 octets ? Non : un hash est à sens unique.",
          "Trouver une entrée quelconque pour un digest donné demande environ 2²⁵⁶ essais. C'est la <b>résistance à la préimage</b>."
        ],
        "takeaway": "Un hash : même entrée, même digest de taille fixe ; infime changement, digest tout neuf ; aucun retour possible.",
        "subs": {
          "dig": "256 bits · e3b7…41fa"
        },
        "metrics": [
          {
            "label": "Inverser un digest",
            "value": "≈ 2²⁵⁶ essais"
          }
        ],
        "flows": [
          "inverser ?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vous hashez un fichier de 10 octets et un fichier de 10 Go avec SHA-256. Quelle est la longueur des deux digests ?",
        "options": [
          "10 octets et environ 10 Go",
          "Tous deux 32 octets (256 bits)",
          "Tous deux 64 octets",
          "Ça dépend du contenu"
        ],
        "why": "Une fonction de hash produit toujours une sortie de taille fixe. SHA-256 donne 256 bits, affichés en 64 caractères hexa."
      },
      {
        "q": "Deux téléchargements ont des digests qui ne diffèrent que par le dernier caractère hexa. Qu'est-ce que cela vous dit ?",
        "options": [
          "Les fichiers sont presque identiques",
          "Les fichiers diffèrent ; les digests n'en disent pas plus",
          "Seul le dernier octet du fichier diffère"
        ],
        "why": "À cause de l'effet avalanche, des digests proches ne signifient pas des fichiers proches. Toute différence de digest veut juste dire que les entrées diffèrent."
      }
    ]
  },
  "hash-collisions": {
    "title": "Collisions et paradoxe des anniversaires",
    "summary": "Dans une pièce de 23 personnes, un anniversaire commun, c'est pile ou face. Les mêmes maths font qu'un hash de n bits ne résiste aux collisions que pendant environ 2^(n/2) essais.",
    "nodes": {
      "room": {
        "label": "Fête de 23",
        "sub": "365 anniversaires possibles"
      },
      "pairs": {
        "label": "Paires",
        "sub": "23 × 22 / 2 = 253"
      },
      "match": {
        "label": "Anniversaire commun",
        "sub": "chance : ?"
      },
      "hash": {
        "label": "Hash de n bits",
        "sub": "2ⁿ digests possibles",
        "tag": "hash"
      },
      "atk": {
        "label": "Chasse aux collisions",
        "sub": "hashe des entrées au hasard",
        "tag": "attaquant"
      },
      "real": {
        "label": "Vrais hashes",
        "sub": "MD5 · 128 bits"
      }
    },
    "edges": {
      "r-p": "tout comparer",
      "p-m": "une égalité ?",
      "r-m": "deviner"
    },
    "steps": [
      {
        "title": "23 personnes, 365 anniversaires",
        "text": [
          "À une fête de 23 personnes, quelle est la chance que deux invités aient le même anniversaire ? La plupart des gens répondent environ 6 %, puisque 23 est petit face à 365.",
          "La vraie réponse surprend, et c'est la clé du <b>paradoxe des anniversaires</b>."
        ],
        "metrics": [
          {
            "label": "Invités",
            "value": "23"
          },
          {
            "label": "Jours",
            "value": "365"
          }
        ],
        "flows": [
          "6 % ?"
        ]
      },
      {
        "title": "Ce sont les paires qui comptent",
        "text": [
          "N'importe quels deux invités peuvent coïncider, et 23 invités forment 253 <b>paires</b>. Chaque paire a 1 chance sur 365.",
          "Avec autant de chances, la probabilité d'au moins une coïncidence atteint 50,7 %. En gros : les coïncidences apparaissent vers √365 ≈ 19 personnes."
        ],
        "subs": {
          "match": "chance : 50,7 %"
        },
        "metrics": [
          {
            "label": "Paires",
            "value": "253"
          },
          {
            "label": "P(égalité)",
            "value": "50,7 %"
          }
        ],
        "flows": [
          "253 paires",
          "égalité !"
        ]
      },
      {
        "title": "Les hashes ont aussi des anniversaires",
        "text": [
          "Une <b>collision</b>, ce sont deux entrées différentes avec le même digest. Un attaquant hashe des entrées au hasard et attend que deux d'entre elles coïncident.",
          "Pour un hash de n bits, cela prend environ 2<sup>n/2</sup> essais, la racine carrée de 2ⁿ, exactement comme √365 pour les anniversaires."
        ],
        "takeaway": "Un hash de n bits n'offre qu'environ n/2 bits de résistance aux collisions.",
        "metrics": [
          {
            "label": "Viser un digest donné",
            "value": "≈ 2ⁿ"
          },
          {
            "label": "Trouver une paire",
            "value": "≈ 2^(n/2)"
          }
        ],
        "flows": [
          "digest"
        ]
      },
      {
        "title": "MD5 : 128 bits, cassé",
        "text": [
          "MD5 produit des digests de 128 bits : même un design parfait n'offrirait que 2⁶⁴ de résistance aux collisions.",
          "Pire, des chercheurs ont trouvé des raccourcis en 2004. Aujourd'hui, un portable trouve des collisions MD5 en quelques secondes. MD5 est <b>cassé</b> pour tout usage de sécurité."
        ],
        "metrics": [
          {
            "label": "Borne MD5",
            "value": "2⁶⁴"
          },
          {
            "label": "Attaque réelle",
            "value": "secondes"
          }
        ],
        "flows": [
          "secondes"
        ]
      },
      {
        "title": "SHA-1 : 160 bits, SHAttered",
        "text": [
          "SHA-1 produit des digests de 160 bits : une borne de 2⁸⁰. En 2017, l'attaque <b>SHAttered</b> a construit deux PDF différents ayant le même SHA-1.",
          "Elle a coûté environ 2⁶³ calculs SHA-1 : énorme, mais abordable pour du matériel à l'échelle de Google. Les navigateurs retiraient déjà les certificats SHA-1."
        ],
        "subs": {
          "real": "SHA-1 · 160 bits"
        },
        "metrics": [
          {
            "label": "Borne SHA-1",
            "value": "2⁸⁰"
          },
          {
            "label": "SHAttered (2017)",
            "value": "≈ 2⁶³"
          }
        ],
        "flows": [
          "≈ 2⁶³ calculs"
        ]
      },
      {
        "title": "SHA-256 : 2¹²⁸, et ça tient",
        "text": [
          "SHA-256 produit des digests de 256 bits : une collision demande environ 2¹²⁸ essais, autant que casser par force brute une clé de 128 bits.",
          "Aucun raccourci n'est connu. Utilisez <b>SHA-256</b>, SHA-3 ou BLAKE2 dès que les collisions comptent : certificats, signatures, identifiants de fichiers."
        ],
        "takeaway": "Vous voulez 128 bits de sécurité contre les collisions ? Il vous faut un hash de 256 bits.",
        "subs": {
          "hash": "256 bits · 2²⁵⁶ digests",
          "real": "SHA-256 · 256 bits"
        },
        "metrics": [
          {
            "label": "Borne SHA-256",
            "value": "2¹²⁸"
          },
          {
            "label": "Attaque connue",
            "value": "aucune"
          }
        ],
        "flows": [
          "digest",
          "2¹²⁸ requis"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un système utilise un hash de 64 bits comme identifiant unique des fichiers envoyés. Vers combien de fichiers une collision devient-elle probable ?",
        "options": [
          "Environ 2⁶⁴ fichiers",
          "Environ 2³² fichiers, soit 4 milliards",
          "Environ 64 fichiers",
          "Jamais : 64 bits, c'est largement assez"
        ],
        "why": "D'après la borne des anniversaires, les collisions deviennent probables après environ 2^(n/2) éléments : 2³² pour un hash de 64 bits."
      },
      {
        "q": "Pourquoi MD5 et SHA-1 sont-ils considérés comme cassés, mais pas SHA-256 ?",
        "options": [
          "Ils sont plus lents à calculer",
          "Il existe des attaques par collision pratiques contre eux ; aucune n'est connue contre SHA-256",
          "On peut inverser leurs digests pour retrouver l'entrée"
        ],
        "why": "Des chercheurs ont construit de vraies collisions pour MD5 (2004) et SHA-1 (SHAttered, 2017). On ne connaît aucun raccourci pour SHA-256 sous sa borne des anniversaires de 2¹²⁸."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Un mineur doit trouver un nonce dont le digest SHA-256 commence par 0000 : environ 65 536 essais en moyenne, alors que n'importe qui vérifie la réponse avec un seul hash.",
    "nodes": {
      "blk": {
        "label": "Données du bloc",
        "sub": "transactions + nonce 0"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "un hash par essai",
        "tag": "hash"
      },
      "chk": {
        "label": "Commence par 0000 ?",
        "sub": "la cible",
        "tag": "vérif"
      },
      "ver": {
        "label": "N'importe quel nœud",
        "sub": "vérifie la réponse"
      }
    },
    "edges": {
      "b-s": "données + nonce",
      "s-c": "digest",
      "c-b": "non : nonce + 1"
    },
    "steps": [
      {
        "title": "Un puzzle que seule la force brute résout",
        "text": [
          "Un mineur veut publier un bloc. La règle : le SHA-256 du bloc, y compris un compteur appelé <b>nonce</b>, doit commencer par quatre zéros hexa.",
          "Avec le nonce 0, le digest commence par 8c1f. Pas suffisant."
        ],
        "metrics": [
          {
            "label": "Cible",
            "value": "0000…"
          },
          {
            "label": "Essais",
            "value": "1"
          }
        ],
        "flows": [
          "nonce 0",
          "8c1f…"
        ]
      },
      {
        "title": "Essayer, échouer, ajouter un, recommencer",
        "text": [
          "Les hashes sont imprévisibles, il n'y a donc <b>aucun raccourci</b> : le mineur incrémente le nonce et hashe à nouveau.",
          "Chaque chiffre hexa vaut 0 avec une chance sur 16, donc quatre zéros arrivent une fois sur 16⁴ essais."
        ],
        "subs": {
          "blk": "transactions + nonces 1, 2, 3…"
        },
        "metrics": [
          {
            "label": "Chance par essai",
            "value": "1 / 65 536"
          },
          {
            "label": "Essais",
            "value": "3"
          }
        ],
        "flows": [
          "nonce 1",
          "3a07…",
          "nonce + 1"
        ]
      },
      {
        "title": "Environ 65 536 essais plus tard",
        "text": [
          "En moyenne, il faut 16⁴ = 65 536 essais. Dans cet essai jouet, le nonce 71 284 donne un digest qui commence par 0000a91c.",
          "Ce nonce est la <b>proof of work</b> : la preuve que quelqu'un a dépensé du vrai calcul."
        ],
        "subs": {
          "blk": "transactions + nonce 71 284"
        },
        "metrics": [
          {
            "label": "Essais en moyenne",
            "value": "65 536"
          },
          {
            "label": "Cette fois",
            "value": "71 285"
          }
        ],
        "flows": [
          "nonce 71 284",
          "0000a91c…"
        ],
        "callout": "0000a91c… trouvé (essai jouet)"
      },
      {
        "title": "Un zéro de plus : 16× le travail",
        "text": [
          "Passez la cible à cinq zéros et la moyenne devient 16⁵ ≈ 1 million d'essais ; six zéros, environ 16,8 millions.",
          "Ce réglage, c'est la <b>difficulté</b>. Bitcoin l'augmente pour que le réseau entier mette environ 10 minutes par bloc."
        ],
        "subs": {
          "chk": "cible : 5 zéros"
        },
        "labels": {
          "c-b": "non : on continue"
        },
        "metrics": [
          {
            "label": "4 zéros",
            "value": "65 536"
          },
          {
            "label": "5 zéros",
            "value": "1 048 576"
          },
          {
            "label": "6 zéros",
            "value": "16,8 M"
          }
        ],
        "flows": [
          "0000f3…",
          "pas assez"
        ]
      },
      {
        "title": "Vérifier coûte un hash",
        "text": [
          "N'importe qui peut vérifier le travail : hasher une fois le bloc avec le nonce publié et regarder les premiers chiffres.",
          "Dur à trouver, trivial à vérifier : cette <b>asymétrie</b> rend la proof of work utile contre le spam et dans les blockchains."
        ],
        "takeaway": "Proof of work : coûteuse à trouver, un hash pour vérifier ; chaque zéro hexa en plus, c'est 16× plus de travail.",
        "subs": {
          "chk": "cible : 4 zéros",
          "ver": "1 hash : valide"
        },
        "metrics": [
          {
            "label": "Mineur",
            "value": "≈ 65 536 hashes"
          },
          {
            "label": "Vérificateur",
            "value": "1 hash"
          }
        ],
        "flows": [
          "nonce 71 284"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un puzzle exige un digest qui commence par 3 zéros hexa. Combien d'essais faut-il en moyenne, à peu près ?",
        "options": [
          "3",
          "48",
          "4 096",
          "65 536"
        ],
        "why": "Chaque chiffre hexa vaut 0 avec une probabilité de 1/16, donc trois zéros demandent environ 16³ = 4 096 essais."
      },
      {
        "q": "Pourquoi un vérificateur peut-il contrôler une proof of work à si bas coût ?",
        "options": [
          "Il réutilise le GPU du mineur",
          "Il ne hashe le bloc qu'une fois, avec le nonce donné",
          "Il fait confiance à la signature du mineur",
          "Il vérifie un échantillon aléatoire des essais"
        ],
        "why": "Trouver le nonce demande de nombreux essais, mais vérifier ne demande qu'un hash du bloc avec ce nonce."
      }
    ]
  }
});
