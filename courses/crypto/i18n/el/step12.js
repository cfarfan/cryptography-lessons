// Ελληνικά: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkeys: σύνδεση με υπογραφή",
    "summary": "Η Ana συνδέεται στο bank.example με το κινητό της: ένα ζεύγος κλειδιών ανά site υπογράφει ένα νέο challenge δεμένο με το origin, οπότε δεν υπάρχει κωδικός για phishing ή διαρροή.",
    "nodes": {
      "phone": { "label": "Κινητό Ana", "sub": "ένα κλειδί ανά site", "tag": "authenticator" },
      "priv": { "label": "Ιδιωτικό κλειδί", "sub": "ασφαλές hardware", "tag": "bank.example" },
      "bio": { "label": "Face ID", "sub": "ελέγχεται στο κινητό" },
      "browser": { "label": "Browser", "sub": "βλέπει το πραγματικό origin" },
      "server": { "label": "bank.example", "sub": "επαληθεύει υπογραφές", "tag": "relying party" },
      "db": { "label": "Βάση χρηστών", "sub": "δημόσιο κλειδί + credential ID" },
      "mal": { "label": "bank-example.co", "sub": "αντίγραφο της Mallory", "tag": "επιτιθέμενη" },
      "atk": { "label": "Επιτιθέμενος", "sub": "έχει τη βάση που διέρρευσε", "tag": "επιτιθέμενος" }
    },
    "edges": { "s-d": "αποθήκευση", "bio-p": "ξεκλείδωμα", "m-b": "σύνδεση;" },
    "steps": [
      {
        "title": "Εγγραφή: νέο ζεύγος κλειδιών για αυτό το site",
        "text": [
          "Η Ana προσθέτει ένα passkey στο bank.example. Το κινητό της, ο <b>authenticator</b>, φτιάχνει ένα ολοκαίνουργιο ζεύγος κλειδιών μόνο για αυτό το site.",
          "Το ιδιωτικό κλειδί μένει στο ασφαλές hardware του κινητού. Η τράπεζα, το relying party, αποθηκεύει μόνο το δημόσιο κλειδί και ένα credential ID."
        ],
        "metrics": [
          { "label": "Δημόσιο κλειδί (P-256)", "value": "65 B" },
          { "label": "Αποθηκευμένοι κωδικοί", "value": "0" }
        ],
        "flows": [ "δημόσιο κλειδί", "δημόσιο κλειδί", null ]
      },
      {
        "title": "Η σύνδεση ξεκινά με νέο challenge",
        "text": [
          "Το επόμενο πρωί η Ana συνδέεται. Ο server στέλνει ένα <b>challenge</b>: 32 τυχαία bytes, φτιαγμένα μόνο για αυτή τη σύνδεση.",
          "Ό,τι το απαντήσει δεν ξαναχρησιμοποιείται αργότερα, γιατί η επόμενη σύνδεση παίρνει άλλο challenge."
        ],
        "metrics": [ { "label": "Challenge", "value": "32 B" }, { "label": "Χρήση", "value": "μία φορά" } ],
        "flows": [ "challenge", "challenge" ],
        "callout": "challenge: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Το Face ID ξεκλειδώνει το κλειδί, στο κινητό",
        "text": [
          "Το κινητό ζητά από την Ana να το κοιτάξει. Αυτό το <b>user verification</b> (Face ID, δακτυλικό αποτύπωμα ή PIN συσκευής) ξεκλειδώνει τοπικά το ιδιωτικό κλειδί.",
          "Η σάρωση του προσώπου δεν φεύγει ποτέ από το κινητό. Η τράπεζα μαθαίνει μόνο ότι έγινε επαλήθευση, όχι πώς είναι το πρόσωπο της Ana."
        ],
        "metrics": [ { "label": "Βιομετρικά προς τράπεζα", "value": "κανένα" } ]
      },
      {
        "title": "Υπόγραψε το challenge και το origin",
        "text": [
          "Ο browser προσθέτει το <b>origin</b> που πραγματικά φόρτωσε, https://bank.example. Το κινητό υπογράφει το challenge μαζί με αυτό, συνήθως με ES256 (ECDSA P-256)· επιτρέπεται και Ed25519.",
          "Ο server ελέγχει την υπογραφή με το αποθηκευμένο δημόσιο κλειδί. Επαληθεύεται: η Ana μπήκε."
        ],
        "takeaway": "Σύνδεση = υπογραφή ενός νέου challenge, δεμένου με το origin του site.",
        "subs": { "server": "η Ana συνδέθηκε" },
        "labels": { "s-d": "βρες το κλειδί" },
        "metrics": [ { "label": "Υπογραφή (ES256)", "value": "≈ 70 B" }, { "label": "Σύνδεση", "value": "OK" } ],
        "flows": [ "υπογραφή", "υπογραφή" ],
        "callout": "υπογράφει: challenge + origin bank.example"
      },
      {
        "title": "Phishing: τίποτα να πληκτρολογήσεις, τίποτα να κλαπεί",
        "text": [
          "Η Mallory στέλνει την Ana στο bank-example.co, ένα τέλειο αντίγραφο. Ο browser αναφέρει αυτό το πραγματικό origin, και το κινητό δεν έχει passkey για αυτό, οπότε δεν προτείνει κανένα.",
          "Ακόμα και μια υπογραφή που προωθείται θα ανέφερε λάθος origin, οπότε η τράπεζα θα την απέρριπτε. Τα passkeys είναι <b>phishing-resistant</b>."
        ],
        "subs": { "phone": "κανένα κλειδί για αυτό το site" },
        "metrics": [ { "label": "Κλειδιά για bank-example.co", "value": "0" } ],
        "flows": [ null, "origin: bank-example.co" ]
      },
      {
        "title": "Μια παραβίαση δεν διαρρέει τίποτα χρήσιμο",
        "text": [
          "Μήνες μετά διαρρέει ο πίνακας της τράπεζας. Ο επιτιθέμενος παίρνει δημόσια κλειδιά και credential IDs: κανένα <b>password hash</b> για σπάσιμο, τίποτα για σύνδεση.",
          "Τα συγχρονισμένα passkeys (στο keychain της πλατφόρμας) είναι end-to-end κρυπτογραφημένα αντίγραφα των ίδιων ιδιωτικών κλειδιών· η τράπεζα δεν τα βλέπει ποτέ."
        ],
        "takeaway": "Ένα passkey αλλάζει ένα κοινό μυστικό με ένα ζεύγος κλειδιών ανά site: ο server δεν κρατά τίποτα που αξίζει να κλαπεί.",
        "subs": { "phone": "ένα κλειδί ανά site" },
        "metrics": [ { "label": "Hashes για σπάσιμο", "value": "0" }, { "label": "Δυνατές συνδέσεις", "value": "0" } ],
        "flows": [ "δημόσια κλειδιά" ]
      }
    ],
    "quiz": [
      {
        "q": "Η Ana ανοίγει ένα τέλειο αντίγραφο της τράπεζάς της στο bank-examp1e.com και πατά \"Σύνδεση με passkey\". Γιατί ο επιτιθέμενος δεν μπαίνει στον λογαριασμό της;",
        "options": [
          "Το Face ID καταλαβαίνει ότι η σελίδα είναι ψεύτικη",
          "Το challenge είναι κρυπτογραφημένο, οπότε το αντίγραφο δεν το διαβάζει",
          "Ο browser αναφέρει το ψεύτικο origin, οπότε το passkey της τράπεζας δεν χρησιμοποιείται",
          "Το αντίγραφο δεν φορτώνει το πιστοποιητικό της τράπεζας"
        ],
        "why": "Ένα passkey είναι δεμένο με το site που το κατέγραψε, και το origin το αναφέρει ο browser, όχι η σελίδα. Μια υπογραφή για ένα origin είναι άχρηστη σε άλλο."
      },
      {
        "q": "Σε ένα κατάστημα που χρησιμοποιεί μόνο passkeys κλέβεται ο πίνακας χρηστών. Τι παίρνει ο κλέφτης;",
        "options": [
          "Δημόσια κλειδιά και credential IDs, που δεν κάνουν σύνδεση",
          "Password hashes που μια GPU σπάει offline",
          "Ιδιωτικά κλειδιά, κρυπτογραφημένα με το PIN κάθε χρήστη",
          "Δεδομένα Face ID που δουλεύουν σε άλλα κινητά"
        ],
        "why": "Ο server αποθηκεύει μόνο δημόσια κλειδιά. Η σύνδεση θέλει το ιδιωτικό κλειδί, που δεν έφυγε ποτέ από τις συσκευές των χρηστών."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: ένα κλειδί, όχι ο κωδικός σου",
    "summary": "Μια εφαρμογή εκτύπωσης φωτογραφιών παίρνει ένα περιορισμένο, βραχύβιο token για να διαβάσει τις φωτογραφίες της Ana χωρίς να δει ποτέ τον κωδικό της, και το PKCE κάνει άχρηστο έναν κλεμμένο κωδικό μίας χρήσης.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "στον browser της" },
      "as": { "label": "photos.example", "sub": "σύνδεση + συναίνεση", "tag": "authorization server" },
      "app": { "label": "prints.example", "sub": "θέλει τις φωτό της Ana", "tag": "client" },
      "api": { "label": "Photos API", "sub": "2.400 φωτό της Ana", "tag": "resource server" },
      "mal": { "label": "Mallory", "sub": "ψεύτικη app στο κινητό", "tag": "επιτιθέμενη" },
      "ver": { "label": "code_verifier", "sub": "64 τυχαίοι χαρακτήρες", "tag": "τον κρατά η app" }
    },
    "edges": {
      "p-a": "redirect",
      "a-s": "authorize;",
      "s-a": "redirect",
      "a-p": "code",
      "p-s": "code",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "φωτό",
      "a-m": "κλεμμένο code",
      "m-s": "εξαργύρωση"
    },
    "steps": [
      {
        "title": "Μη δίνεις τον κωδικό σου",
        "text": [
          "Το prints.example θέλει να τυπώσει τις φωτογραφίες της Ana από το photos.example. Αν πληκτρολογούσε τον κωδικό της στην εφαρμογή εκτύπωσης, θα της έδινε πλήρη πρόσβαση, για πάντα.",
          "Με OAuth η εφαρμογή, που λέγεται <b>client</b>, στέλνει αντί γι' αυτό τον browser της Ana στον authorization server του photos.example."
        ],
        "metrics": [ { "label": "Κωδικός που βλέπει η app", "value": "ποτέ" } ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Η Ana συνδέεται και εγκρίνει ένα scope",
        "text": [
          "Η Ana συνδέεται στη σελίδα του ίδιου του photos.example, οπότε η εφαρμογή εκτύπωσης δεν βλέπει τίποτα. Μετά εγκρίνει ένα <b>scope</b>: <code>photos.read</code>.",
          "Μόνο αυτό θα πάρει η εφαρμογή: ανάγνωση των φωτογραφιών της, όχι διαγραφή, όχι αλλαγές στον λογαριασμό της."
        ],
        "subs": { "as": "η Ana ενέκρινε photos.read" },
        "metrics": [ { "label": "Scope", "value": "photos.read" } ],
        "flows": [ "Έγκριση" ],
        "callout": "Το prints.example θέλει να δει τις φωτογραφίες σου. [Έγκριση]"
      },
      {
        "title": "Επιστροφή με κωδικό μίας χρήσης",
        "text": [
          "Το photos.example στέλνει τον browser πίσω στο prints.example με ένα <b>authorization code</b> στο URL.",
          "Ο κωδικός δεν είναι ακόμα πρόσβαση. Δουλεύει μία φορά και λήγει σε λίγα λεπτά, γιατί τα URLs καταλήγουν σε ιστορικό και logs."
        ],
        "metrics": [ { "label": "Χρήσεις code", "value": "1" }, { "label": "Διάρκεια code", "value": "≤ 10 λεπτά" } ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Άλλαξε τον κωδικό με ένα access token",
        "text": [
          "Η εφαρμογή στέλνει τον κωδικό κατευθείαν στον authorization server μέσω TLS και παίρνει ένα <b>access token</b>: ισχύει 3.600 s, μόνο για <code>photos.read</code>.",
          "Καλεί το Photos API, τον resource server, με αυτό το token. Η Ana μπορεί να το ανακαλέσει όποτε θέλει χωρίς να αλλάξει τον κωδικό της."
        ],
        "takeaway": "Ένα access token είναι περιορισμένο κλειδί που λήγει, όχι ο κωδικός του χρήστη.",
        "subs": { "app": "διαβάζει φωτό, 1 ώρα" },
        "labels": { "s-p": "access token" },
        "metrics": [
          { "label": "Λήξη token", "value": "3.600 s" },
          { "label": "Διαγραφή φωτό", "value": "όχι" }
        ]
      },
      {
        "title": "Η παγίδα: η Mallory αρπάζει τον κωδικό",
        "text": [
          "Σε κινητό, η εφαρμογή εκτύπωσης δεν μπορεί να κρύψει ένα client secret: οποιοσδήποτε την ξεπακετάρει. Η ψεύτικη εφαρμογή της Mallory δηλώνει το ίδιο callback και παίρνει το redirect.",
          "Με <b>code interception</b>, εξαργυρώνει πρώτη τον κωδικό και φεύγει με ένα token."
        ],
        "subs": { "as": "ο code φαίνεται έγκυρος" },
        "metrics": [ { "label": "Tokens για Mallory", "value": "1" } ]
      },
      {
        "title": "PKCE: δεσμεύσου πρώτα σε ένα μυστικό",
        "text": [
          "Λύση: πριν το redirect, η εφαρμογή φτιάχνει ένα τυχαίο <b>code_verifier</b> και το κρατά. Στέλνει μόνο <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, μέθοδος S256.",
          "Το challenge ταξιδεύει μαζί με το request· ο server το αποθηκεύει δίπλα στον κωδικό."
        ],
        "subs": { "as": "αποθηκεύει το challenge" },
        "labels": { "p-a": "+ code_challenge", "a-s": "+ code_challenge" },
        "metrics": [ { "label": "Verifier στάλθηκε", "value": "όχι ακόμα" } ],
        "callout": "αποθηκεύτηκε: challenge E9Mel… (S256)"
      },
      {
        "title": "Μόνο η πραγματική εφαρμογή εξαργυρώνει",
        "text": [
          "Στην ανταλλαγή η εφαρμογή στέλνει τον κωδικό συν τον verifier. Ο server κάνει hash τον verifier και τον συγκρίνει με το αποθηκευμένο challenge: ταιριάζει, το token εκδίδεται.",
          "Η Mallory έχει τον κωδικό αλλά όχι τον verifier, και το SHA-256 δεν τρέχει ανάποδα: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: όποιος ξεκίνησε τη ροή κρατά τον verifier, οπότε ένας κλεμμένος κωδικός είναι άχρηστος.",
        "subs": { "as": "το hash ταιριάζει" },
        "labels": { "m-s": "μόνο code", "p-s": "code + verifier" },
        "metrics": [ { "label": "Tokens για Mallory", "value": "0" }, { "label": "Μέθοδος", "value": "S256" } ]
      }
    ],
    "quiz": [
      {
        "q": "Αφήνεις μια εφαρμογή TV να διαβάζει τις φωτογραφίες σου (scope photos.read). Μήνες μετά το access token της διαρρέει. Τι μπορεί να κάνει ο κλέφτης;",
        "options": [
          "Να διαβάζει τις φωτογραφίες σου μέχρι να λήξει το token ή να το ανακαλέσεις",
          "Να συνδεθεί στο photos.example με τον κωδικό σου",
          "Να σβήσει τις φωτογραφίες σου, αφού το token είναι δεμένο με τον λογαριασμό σου",
          "Τίποτα, γιατί τα tokens είναι κρυπτογραφημένα για εκείνη την TV"
        ],
        "why": "Ένα access token έχει μόνο το scope που ενέκρινες και μια λήξη. Ο κωδικός δεν έφυγε ποτέ από το photos.example, και όποιος έχει ένα bearer token μπορεί να το χρησιμοποιήσει, γι' αυτό μετράει η μικρή διάρκεια."
      },
      {
        "q": "Μια εφαρμογή κινητού χρησιμοποιεί PKCE με S256. Μια κακόβουλη εφαρμογή υποκλέπτει το redirect και παίρνει το authorization code. Γιατί δεν παίρνει token;",
        "options": [
          "Ο κωδικός είναι κρυπτογραφημένος με το δημόσιο κλειδί της πραγματικής εφαρμογής",
          "Δεν μπορεί να στείλει τον verifier που το SHA-256 του ταιριάζει με το challenge",
          "Ο κωδικός λήγει πριν τον χρησιμοποιήσει δεύτερη εφαρμογή",
          "Ο server δέχεται κωδικούς μόνο από την ίδια IP"
        ],
        "why": "Ο server αποθήκευσε το challenge, ένα hash του verifier. Η εξαργύρωση του κωδικού θέλει τον ίδιο τον verifier, που τον είχε μόνο η εφαρμογή που ξεκίνησε τη ροή."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: το ID token",
    "summary": "Η Ana χρησιμοποιεί το \"Σύνδεση με accounts.example\" στο shop.example: το κατάστημα παίρνει ένα υπογεγραμμένο JWT που λέει ποια είναι, και το εμπιστεύεται μόνο αφού ελέγξει την υπογραφή και τα claims.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "στον browser της" },
      "prov": { "label": "accounts.example", "sub": "υπογράφει ID tokens", "tag": "OpenID provider" },
      "jwks": { "label": "JWKS", "sub": "δημόσια κλειδιά, ανά kid" },
      "shop": { "label": "shop.example", "sub": "ποιος είναι αυτός;", "tag": "client" },
      "mal": { "label": "Mallory", "sub": "πλαστογραφεί token", "tag": "επιτιθέμενη" },
      "hdr": { "label": "Header", "sub": "eyJhbGci…" },
      "pay": { "label": "Payload", "sub": "eyJpc3Mi…" },
      "sig": { "label": "Υπογραφή", "sub": "SflKxw…" }
    },
    "edges": {
      "s-a": "redirect",
      "a-p": "σύνδεση",
      "p-s": "id_token",
      "j-s": "δημόσια κλειδιά",
      "j-g": "έλεγχος",
      "m-s": "ψεύτικο"
    },
    "groups": { "jwt": "ID token = header . payload . υπογραφή" },
    "steps": [
      {
        "title": "Το OAuth λέει τι, όχι ποιος",
        "text": [
          "Η Ana πατά \"Σύνδεση με accounts.example\" στο shop.example. Το σκέτο OAuth θα έδινε στο κατάστημα ένα token για κάποιο API, όχι μια αξιόπιστη απάντηση στο \"ποιος είναι αυτός;\".",
          "Το <b>OpenID Connect</b> (OIDC) προσθέτει αυτή την απάντηση: το κατάστημα ζητά scope <code>openid</code>."
        ],
        "metrics": [ { "label": "Κωδικός που βλέπει το shop", "value": "ποτέ" } ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Επιστρέφει ένα ID token",
        "text": [
          "Η Ana συνδέεται στο accounts.example. Μετά την ίδια ανταλλαγή κωδικού με το OAuth, το κατάστημα παίρνει ένα access token συν ένα <b>ID token</b>.",
          "Είναι η δήλωση του provider: ποιος μόλις συνδέθηκε, πότε, και για ποια εφαρμογή."
        ],
        "metrics": [ { "label": "Tokens που ήρθαν", "value": "2" } ]
      },
      {
        "title": "Ένα JWT: τρία μέρη και δύο τελείες",
        "text": [
          "Το ID token είναι ένα <b>JWT</b>: header.payload.signature, κάθε μέρος σε base64url. Το header αναφέρει τον αλγόριθμο, RS256, και το key ID.",
          "Κωδικοποιημένο δεν σημαίνει κρυπτογραφημένο: όποιος έχει το token αποκωδικοποιεί και διαβάζει το payload. Μη βάζεις ποτέ μυστικά μέσα."
        ],
        "subs": { "hdr": "alg RS256 · kid k1" },
        "metrics": [ { "label": "Μέρη", "value": "3" }, { "label": "Payload κρυπτογραφημένο", "value": "όχι" } ],
        "callout": "base64url-decode → σκέτο JSON"
      },
      {
        "title": "Claims: ποιος, από ποιον, για ποιον",
        "text": [
          "Το payload έχει <b>claims</b>. iss: ποιος το εξέδωσε. sub: το σταθερό ID της Ana σε αυτόν τον provider (χρησιμοποίησε αυτό, όχι το email της). aud: η εφαρμογή για την οποία φτιάχτηκε.",
          "exp: πότε λήγει. nonce: η τυχαία τιμή που έστειλε το κατάστημα στην αρχή."
        ],
        "subs": { "pay": "iss · sub · aud · exp · nonce" },
        "metrics": [ { "label": "exp", "value": "τώρα + 3.600 s" } ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Έλεγξε την υπογραφή με το JWKS",
        "text": [
          "Το κατάστημα κατεβάζει τα δημόσια κλειδιά του provider, το <b>JWKS</b>, διαλέγει αυτό με kid k1, και επαληθεύει την υπογραφή RS256, όπως στο βήμα 10.",
          "Χρησιμοποιεί τον αλγόριθμο που περιμένει, όχι ό,τι λέει το header. Έγκυρη: το accounts.example έφτιαξε ακριβώς αυτό το token."
        ],
        "subs": { "sig": "RS256 · έγκυρη" },
        "metrics": [ { "label": "Υπογραφή", "value": "έγκυρη" }, { "label": "Κλειδί", "value": "kid k1" } ]
      },
      {
        "title": "Μετά έλεγξε τα claims",
        "text": [
          "Μια έγκυρη υπογραφή αποδεικνύει μόνο ποιος την έγραψε. Το κατάστημα ελέγχει επίσης: το iss είναι accounts.example, το aud είναι το δικό του client ID, το exp είναι στο μέλλον.",
          "Και το nonce ταιριάζει με αυτό που έστειλε, οπότε ένα παλιό token δεν γίνεται <b>replay</b>. Όλα περνούν: η Ana συνδέθηκε."
        ],
        "takeaway": "Εμπιστεύσου ένα ID token μόνο αφού περάσουν η υπογραφή και τα iss, aud, exp και nonce.",
        "subs": { "shop": "Ana = sub 24400320" },
        "metrics": [ { "label": "iss · aud · exp · nonce", "value": "4 / 4" } ]
      },
      {
        "title": "Τα κλασικά λάθη",
        "text": [
          "Η Mallory στέλνει ένα token με <b>alg: none</b> και κενή υπογραφή. Ένα κατάστημα που εμπιστεύεται το header, ή μόνο αποκωδικοποιεί, θα την άφηνε να μπει ως οποιοσδήποτε. Αυτό περιμένει RS256 και το απορρίπτει.",
          "Επίσης μη θεωρείς ποτέ ένα access token απόδειξη για το ποιος συνδέθηκε, και μην παραλείπεις τον έλεγχο του aud."
        ],
        "takeaway": "Η αποκωδικοποίηση δεν είναι επαλήθευση: έλεγξε πρώτα την υπογραφή, με τον αλγόριθμο που περιμένεις.",
        "subs": { "shop": "απορρίφθηκε: χωρίς υπογραφή" },
        "metrics": [ { "label": "Πλαστές συνδέσεις", "value": "0" } ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (κενό)"
      }
    ],
    "quiz": [
      {
        "q": "Το quiz.example χρησιμοποιεί κι αυτό το \"Σύνδεση με accounts.example\". Ο ιδιοκτήτης του κάνει replay το ID token της Ana, έγκυρα υπογεγραμμένο, στο shop.example. Ποιος έλεγχος το σταματά;",
        "options": [
          "Ο έλεγχος υπογραφής, γιατί το token αντιγράφηκε",
          "Ο έλεγχος aud: το token αναφέρει το client ID του quiz.example",
          "Ο έλεγχος exp, αφού ένα αντιγραμμένο token έχει πάντα λήξει",
          "Κανένας: ένα έγκυρα υπογεγραμμένο token πρέπει να γίνεται δεκτό"
        ],
        "why": "Η υπογραφή είναι γνήσια, και το token μπορεί να είναι ακόμα φρέσκο. Το aud λέει σε ποια εφαρμογή εκδόθηκε το token· ένα token για άλλη εφαρμογή πρέπει να απορρίπτεται."
      },
      {
        "q": "Ένας developer αποκωδικοποιεί με base64url το ID token και εμπιστεύεται το sub όσο το exp είναι στο μέλλον. Τι είναι λάθος;",
        "options": [
          "Το sub αλλάζει σε κάθε σύνδεση, οπότε δεν ταυτοποιεί την Ana",
          "Μόνο ο provider ελέγχει το exp, ποτέ η ίδια η εφαρμογή",
          "Οποιοσδήποτε γράφει αυτό το payload· χωρίς επαλήθευση, δεν αποδεικνύει τίποτα",
          "Το base64url δεν μεταφέρει JSON με ασφάλεια, οπότε χάνονται claims"
        ],
        "why": "Η αποκωδικοποίηση δεν θέλει κλειδί, οπότε οποιοσδήποτε φτιάχνει payload με όποιο sub και exp θέλει. Μόνο η υπογραφή, ελεγμένη με το δημόσιο κλειδί του provider, δείχνει ότι ήρθε πραγματικά από τον provider."
      }
    ]
  },
  "video-drm": {
    "title": "Video DRM: Widevine και κρυπτογραφημένα media",
    "summary": "Η Ana βλέπει μια ταινία από το stream.example: ένα αρχείο κρυπτογραφημένο με AES για όλους, και ένα license που δίνει το κλειδί στο CDM της συσκευής της, ποτέ στη σελίδα.",
    "nodes": {
      "pack": { "label": "Packager", "sub": "κρυπτογραφεί μία φορά", "tag": "stream.example" },
      "cdn": { "label": "CDN", "sub": "film.mp4, κρυπτογραφημένο" },
      "player": { "label": "Player της Ana", "sub": "web app στον browser", "tag": "JavaScript" },
      "lic": { "label": "License server", "sub": "έχει το content key", "tag": "stream.example" },
      "cdm": { "label": "Widevine CDM", "sub": "κλειστό module", "tag": "σε browser / OS" },
      "disp": { "label": "Οθόνη", "sub": "η Ana βλέπει" },
      "mal": { "label": "Mallory", "sub": "θέλει αντίγραφο", "tag": "επιτιθέμενη" }
    },
    "edges": { "p-c": "ciphertext", "p-l": "κλειδί", "c-pl": "segments", "m-d": "frames", "d-x": "κάμερα", "m-x": "κλειδί;" },
    "steps": [
      {
        "title": "Ένα αρχείο, κρυπτογραφημένο μία φορά",
        "text": [
          "Το stream.example κρυπτογραφεί την ταινία μία φορά με AES-128 και ένα τυχαίο content key, με <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): το σχήμα <code>cenc</code> είναι AES-CTR, το <code>cbcs</code> είναι AES-CBC σε ένα μοτίβο από blocks.",
          "Όλοι κατεβάζουν τα ίδια bytes από το CDN. Το αρχείο αναφέρει ένα key ID, ποτέ το κλειδί."
        ],
        "metrics": [
          { "label": "Content key", "value": "128 bits" },
          { "label": "Κρυπτογραφημένα αντίγραφα", "value": "1" }
        ],
        "callout": "σχήμα cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "Το play πέφτει σε κλειδωμένο αρχείο",
        "text": [
          "Η Ana πατά play. Η εφαρμογή player κατεβάζει segments 4 δευτερολέπτων και βλέπει ότι είναι κρυπτογραφημένα με KID 3f2a…9c.",
          "Μέσω των <b>Encrypted Media Extensions</b> (EME) του browser, ενός API του W3C, η σελίδα δίνει αυτό το key ID σε ένα CDM. Η ίδια η σελίδα δεν αποκρυπτογραφεί ποτέ τίποτα."
        ],
        "metrics": [ { "label": "Segment", "value": "4 s" } ],
        "flows": [ null, "KID" ]
      },
      {
        "title": "Το CDM ζητά license",
        "text": [
          "Το <b>CDM</b> (Content Decryption Module), εδώ το Widevine, είναι ένα κλειστό module που έρχεται με τον browser ή το OS. Φτιάχνει ένα license request για αυτό το key ID.",
          "Η εφαρμογή απλώς προωθεί αυτό το αδιαφανές blob στον license server· δεν μπορεί να το διαβάσει ή να το αλλάξει."
        ],
        "metrics": [ { "label": "Request αναγνώσιμο από app", "value": "όχι" } ],
        "flows": [ "request", "request" ]
      },
      {
        "title": "Ένα license, τυλιγμένο για αυτή τη συσκευή",
        "text": [
          "Ο server ελέγχει τη συνδρομή της Ana, μετά επιστρέφει ένα <b>license</b>: το content key κρυπτογραφημένο ώστε μόνο το CDM της να το ξετυλίγει, συν κανόνες όπως μια λήξη.",
          "Η εφαρμογή το περνά με <code>session.update()</code>. Κράτησε το license, αλλά ποτέ το χρησιμοποιήσιμο κλειδί."
        ],
        "takeaway": "Κρυπτογράφησε μία φορά για όλους· στείλε σε κάθε συσκευή μόνο ένα license που ανοίγει μόνο εκείνη.",
        "subs": { "lic": "ενεργή συνδρομή", "cdm": "έχει το content key" },
        "metrics": [ { "label": "Κλειδί που βλέπει η app", "value": "κανένα" } ],
        "flows": [ "license", "license" ]
      },
      {
        "title": "L1: αποκρυπτογράφηση και decoding σε hardware",
        "text": [
          "Σε συσκευή Widevine <b>L1</b>, η αποκρυπτογράφηση και το decoding γίνονται μέσα σε ένα trusted execution environment, και τα frames πάνε κατευθείαν στην οθόνη.",
          "Το κλειδί και τα αποκωδικοποιημένα frames δεν φτάνουν ποτέ στην εφαρμογή ή στο κανονικό OS. Εδώ οι υπηρεσίες δίνουν έως 4K."
        ],
        "subs": { "cdm": "L1 · μέσα σε TEE", "disp": "4K" },
        "metrics": [ { "label": "Επίπεδο ασφάλειας", "value": "L1" }, { "label": "Μέγιστη ποιότητα", "value": "4K" } ]
      },
      {
        "title": "L3: μόνο software, χαμηλότερο ταβάνι",
        "text": [
          "Χωρίς αυτό το hardware, όπως σε πολλούς desktop browsers, το CDM τρέχει ως <b>L3</b>: software σε κανονική μνήμη, προστατευμένο κυρίως με obfuscation.",
          "Το κλειδί του βγαίνει πιο εύκολα, οπότε οι υπηρεσίες συχνά περιορίζουν το L3 σε 480p έως 720p."
        ],
        "subs": { "cdm": "L3 · software", "disp": "720p" },
        "metrics": [ { "label": "Επίπεδο ασφάλειας", "value": "L3" }, { "label": "Μέγιστη ποιότητα", "value": "720p" } ]
      },
      {
        "title": "Ειλικρινές τέλος: το DRM ανεβάζει το κόστος",
        "text": [
          "Η Mallory μπορεί ακόμα να στρέψει μια κάμερα στην οθόνη, και κλειδιά L3 έχουν εξαχθεί στο παρελθόν. Το DRM δεν κάνει την αντιγραφή αδύνατη.",
          "<b>Ανεβάζει το κόστος</b>: όχι copy-paste του αρχείου, κλειδιά ανά συσκευή, και η καλύτερη ποιότητα μόνο σε συσκευές με προστασία hardware."
        ],
        "takeaway": "DRM = AES + παράδοση κλειδιού σε έμπιστο κώδικα· καθυστερεί την αντιγραφή, δεν τη σταματά.",
        "subs": { "cdm": "L1 · μέσα σε TEE", "disp": "4K" },
        "metrics": [ { "label": "Αντιγραφή", "value": "δυσκολότερη, όχι αδύνατη" } ]
      }
    ],
    "quiz": [
      {
        "q": "Μια υπηρεσία έχει 2 εκατομμύρια συνδρομητές. Πόσα κρυπτογραφημένα αντίγραφα μιας ταινίας αποθηκεύει με CENC;",
        "options": [
          "Ένα ανά συνδρομητή, το καθένα με δικό του κλειδί",
          "Ένα ανά τύπο συσκευής: TV, κινητό και browser",
          "Ένα, κοινό για όλους· κάθε συσκευή παίρνει δικό της license",
          "Κανένα: το CDN κρυπτογραφεί κάθε stream επιτόπου"
        ],
        "why": "Το Common Encryption κρυπτογραφεί το αρχείο μία φορά με ένα content key. Ο έλεγχος ανά χρήστη και ανά συσκευή βρίσκεται στο license, που τυλίγει αυτό το κλειδί για ένα CDM."
      },
      {
        "q": "Μια σελίδα streaming χρησιμοποιεί EME με Widevine. Πού υπάρχει το αποκρυπτογραφημένο βίντεο σε μια συσκευή L1;",
        "options": [
          "Στη JavaScript της σελίδας, που περνά frames στο video element",
          "Μέσα στο trusted environment, στο δρόμο προς την οθόνη",
          "Στον license server, που στέλνει αποκρυπτογραφημένα frames",
          "Στην cache του browser, αποκρυπτογραφημένο μετά την πρώτη προβολή"
        ],
        "why": "Η εφαρμογή απλώς προωθεί αδιαφανή requests και licenses. Στο L1, το CDM αποκρυπτογραφεί και κάνει decoding μέσα σε TEE, οπότε ούτε το κλειδί ούτε τα frames φτάνουν στη σελίδα ή στο OS."
      }
    ]
  }
});
