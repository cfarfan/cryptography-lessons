// Français: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkeys : se connecter avec une signature",
    "summary": "Ana se connecte à bank.example avec son téléphone : une paire de clés propre au site signe un challenge neuf lié à l'origine, donc plus de mot de passe à hameçonner ou à faire fuiter.",
    "nodes": {
      "phone": {
        "label": "Téléphone d'Ana",
        "sub": "une clé par site",
        "tag": "authentificateur"
      },
      "priv": {
        "label": "Clé privée",
        "sub": "matériel sécurisé",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "vérifié sur le téléphone"
      },
      "browser": {
        "label": "Navigateur",
        "sub": "voit la vraie origine"
      },
      "server": {
        "label": "bank.example",
        "sub": "vérifie les signatures",
        "tag": "relying party"
      },
      "db": {
        "label": "Base utilisateurs",
        "sub": "clé publique + credential ID"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "le sosie de Mallory",
        "tag": "attaquant"
      },
      "atk": {
        "label": "Attaquant",
        "sub": "a la base qui a fuité",
        "tag": "attaquant"
      }
    },
    "edges": {
      "s-d": "stocke",
      "bio-p": "déverrouille",
      "m-b": "connexion ?"
    },
    "steps": [
      {
        "title": "Inscription : une nouvelle paire de clés pour ce site",
        "text": [
          "Ana ajoute une passkey sur bank.example. Son téléphone, l'<b>authentificateur</b>, crée une toute nouvelle paire de clés rien que pour ce site.",
          "La clé privée reste dans le matériel sécurisé du téléphone. La banque, la relying party, ne stocke que la clé publique et un credential ID."
        ],
        "metrics": [
          {
            "label": "Clé publique (P-256)",
            "value": "65 o"
          },
          {
            "label": "Mots de passe stockés",
            "value": "0"
          }
        ],
        "flows": [
          "clé publique",
          "clé publique",
          null
        ]
      },
      {
        "title": "La connexion commence par un challenge neuf",
        "text": [
          "Le lendemain matin, Ana se connecte. Le serveur envoie un <b>challenge</b> : 32 octets aléatoires, créés pour cette connexion seulement.",
          "La réponse ne pourra pas être réutilisée plus tard, car la connexion suivante aura un autre challenge."
        ],
        "metrics": [
          {
            "label": "Challenge",
            "value": "32 o"
          },
          {
            "label": "Utilisé",
            "value": "une fois"
          }
        ],
        "flows": [
          "challenge",
          "challenge"
        ],
        "callout": "challenge : 7f3c 09e1 … a91e (32 o)"
      },
      {
        "title": "Face ID déverrouille la clé, sur le téléphone",
        "text": [
          "Le téléphone demande à Ana de le regarder. Cette <b>vérification de l'utilisateur</b> (Face ID, empreinte ou code de l'appareil) déverrouille la clé privée localement.",
          "Le scan du visage ne quitte jamais le téléphone. La banque apprend seulement que la vérification a eu lieu, pas à quoi ressemble Ana."
        ],
        "metrics": [
          {
            "label": "Biométrie envoyée à la banque",
            "value": "aucune"
          }
        ]
      },
      {
        "title": "Signer le challenge et l'origine",
        "text": [
          "Le navigateur ajoute l'<b>origine</b> qu'il a réellement chargée, https://bank.example. Le téléphone signe le challenge avec elle, généralement en ES256 (ECDSA P-256) ; Ed25519 est aussi accepté.",
          "Le serveur vérifie la signature avec la clé publique stockée. C'est bon : Ana est connectée."
        ],
        "takeaway": "Se connecter = signer un challenge neuf, lié à l'origine du site.",
        "subs": {
          "server": "Ana connectée"
        },
        "labels": {
          "s-d": "cherche la clé"
        },
        "metrics": [
          {
            "label": "Signature (ES256)",
            "value": "≈ 70 o"
          },
          {
            "label": "Connexion",
            "value": "OK"
          }
        ],
        "flows": [
          "signature",
          "signature"
        ],
        "callout": "signe : challenge + origine bank.example"
      },
      {
        "title": "Phishing : rien à taper, rien à voler",
        "text": [
          "Mallory envoie Ana sur bank-example.co, une copie parfaite. Le navigateur signale cette vraie origine, et le téléphone n'a pas de passkey pour elle : aucune n'est proposée.",
          "Même une signature relayée nommerait la mauvaise origine, et la banque la rejetterait. Les passkeys <b>résistent au phishing</b>."
        ],
        "subs": {
          "phone": "pas de clé pour ce site"
        },
        "metrics": [
          {
            "label": "Clés pour bank-example.co",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "origine : bank-example.co"
        ]
      },
      {
        "title": "Une fuite ne livre rien d'utile",
        "text": [
          "Des mois plus tard, la table de la banque fuit. L'attaquant obtient des clés publiques et des credential IDs : aucun <b>hash de mot de passe</b> à casser, rien pour se connecter.",
          "Les passkeys synchronisées (dans le trousseau de la plateforme) sont des copies chiffrées de bout en bout des mêmes clés privées ; la banque ne les voit jamais."
        ],
        "takeaway": "Une passkey remplace un secret partagé par une paire de clés par site : le serveur ne détient rien qui vaille d'être volé.",
        "subs": {
          "phone": "une clé par site"
        },
        "metrics": [
          {
            "label": "Hashes à casser",
            "value": "0"
          },
          {
            "label": "Connexions possibles",
            "value": "0"
          }
        ],
        "flows": [
          "clés publiques"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana ouvre une copie parfaite de sa banque sur bank-examp1e.com et touche « Se connecter avec une passkey ». Pourquoi l'attaquant ne peut-il pas entrer dans son compte ?",
        "options": [
          "Face ID détecte que la page est fausse",
          "Le challenge est chiffré, la copie ne peut donc pas le lire",
          "Le navigateur signale la fausse origine, donc sa passkey bancaire n'est pas utilisée",
          "La copie ne peut pas charger le certificat de la banque"
        ],
        "why": "Une passkey est liée au site qui l'a enregistrée, et c'est le navigateur, pas la page, qui signale l'origine. Une signature pour une origine ne sert à rien sur une autre."
      },
      {
        "q": "Une boutique qui n'utilise que des passkeys se fait voler sa table d'utilisateurs. Qu'obtient le voleur ?",
        "options": [
          "Des clés publiques et des credential IDs, qui ne permettent pas de se connecter",
          "Des hashes de mots de passe qu'un GPU peut casser hors ligne",
          "Des clés privées, chiffrées avec le PIN de chaque utilisateur",
          "Des données Face ID qui marchent sur d'autres téléphones"
        ],
        "why": "Le serveur ne stocke que des clés publiques. Se connecter exige la clé privée, qui n'a jamais quitté les appareils des utilisateurs."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth : une clé, pas votre mot de passe",
    "summary": "Une app d'impression photo obtient un token limité et de courte durée pour lire les photos d'Ana sans jamais voir son mot de passe, et PKCE rend inutile un code à usage unique volé.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "dans son navigateur"
      },
      "as": {
        "label": "photos.example",
        "sub": "connexion + consentement",
        "tag": "authorization server"
      },
      "app": {
        "label": "prints.example",
        "sub": "veut les photos d'Ana",
        "tag": "client"
      },
      "api": {
        "label": "API Photos",
        "sub": "les 2 400 photos d'Ana",
        "tag": "resource server"
      },
      "mal": {
        "label": "Mallory",
        "sub": "fausse app sur le téléphone",
        "tag": "attaquant"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 caractères aléatoires",
        "tag": "gardé par l'app"
      }
    },
    "edges": {
      "p-a": "redirection",
      "a-s": "autoriser ?",
      "s-a": "redirection",
      "a-p": "code",
      "p-s": "code",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "photos",
      "a-m": "code volé",
      "m-s": "échange"
    },
    "steps": [
      {
        "title": "Ne donnez pas votre mot de passe",
        "text": [
          "prints.example veut imprimer les photos d'Ana stockées sur photos.example. Taper son mot de passe photos dans l'app d'impression lui donnerait un accès total, pour toujours.",
          "Avec OAuth, l'app, appelée le <b>client</b>, envoie plutôt le navigateur d'Ana vers l'authorization server de photos.example."
        ],
        "metrics": [
          {
            "label": "Mot de passe vu par l'app",
            "value": "jamais"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana se connecte et approuve un scope",
        "text": [
          "Ana se connecte sur la page même de photos.example : l'app d'impression ne voit rien. Puis elle approuve un <b>scope</b> : <code>photos.read</code>.",
          "C'est tout ce que l'app obtiendra : lire ses photos, pas les supprimer, pas modifier son compte."
        ],
        "subs": {
          "as": "Ana a approuvé photos.read"
        },
        "metrics": [
          {
            "label": "Scope",
            "value": "photos.read"
          }
        ],
        "flows": [
          "Autoriser"
        ],
        "callout": "prints.example veut voir vos photos. [Autoriser]"
      },
      {
        "title": "Retour avec un code à usage unique",
        "text": [
          "photos.example redirige le navigateur vers prints.example avec un <b>authorization code</b> dans l'URL.",
          "Ce code ne donne pas encore accès. Il ne sert qu'une fois et expire en quelques minutes, car les URL finissent dans l'historique et les logs."
        ],
        "metrics": [
          {
            "label": "Utilisations du code",
            "value": "1"
          },
          {
            "label": "Durée de vie du code",
            "value": "≤ 10 min"
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Échanger le code contre un access token",
        "text": [
          "L'app envoie le code directement à l'authorization server via TLS et obtient un <b>access token</b> : valable 3 600 s, seulement pour <code>photos.read</code>.",
          "Elle appelle l'API Photos, le resource server, avec ce token. Ana peut le révoquer à tout moment sans changer son mot de passe."
        ],
        "takeaway": "Un access token est une clé limitée qui expire, pas le mot de passe de l'utilisateur.",
        "subs": {
          "app": "peut lire les photos, 1 h"
        },
        "labels": {
          "s-p": "access token"
        },
        "metrics": [
          {
            "label": "Expiration du token",
            "value": "3 600 s"
          },
          {
            "label": "Peut supprimer des photos",
            "value": "non"
          }
        ]
      },
      {
        "title": "Le piège : Mallory attrape le code",
        "text": [
          "Sur un téléphone, l'app d'impression ne peut pas cacher un client secret : n'importe qui peut la décortiquer. La fausse app de Mallory enregistre le même callback et reçoit la redirection.",
          "Par <b>interception du code</b>, elle l'échange la première et repart avec un token."
        ],
        "subs": {
          "as": "le code a l'air valide"
        },
        "metrics": [
          {
            "label": "Tokens obtenus par Mallory",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE : s'engager d'abord sur un secret",
        "text": [
          "La solution : avant la redirection, l'app crée un <b>code_verifier</b> aléatoire et le garde. Elle n'envoie que <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, méthode S256.",
          "Le challenge accompagne la requête ; le serveur le stocke à côté du code."
        ],
        "subs": {
          "as": "stocke le challenge"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Verifier envoyé",
            "value": "pas encore"
          }
        ],
        "callout": "stocké : challenge E9Mel… (S256)"
      },
      {
        "title": "Seule la vraie app peut échanger le code",
        "text": [
          "Lors de l'échange, l'app envoie le code plus le verifier. Le serveur hashe le verifier et le compare au challenge stocké : ça correspond, le token est émis.",
          "Mallory a le code mais pas le verifier, et SHA-256 ne s'inverse pas : <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE : celui qui a lancé le flux détient le verifier, donc un code volé ne sert à rien.",
        "subs": {
          "as": "le hash correspond au challenge"
        },
        "labels": {
          "m-s": "code seul",
          "p-s": "code + verifier"
        },
        "metrics": [
          {
            "label": "Tokens obtenus par Mallory",
            "value": "0"
          },
          {
            "label": "Méthode",
            "value": "S256"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vous laissez une app de TV lire vos photos (scope photos.read). Des mois plus tard, son access token fuit. Que peut faire le voleur ?",
        "options": [
          "Lire vos photos jusqu'à l'expiration du token ou sa révocation",
          "Se connecter à photos.example avec votre mot de passe",
          "Supprimer vos photos, puisque le token est lié à votre compte",
          "Rien, car les tokens sont chiffrés pour cette seule TV"
        ],
        "why": "Un access token ne porte que le scope approuvé et une expiration. Le mot de passe n'a jamais quitté photos.example, et quiconque détient un bearer token peut l'utiliser : d'où l'importance des durées de vie courtes."
      },
      {
        "q": "Une app mobile utilise PKCE avec S256. Une app malveillante intercepte la redirection et obtient l'authorization code. Pourquoi ne peut-elle pas obtenir de token ?",
        "options": [
          "Le code est chiffré avec la clé publique de la vraie app",
          "Elle ne peut pas envoyer le verifier dont le SHA-256 correspond au challenge",
          "Le code expire avant qu'une seconde app puisse l'utiliser",
          "Le serveur n'accepte que les codes venant de la même adresse IP"
        ],
        "why": "Le serveur a stocké le challenge, un hash du verifier. Échanger le code exige le verifier lui-même, que seule l'app qui a lancé le flux a jamais eu."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect : l'ID token",
    "summary": "Ana utilise « Se connecter avec accounts.example » sur shop.example : la boutique reçoit un JWT signé qui dit qui elle est, et ne s'y fie qu'après avoir vérifié la signature et les claims.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "dans son navigateur"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "signe les ID tokens",
        "tag": "OpenID provider"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "clés publiques, par kid"
      },
      "shop": {
        "label": "shop.example",
        "sub": "qui est-ce ?",
        "tag": "client"
      },
      "mal": {
        "label": "Mallory",
        "sub": "forge un token",
        "tag": "attaquant"
      },
      "hdr": {
        "label": "Header",
        "sub": "eyJhbGci…"
      },
      "pay": {
        "label": "Payload",
        "sub": "eyJpc3Mi…"
      },
      "sig": {
        "label": "Signature",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "redirection",
      "a-p": "connexion",
      "p-s": "id_token",
      "j-s": "clés publiques",
      "j-g": "vérifie",
      "m-s": "faux"
    },
    "groups": {
      "jwt": "ID token = header . payload . signature"
    },
    "steps": [
      {
        "title": "OAuth dit quoi, pas qui",
        "text": [
          "Ana clique sur « Se connecter avec accounts.example » sur shop.example. OAuth seul donnerait à la boutique un token pour une API, pas une réponse fiable à « qui est-ce ? ».",
          "<b>OpenID Connect</b> (OIDC) ajoute cette réponse : la boutique demande le scope <code>openid</code>."
        ],
        "metrics": [
          {
            "label": "Mot de passe vu par la boutique",
            "value": "jamais"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Retour avec un ID token",
        "text": [
          "Ana se connecte sur accounts.example. Après le même échange de code qu'avec OAuth, la boutique reçoit un access token plus un <b>ID token</b>.",
          "C'est la déclaration du provider : qui vient de se connecter, quand, et pour quelle app."
        ],
        "metrics": [
          {
            "label": "Tokens reçus",
            "value": "2"
          }
        ]
      },
      {
        "title": "Un JWT : trois parties et deux points",
        "text": [
          "L'ID token est un <b>JWT</b> : header.payload.signature, chaque partie encodée en base64url. Le header nomme l'algorithme, RS256, et l'ID de la clé.",
          "Encodé ne veut pas dire chiffré : quiconque a le token peut décoder et lire le payload. N'y mettez jamais de secrets."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Parties",
            "value": "3"
          },
          {
            "label": "Payload chiffré",
            "value": "non"
          }
        ],
        "callout": "décodage base64url → JSON en clair"
      },
      {
        "title": "Les claims : qui, de qui, pour qui",
        "text": [
          "Le payload contient des <b>claims</b>. iss : qui l'a émis. sub : l'ID stable d'Ana chez ce provider (utilisez-le, pas son e-mail). aud : l'app à laquelle il est destiné.",
          "exp : quand il expire. nonce : la valeur aléatoire envoyée par la boutique au départ."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "maintenant + 3 600 s"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Vérifier la signature avec le JWKS",
        "text": [
          "La boutique récupère les clés publiques du provider, le <b>JWKS</b>, prend celle dont le kid est k1 et vérifie la signature RS256, comme à l'étape 10.",
          "Elle utilise l'algorithme qu'elle attend, pas celui qu'annonce le header. Valide : accounts.example a produit ce token précis."
        ],
        "subs": {
          "sig": "RS256 · valide"
        },
        "metrics": [
          {
            "label": "Signature",
            "value": "valide"
          },
          {
            "label": "Clé",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Puis vérifier les claims",
        "text": [
          "Une signature valide prouve seulement qui l'a écrit. La boutique vérifie aussi : iss est accounts.example, aud est son propre client ID, exp est dans le futur.",
          "Et nonce correspond à ce qu'elle a envoyé, donc un vieux token ne peut pas être <b>rejoué</b>. Tout passe : Ana est connectée."
        ],
        "takeaway": "Ne faites confiance à un ID token qu'après avoir vérifié la signature et iss, aud, exp et nonce.",
        "subs": {
          "shop": "Ana = sub 24400320"
        },
        "metrics": [
          {
            "label": "iss · aud · exp · nonce",
            "value": "4 / 4"
          }
        ]
      },
      {
        "title": "Les erreurs classiques",
        "text": [
          "Mallory envoie un token avec <b>alg: none</b> et une signature vide. Une boutique qui fait confiance au header, ou qui se contente de décoder, la laisserait entrer sous n'importe quelle identité. Celle-ci attend RS256 et le rejette.",
          "Ne traitez jamais non plus un access token comme une preuve de qui s'est connecté, et ne sautez pas la vérification d'aud."
        ],
        "takeaway": "Décoder n'est pas vérifier : vérifiez d'abord la signature, avec l'algorithme que vous attendez.",
        "subs": {
          "shop": "rejeté : non signé"
        },
        "metrics": [
          {
            "label": "Connexions forgées",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (vide)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example utilise aussi « Se connecter avec accounts.example ». Son propriétaire rejoue sur shop.example l'ID token d'Ana, validement signé. Quelle vérification l'arrête ?",
        "options": [
          "La vérification de signature, car le token a été copié",
          "La vérification d'aud : le token nomme le client ID de quiz.example",
          "La vérification d'exp, car un token copié est toujours expiré",
          "Aucune : un token validement signé doit être accepté"
        ],
        "why": "La signature est authentique, et le token peut encore être frais. aud dit à quelle app le token a été émis ; un token destiné à une autre app doit être rejeté."
      },
      {
        "q": "Un développeur décode l'ID token en base64url et fait confiance à sub tant qu'exp est dans le futur. Qu'est-ce qui ne va pas ?",
        "options": [
          "sub change à chaque connexion, il ne peut donc pas identifier Ana",
          "Seul le provider peut vérifier exp, jamais l'app elle-même",
          "N'importe qui peut écrire ce payload ; non vérifié, il ne prouve rien",
          "base64url ne transporte pas le JSON de façon fiable, des claims se perdent"
        ],
        "why": "Décoder ne demande aucune clé : n'importe qui peut construire un payload avec n'importe quels sub et exp. Seule la signature, vérifiée avec la clé publique du provider, montre qu'il vient vraiment du provider."
      }
    ]
  },
  "video-drm": {
    "title": "DRM vidéo : Widevine et médias chiffrés",
    "summary": "Ana regarde un film sur stream.example : un seul fichier chiffré en AES pour tout le monde, et une licence qui remet la clé au CDM de son appareil, jamais à la page web.",
    "nodes": {
      "pack": {
        "label": "Packager",
        "sub": "chiffre une fois",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, chiffré"
      },
      "player": {
        "label": "Lecteur d'Ana",
        "sub": "web app dans le navigateur",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "Serveur de licences",
        "sub": "détient la clé du contenu",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "CDM Widevine",
        "sub": "module fermé",
        "tag": "navigateur / OS"
      },
      "disp": {
        "label": "Écran",
        "sub": "Ana regarde"
      },
      "mal": {
        "label": "Mallory",
        "sub": "veut une copie",
        "tag": "attaquant"
      }
    },
    "edges": {
      "p-c": "chiffré",
      "p-l": "clé",
      "c-pl": "segments",
      "m-d": "images",
      "d-x": "caméra",
      "m-x": "clé ?"
    },
    "steps": [
      {
        "title": "Un fichier, chiffré une fois",
        "text": [
          "stream.example chiffre le film une seule fois avec AES-128 et une clé de contenu aléatoire, via <b>Common Encryption</b> (CENC, ISO/IEC 23001-7) : le schéma <code>cenc</code> est de l'AES-CTR, <code>cbcs</code> de l'AES-CBC sur un motif de blocs.",
          "Tout le monde télécharge les mêmes octets depuis le CDN. Le fichier nomme un key ID, jamais la clé."
        ],
        "metrics": [
          {
            "label": "Clé du contenu",
            "value": "128 bits"
          },
          {
            "label": "Copies chiffrées",
            "value": "1"
          }
        ],
        "callout": "schéma cenc · KID 3f2a…9c (16 o)"
      },
      {
        "title": "Lecture : un fichier verrouillé",
        "text": [
          "Ana appuie sur lecture. Le lecteur télécharge des segments de 4 secondes et voit qu'ils sont chiffrés sous le KID 3f2a…9c.",
          "Via les <b>Encrypted Media Extensions</b> (EME) du navigateur, une API du W3C, la page transmet ce key ID à un CDM. La page elle-même ne déchiffre jamais rien."
        ],
        "metrics": [
          {
            "label": "Segment",
            "value": "4 s"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "Le CDM demande une licence",
        "text": [
          "Le <b>CDM</b> (Content Decryption Module), ici Widevine, est un module fermé livré avec le navigateur ou l'OS. Il construit une demande de licence pour ce key ID.",
          "L'app ne fait que relayer ce blob opaque au serveur de licences ; elle ne peut ni le lire ni le modifier."
        ],
        "metrics": [
          {
            "label": "Demande lisible par l'app",
            "value": "non"
          }
        ],
        "flows": [
          "demande",
          "demande"
        ]
      },
      {
        "title": "Une licence, emballée pour cet appareil",
        "text": [
          "Le serveur vérifie l'abonnement d'Ana, puis renvoie une <b>licence</b> : la clé du contenu chiffrée pour que seul son CDM puisse la déballer, plus des règles comme une expiration.",
          "L'app la transmet avec <code>session.update()</code>. Elle a eu la licence en main, mais jamais la clé utilisable."
        ],
        "takeaway": "Chiffrer une fois pour tous ; n'envoyer à chaque appareil qu'une licence que lui seul peut ouvrir.",
        "subs": {
          "lic": "abonnement actif",
          "cdm": "a la clé du contenu"
        },
        "metrics": [
          {
            "label": "Clé vue par l'app",
            "value": "aucune"
          }
        ],
        "flows": [
          "licence",
          "licence"
        ]
      },
      {
        "title": "L1 : déchiffrer et décoder en matériel",
        "text": [
          "Sur un appareil Widevine <b>L1</b>, déchiffrement et décodage se font dans un environnement d'exécution de confiance (TEE), et les images vont directement à l'écran.",
          "La clé et les images décodées n'atteignent jamais l'app ni l'OS normal. Les services diffusent ici jusqu'en 4K."
        ],
        "subs": {
          "cdm": "L1 · dans un TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Niveau de sécurité",
            "value": "L1"
          },
          {
            "label": "Qualité max",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3 : logiciel seul, plafond plus bas",
        "text": [
          "Sans ce matériel, comme dans beaucoup de navigateurs de bureau, le CDM tourne en <b>L3</b> : du logiciel en mémoire ordinaire, protégé surtout par l'obfuscation.",
          "Sa clé est plus facile à extraire, donc les services plafonnent souvent L3 entre 480p et 720p."
        ],
        "subs": {
          "cdm": "L3 · logiciel",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Niveau de sécurité",
            "value": "L3"
          },
          {
            "label": "Qualité max",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Pour être honnête : le DRM augmente le coût",
        "text": [
          "Mallory peut toujours filmer l'écran avec une caméra, et des clés L3 ont déjà été extraites. Le DRM ne rend pas la copie impossible.",
          "Il <b>augmente le coût</b> : pas de copier-coller du fichier, des clés par appareil, et la meilleure qualité seulement sur les appareils protégés par le matériel."
        ],
        "takeaway": "DRM = AES + remise de la clé à du code de confiance ; il ralentit la copie, il ne l'empêche pas.",
        "subs": {
          "cdm": "L1 · dans un TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Copie",
            "value": "plus dure, pas impossible"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un service a 2 millions d'abonnés. Combien de copies chiffrées d'un film stocke-t-il avec CENC ?",
        "options": [
          "Une par abonné, chacune sous sa propre clé",
          "Une par type d'appareil : TV, téléphone et navigateur",
          "Une, partagée par tous ; chaque appareil reçoit sa propre licence",
          "Aucune : le CDN chiffre chaque flux à la volée"
        ],
        "why": "Common Encryption chiffre le fichier une fois sous une clé de contenu. Le contrôle par utilisateur et par appareil passe par la licence, qui emballe cette clé pour un CDM."
      },
      {
        "q": "Une page de streaming utilise EME avec Widevine. Où la vidéo déchiffrée existe-t-elle sur un appareil L1 ?",
        "options": [
          "Dans le JavaScript de la page, qui passe les images à l'élément vidéo",
          "Dans l'environnement de confiance, en route vers l'écran",
          "Sur le serveur de licences, qui diffuse des images déchiffrées",
          "Dans le cache du navigateur, déchiffrée après le premier visionnage"
        ],
        "why": "L'app ne fait que relayer des demandes et des licences opaques. En L1, le CDM déchiffre et décode dans un TEE : ni la clé ni les images n'atteignent la page ou l'OS."
      }
    ]
  }
});
