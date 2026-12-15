// Français: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman avec de la peinture",
    "summary": "Ana et Ben conviennent d'une couleur secrète via le Wi-Fi d'un café pendant qu'Eve voit chaque pot de peinture envoyé : mélanger est facile, démélanger ne l'est pas.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "portable au café"
      },
      "wifi": {
        "label": "Wi-Fi du café",
        "sub": "tout le monde écoute",
        "tag": "réseau"
      },
      "ben": {
        "label": "Ben",
        "sub": "portable au café"
      },
      "base": {
        "label": "Base publique",
        "sub": "jaune · connu de tous"
      },
      "eve": {
        "label": "Eve",
        "sub": "copie chaque mélange",
        "tag": "attaquant"
      }
    },
    "edges": {
      "w-e": "copie"
    },
    "steps": [
      {
        "title": "Deux inconnus, un réseau ouvert",
        "text": [
          "Ana et Ben veulent chiffrer leur conversation, il leur faut donc la même clé secrète. Ils ne se sont jamais vus, et tout ce qu'ils envoient passe par le Wi-Fi du café.",
          "Deux personnes peuvent-elles convenir d'un secret pendant que tout le monde écoute ? C'est l'<b>échange de clés</b>."
        ],
        "metrics": [
          {
            "label": "Secret commun",
            "value": "pas encore"
          },
          {
            "label": "Canal privé",
            "value": "aucun"
          }
        ]
      },
      {
        "title": "Partir d'une couleur publique",
        "text": [
          "Imaginez les secrets comme de la peinture. Tous deux choisissent, en public, une <b>couleur de base</b> : jaune.",
          "Rien n'est encore caché. N'importe qui au café peut connaître la base."
        ],
        "flows": [
          "jaune",
          "jaune"
        ]
      },
      {
        "title": "Chacun y mêle une couleur privée",
        "text": [
          "Ana ajoute une <b>couleur privée</b>, du rouge, qu'elle n'envoie jamais. Ben ajoute du bleu. Ana a maintenant de l'orange, Ben du vert.",
          "Mélanger prend une seconde. Séparer un mélange en ses couleurs est pratiquement impossible."
        ],
        "takeaway": "Facile dans un sens, dur à défaire : toute l'astuce tient dans cette asymétrie.",
        "subs": {
          "ana": "rouge secret · mélange orange",
          "ben": "bleu secret · mélange vert"
        }
      },
      {
        "title": "Échanger les mélanges en public",
        "text": [
          "Ils envoient leurs mélanges via le Wi-Fi. Eve copie les deux : elle a maintenant du jaune, de l'orange et du vert.",
          "Aucun souci. Les <b>valeurs publiques</b> sont faites pour être vues."
        ],
        "subs": {
          "eve": "a jaune, orange, vert"
        },
        "flows": [
          "orange",
          "orange",
          "vert",
          "vert",
          "copie"
        ]
      },
      {
        "title": "Ajouter encore une fois son secret",
        "text": [
          "Ana verse son rouge dans le vert de Ben. Ben verse son bleu dans l'orange d'Ana.",
          "Les deux pots contiennent maintenant jaune + rouge + bleu : le même marron. Ce marron est leur <b>secret commun</b>."
        ],
        "takeaway": "Les trois mêmes couleurs, dans un autre ordre, donnent le même résultat.",
        "subs": {
          "ana": "vert + rouge = marron",
          "ben": "orange + bleu = marron"
        },
        "metrics": [
          {
            "label": "Secret commun",
            "value": "marron"
          }
        ]
      },
      {
        "title": "Eve a tous les pots sauf le bon",
        "text": [
          "Eve pourrait mélanger l'orange et le vert, mais ça fait deux jaunes : la mauvaise teinte. Pour obtenir le marron, elle devrait extraire le rouge ou le bleu d'un mélange, ce qu'elle ne peut pas faire.",
          "Dans le vrai Diffie–Hellman, la peinture, ce sont des nombres, et démélanger est un <b>problème mathématique difficile</b>."
        ],
        "takeaway": "Diffie–Hellman : publiez les mélanges, gardez les ingrédients, tous deux obtiennent un même secret.",
        "subs": {
          "eve": "orange + vert = mauvaise teinte"
        },
        "metrics": [
          {
            "label": "Secret commun",
            "value": "marron"
          },
          {
            "label": "Eve",
            "value": "bloquée"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dans la version peinture, quel élément Ana ne doit-elle jamais envoyer sur le Wi-Fi ?",
        "options": [
          "Le jaune de base",
          "Son mélange orange",
          "Son rouge privé",
          "Le mélange vert de Ben"
        ],
        "why": "La base et les mélanges sont publics par conception. Seul l'ingrédient privé reste à la maison ; c'est lui dont Eve aurait besoin."
      },
      {
        "q": "Pourquoi Eve ne peut-elle pas simplement mélanger les deux mélanges publics pour obtenir le secret ?",
        "options": [
          "Le résultat contient deux fois la base, donc ce n'est pas la bonne valeur",
          "Mélanger est trop lent pour elle",
          "Le Wi-Fi chiffre les mélanges",
          "Elle ne connaît pas la base"
        ],
        "why": "orange + vert = jaune + jaune + rouge + bleu. Le secret exige exactement une base, elle devrait donc démélanger, ce qui est le sens difficile."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman avec des nombres",
    "summary": "La peinture devient des puissances modulaires : avec les nombres jouets p = 23 et g = 5, Ana et Ben obtiennent tous deux le secret 2, et Eve se heurte à un logarithme discret.",
    "nodes": {
      "params": {
        "label": "Paramètres publics",
        "sub": "p = 23 (premier) · g = 5"
      },
      "ana": {
        "label": "Ana",
        "sub": "privé a = 6"
      },
      "ben": {
        "label": "Ben",
        "sub": "privé b = 15"
      },
      "eve": {
        "label": "Eve",
        "sub": "connaît p et g",
        "tag": "attaquant"
      }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "intercepté",
      "b-e": "intercepté"
    },
    "steps": [
      {
        "title": "Nombres publics, nombres privés",
        "text": [
          "La peinture devient de l'arithmétique. Tout le monde connaît un nombre premier <code>p = 23</code> et une base <code>g = 5</code>. Ce sont des tailles jouets, pour que vous puissiez vérifier les calculs.",
          "Ana choisit un <b>exposant privé</b> <code>a = 6</code> ; Ben choisit <code>b = 15</code>. Aucun des deux n'est jamais envoyé."
        ],
        "metrics": [
          {
            "label": "p (jouet)",
            "value": "23"
          },
          {
            "label": "Vrai p",
            "value": "2048+ bits"
          }
        ],
        "flows": [
          "p, g",
          "p, g"
        ]
      },
      {
        "title": "Mélanger : élever g à son secret",
        "text": [
          "Ana calcule <code>A = g^a mod p</code> : 5<sup>6</sup> = 15 625, et 15 625 mod 23 = 8. Ben obtient <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> ne garde que le reste : les nombres ne dépassent jamais p et l'exposant est caché."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15 625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "Échanger A et B au grand jour",
        "text": [
          "Ana envoie 8, Ben envoie 19. Eve enregistre les deux. Ce sont les <b>clés publiques</b> de cet échange.",
          "Eve connaît maintenant p, g, A et B : tout sauf a et b."
        ],
        "subs": {
          "eve": "connaît 23, 5, 8, 19"
        },
        "flows": [
          null,
          null,
          "copie",
          "copie"
        ]
      },
      {
        "title": "Les deux tombent sur le même nombre",
        "text": [
          "Ana calcule <code>B^a = 19^6 mod 23 = 2</code>. Ben calcule <code>A^b = 8^15 mod 23 = 2</code>.",
          "Les deux valent <code>g^(a·b) mod p</code>, juste dans un ordre différent. 2 est le <b>secret commun</b> ; son hash devient la clé AES."
        ],
        "takeaway": "(g^b)^a = (g^a)^b : le même secret, calculé de chaque côté.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          {
            "label": "Secret commun",
            "value": "2"
          },
          {
            "label": "Envoyé sur le réseau",
            "value": "jamais"
          }
        ]
      },
      {
        "title": "Eve doit défaire une puissance",
        "text": [
          "Pour obtenir le secret, Eve a besoin de a : le nombre tel que <code>5^a mod 23 = 8</code>. Le trouver, c'est le problème du <b>logarithme discret</b>.",
          "Avec p = 23, elle essaie simplement les 22 exposants. Les nombres jouets tombent instantanément."
        ],
        "subs": {
          "eve": "trouver a : 5^a mod 23 = 8"
        },
        "metrics": [
          {
            "label": "Essais pour p = 23",
            "value": "≤ 22"
          }
        ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Les vraies tailles rendent ça sans espoir",
        "text": [
          "Le vrai Diffie–Hellman utilise un nombre premier de <b>2048 bits</b> ou plus : un nombre de 617 chiffres. Même les meilleurs algorithmes connus ne peuvent pas calculer ce logarithme en un temps utile.",
          "Le Diffie–Hellman sur courbes elliptiques (X25519) offre la même sécurité avec des clés bien plus petites."
        ],
        "takeaway": "Diffie–Hellman est sûr car l'exponentiation mod p est facile et son inverse, le log discret, ne l'est pas.",
        "subs": {
          "eve": "p a 617 chiffres : bloquée"
        },
        "metrics": [
          {
            "label": "p (réel)",
            "value": "2048 bits"
          },
          {
            "label": "Sécurité",
            "value": "≈ 112 bits"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Essai jouet : p = 23, g = 5, le a d'Ana = 2, le b de Ben = 3. Que vaut A, la valeur qu'envoie Ana ?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. C'est le reste de la division par p qui est envoyé."
      },
      {
        "q": "Eve a p, g, A et B. Quel problème doit-elle résoudre pour obtenir le secret commun ?",
        "options": [
          "Factoriser p en nombres premiers",
          "Trouver a à partir de g^a mod p = A (logarithme discret)",
          "Inverser une fonction de hash",
          "Deviner directement la clé AES"
        ],
        "why": "Connaître a (ou b) lui permet de calculer le secret. Retrouver un exposant à partir de g^a mod p, c'est le problème du log discret, infaisable à 2048 bits."
      }
    ]
  },
  "mitm": {
    "title": "Le man in the middle",
    "summary": "Sur un faux hotspot d'hôtel, Mallory mène un échange Diffie–Hellman avec Ana et un autre avec Ben, puis lit tout ce qui passe entre eux, jusqu'à ce que Ben signe sa moitié.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "envoie A"
      },
      "mal": {
        "label": "Mallory",
        "sub": "gère le hotspot",
        "tag": "attaquant"
      },
      "ben": {
        "label": "Ben",
        "sub": "envoie B"
      },
      "cert": {
        "label": "Certificat de Ben",
        "sub": "garantit sa clé de signature"
      }
    },
    "edges": {
      "c-a": "vérifie"
    },
    "steps": [
      {
        "title": "La moitié d'Ana part au mauvais endroit",
        "text": [
          "Ana rejoint le Wi-Fi « Hotel_Guest ». C'est le portable de Mallory. Ana lance un Diffie–Hellman avec Ben et envoie sa valeur A.",
          "Le Diffie–Hellman de base est <b>non authentifié</b> : rien dans A ou B ne dit qui l'a envoyé."
        ],
        "metrics": [
          {
            "label": "Preuve de l'envoyeur de A",
            "value": "aucune"
          }
        ],
        "flows": [
          "A"
        ]
      },
      {
        "title": "Mallory se fait passer pour Ana",
        "text": [
          "Mallory garde A et envoie à Ben sa propre valeur, M, comme si elle venait d'Ana.",
          "Ben n'a aucun moyen de distinguer M d'un vrai A : ce ne sont que des nombres. Cette <b>substitution</b> est le cœur de l'attaque."
        ],
        "subs": {
          "ben": "croit que M vient d'Ana"
        },
        "flows": [
          "M (comme Ana)"
        ]
      },
      {
        "title": "Mallory se fait passer pour Ben",
        "text": [
          "Ben répond avec B. Mallory le garde et envoie M à Ana comme si c'était celui de Ben.",
          "Chaque côté termine un <b>échange d'apparence normale</b>. Aucune erreur n'apparaît nulle part."
        ],
        "subs": {
          "ana": "croit que M vient de Ben"
        },
        "flows": [
          "B",
          "M (comme Ben)"
        ]
      },
      {
        "title": "Deux clés, une au milieu",
        "text": [
          "Ana partage la clé K1 avec Mallory ; Ben partage K2 avec Mallory. Ana et Ben ne partagent rien.",
          "Mallory détient les deux clés : c'est le <b>man in the middle</b>."
        ],
        "takeaway": "Les maths ont parfaitement marché. Simplement avec la mauvaise personne.",
        "subs": {
          "ana": "clé K1 (avec Mallory)",
          "ben": "clé K2 (avec Mallory)",
          "mal": "détient K1 et K2"
        },
        "metrics": [
          {
            "label": "Clés créées",
            "value": "2"
          },
          {
            "label": "Partagées par Ana et Ben",
            "value": "0"
          }
        ]
      },
      {
        "title": "Déchiffrer, lire, rechiffrer, relayer",
        "text": [
          "Ana envoie un message sous K1. Mallory le déchiffre, le lit ou le modifie, le rechiffre sous K2 et le transmet.",
          "Les deux côtés voient une conversation chiffrée qui marche. Ce <b>relais</b> silencieux peut durer des heures."
        ],
        "flows": [
          "message K1",
          "message K2"
        ],
        "callout": "« Le code de la porte est 4417 » : lu, puis transmis"
      },
      {
        "title": "La solution : Ben signe sa moitié",
        "text": [
          "Ben signe B avec une clé privée de long terme, et son <b>certificat</b> dit à Ana quelle clé est vraiment la sienne. Mallory ne peut pas signer M au nom de Ben, donc Ana le rejette.",
          "Signatures et certificats arrivent aux étapes 10 et 11."
        ],
        "takeaway": "L'échange de clés apporte le secret ; seule l'authentification vous dit avec qui vous le partagez.",
        "subs": {
          "ana": "rejette M : pas signé par Ben",
          "ben": "signe B"
        },
        "metrics": [
          {
            "label": "Preuve de l'envoyeur de B",
            "value": "signature"
          }
        ],
        "flows": [
          "clé de Ben",
          "M, signature invalide"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un échange Diffie–Hellman se termine sans erreur des deux côtés. Qu'est-ce que cela prouve ?",
        "options": [
          "Personne n'écoutait",
          "Chaque côté partage une clé avec quelqu'un, pas forcément avec l'autre",
          "La clé commune fait 2048 bits",
          "La connexion est authentifiée"
        ],
        "why": "Un man in the middle produit deux échanges parfaitement valides. Sans signatures, le succès ne dit rien sur qui est à l'autre bout."
      },
      {
        "q": "Quel changement arrête le man in the middle ?",
        "options": [
          "Utiliser un nombre premier p plus grand",
          "Faire l'échange deux fois",
          "Hasher le secret commun avant usage",
          "Signer les valeurs DH avec une clé que l'autre côté peut vérifier"
        ],
        "why": "L'attaque échange les valeurs publiques. Une signature liée à une identité connue rend la substitution détectable ; des nombres plus grands ou un hash en plus, non."
      }
    ]
  }
});
