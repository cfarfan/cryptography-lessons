// Ελληνικά: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Αλλαγή bits χωρίς το κλειδί",
    "summary": "Ένας επιτιθέμενος κάνει μια κρυπτογραφημένη μεταφορά $100 σε $900 αλλάζοντας ένα bit του ciphertext AES-CTR· με AES-GCM το tag το πιάνει.",
    "nodes": {
      "app": { "label": "Τραπεζική εφαρμογή", "sub": "στέλνει amount=$100" },
      "mal": { "label": "Mallory", "sub": "στο δίκτυο", "tag": "επιτιθέμενη" },
      "srv": { "label": "Server τράπεζας", "sub": "αποκρυπτογραφεί, πληρώνει" },
      "note": { "label": "Byte 8: \"1\" → \"9\"", "sub": "0x31 ⊕ 0x39 = 0x08: ένα bit αλλάζει" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Μια κρυπτογραφημένη μεταφορά",
        "text": [
          "Μια τραπεζική εφαρμογή στέλνει <code>amount=$100</code> κρυπτογραφημένο με AES-CTR και τίποτα άλλο. Η Mallory, στο δίκτυο, δεν μπορεί να το διαβάσει.",
          "Η κρυπτογράφηση δίνει <b>εμπιστευτικότητα</b>. Σταματά όμως και τις αλλαγές;"
        ],
        "metrics": [ { "label": "Μεταφορά", "value": "$100" }, { "label": "Έλεγχος ακεραιότητας", "value": "κανένας" } ],
        "flows": [ "ciphertext" ]
      },
      {
        "title": "Ξέρει πού βρίσκεται το ποσό",
        "text": [
          "Η μορφή είναι δημόσια: τα ψηφία ξεκινούν στο byte 8. Στο CTR, plaintext = ciphertext ⊕ keystream, οπότε αν αλλάξεις ένα bit του ciphertext αλλάζει το ίδιο bit του plaintext.",
          "Ένας cipher που αλλάζει έτσι είναι <b>malleable</b>."
        ],
        "callout": "amount=$100 · το byte 8 είναι \"1\""
      },
      {
        "title": "Ένα XOR, χωρίς κλειδί",
        "text": [
          "Το ASCII \"1\" είναι 0x31 και το \"9\" είναι 0x39· διαφέρουν μόνο στο bit 0x08. Η Mallory κάνει XOR το byte 8 του ciphertext με 0x08 και προωθεί το μήνυμα.",
          "Αυτό είναι <b>bit-flipping attack</b>: χωρίς κλειδί, χωρίς αποκρυπτογράφηση."
        ],
        "flows": [ "byte 8 ⊕ 0x08" ]
      },
      {
        "title": "Ο server πληρώνει $900",
        "text": [
          "Ο server αποκρυπτογραφεί και διαβάζει <code>amount=$900</code>. Τίποτα δεν φαίνεται λάθος: τα bytes αποκρυπτογραφούνται κανονικά.",
          "Χωρίς έλεγχο <b>ακεραιότητας</b>, ο server δεν ξεχωρίζει ένα πειραγμένο μήνυμα από ένα γνήσιο."
        ],
        "takeaway": "Η κρυπτογράφηση μόνη της κρύβει τα δεδομένα· δεν τα προστατεύει από αλλαγές.",
        "subs": { "srv": "πλήρωσε amount=$900" },
        "metrics": [ { "label": "Στάλθηκαν", "value": "$100" }, { "label": "Πληρώθηκαν", "value": "$900" } ],
        "flows": [ "byte 8 ⊕ 0x08" ]
      },
      {
        "title": "AES-GCM: το tag το πιάνει",
        "text": [
          "Με AES-GCM η εφαρμογή προσθέτει ένα <b>authentication tag</b> 16 bytes, υπολογισμένο με το κλειδί πάνω στο ciphertext. Το αλλαγμένο bit της Mallory δεν ταιριάζει πια με το tag, και δεν μπορεί να φτιάξει νέο.",
          "Ο server ελέγχει πρώτα το tag και απορρίπτει το μήνυμα."
        ],
        "takeaway": "Χρησιμοποίησε authenticated encryption (AEAD): κάθε αλλαγμένο bit αποτυγχάνει στον έλεγχο του tag.",
        "subs": { "app": "AES-GCM + tag 16 bytes", "srv": "tag ✗ → απορρίπτεται" },
        "metrics": [ { "label": "Πληρώθηκαν", "value": "$0" }, { "label": "Tag", "value": "128 bits" } ],
        "flows": [ "δεδομένα + tag", "αλλαγμένο + παλιό tag" ]
      }
    ],
    "quiz": [
      {
        "q": "Μια εφαρμογή κρυπτογραφεί JSON μόνο με AES-CTR. Ένας επιτιθέμενος ξέρει ότι το πεδίο \"admin\":false βρίσκεται σε σταθερή θέση. Τι μπορεί να κάνει;",
        "options": [
          "Τίποτα χωρίς το κλειδί",
          "Να αλλάξει bits ώστε να γίνει άλλη τιμή ίδιου μήκους",
          "Να διαβάσει όλο το JSON",
          "Να ανακτήσει το κλειδί από τη θέση"
        ],
        "why": "Το CTR είναι malleable: το XOR του ciphertext με (παλιό ⊕ νέο) αλλάζει το plaintext προβλέψιμα. Γι' αυτό το \"false\" θα μπορούσε να γίνει \"true \" (ίδιο μήκος) χωρίς το κλειδί."
      },
      {
        "q": "Γιατί το AES-GCM σταματά την αλλαγή $100 → $900;",
        "options": [
          "Χρησιμοποιεί διαφορετικό keystream",
          "Κρύβει πού είναι το ποσό",
          "Ο παραλήπτης ελέγχει ένα tag με κλειδί πάνω στο ciphertext πριν το χρησιμοποιήσει",
          "Κρυπτογραφεί δύο φορές"
        ],
        "why": "Το tag εξαρτάται από κάθε bit του ciphertext και από το κλειδί. Ο επιτιθέμενος δεν μπορεί να υπολογίσει έγκυρο tag για το αλλαγμένο μήνυμα, οπότε απορρίπτεται."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Ένα φθηνό κινητό χωρίς hardware AES ανοίγει σύνδεση TLS με ChaCha20-Poly1305: ένας γρήγορος stream cipher σε software συν ένα one-time MAC, πακεταρισμένα ως ένα AEAD.",
    "nodes": {
      "phone": { "label": "Φθηνό κινητό", "sub": "χωρίς εντολές AES" },
      "cha": { "label": "ChaCha20", "sub": "20 γύροι add, rotate, XOR", "tag": "stream cipher" },
      "poly": { "label": "Poly1305", "sub": "one-time MAC", "tag": "MAC" },
      "srv": { "label": "Web server", "sub": "TLS 1.3" }
    },
    "edges": { "p-c": "κλειδί, nonce, δεδομένα", "c-s": "ciphertext", "c-p": "κλειδί μίας χρήσης", "p-s": "tag 16 bytes" },
    "steps": [
      {
        "title": "Ένα κινητό χωρίς hardware AES",
        "text": [
          "Τα περισσότερα chips σε laptops και ακριβά κινητά έχουν <b>εντολές AES</b>, οπότε το AES-GCM είναι σχεδόν δωρεάν. Αυτό το φθηνό κινητό δεν έχει.",
          "Σε software, ο AES είναι αργός, και οι γρήγορες εκδοχές με πίνακες μπορεί να διαρρεύσουν bits του κλειδιού μέσω cache timing."
        ],
        "metrics": [
          { "label": "Hardware AES", "value": "όχι" },
          { "label": "Χρειάζεται", "value": "γρήγορο, ασφαλές AEAD" }
        ]
      },
      {
        "title": "Το ChaCha20 φτιάχνει το keystream",
        "text": [
          "Το <b>ChaCha20</b> είναι stream cipher. Ανακατεύει ένα κλειδί 256 bit, ένα nonce 96 bit και έναν μετρητή block με 20 γύρους από add, rotate και XOR στα 32 bit.",
          "Βγαίνουν blocks keystream 64 bytes, που γίνονται XOR με τα δεδομένα, όπως στο CTR."
        ],
        "metrics": [ { "label": "Κλειδί", "value": "256 bits" }, { "label": "Nonce", "value": "96 bits" } ]
      },
      {
        "title": "Το Poly1305 βάζει tag σε αυτό το ένα μήνυμα",
        "text": [
          "Το πρώτο block του ChaCha20 (μετρητής 0) δεν χρησιμοποιείται για δεδομένα· γίνεται ένα νέο κλειδί 32 bytes για το <b>Poly1305</b>.",
          "Το Poly1305 είναι one-time MAC: κάνει το header και το ciphertext ένα tag 16 bytes. Το κλειδί του δεν ξαναχρησιμοποιείται ποτέ, και αυτό το κάνει ασφαλές."
        ],
        "metrics": [ { "label": "Tag", "value": "128 bits" } ]
      },
      {
        "title": "Ένα πακέτο: authenticated encryption",
        "text": [
          "Ο server ξαναφτιάχνει το κλειδί Poly1305, ξαναϋπολογίζει το tag και συγκρίνει. Ένα αλλαγμένο bit οπουδήποτε και το record πετιέται πριν την αποκρυπτογράφηση.",
          "Cipher συν MAC, συνδυασμένα σε σταθερή ασφαλή σειρά, είναι ένα <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = stream cipher + one-time MAC, σε ένα AEAD.",
        "subs": { "srv": "tag ✓ → αποκρυπτογράφηση" }
      },
      {
        "title": "Γιατί το αγαπούν κινητά και VPNs",
        "text": [
          "Τα add, rotate και XOR είναι γρήγορα και σταθερού χρόνου σε κάθε CPU, άρα χωρίς πίνακες και χωρίς διαρροές χρόνου. Σε chips χωρίς hardware AES ξεπερνά με διαφορά το AES-GCM σε software.",
          "Είναι στάνταρ στο <b>TLS 1.3</b>, στο WireGuard και στο SSH. Ίδιος κανόνας με το GCM: ποτέ ίδιο nonce με ένα κλειδί."
        ],
        "takeaway": "Με hardware AES, AES-GCM· χωρίς, ChaCha20-Poly1305. Και τα δύο είναι AEADs.",
        "subs": { "phone": "διαλέγει ChaCha20" },
        "metrics": [
          { "label": "Κλειδί / nonce / tag", "value": "256 / 96 / 128 bits" },
          { "label": "Διαρροές χρόνου", "value": "καμία, εκ σχεδιασμού" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Από πού παίρνει το Poly1305 το κλειδί του για κάθε μήνυμα;",
        "options": [
          "Ξαναχρησιμοποιεί απευθείας το κλειδί του ChaCha20",
          "Από το πρώτο block keystream του ChaCha20 για αυτό το nonce",
          "Από το πιστοποιητικό του server",
          "Δεν έχει κλειδί"
        ],
        "why": "Το block 0 του ChaCha20 με το nonce του μηνύματος δίνει ένα νέο κλειδί μίας χρήσης. Το Poly1305 είναι ασφαλές μόνο αν κάθε κλειδί χρησιμοποιείται μία φορά."
      },
      {
        "q": "Ένας server υποστηρίζει AES-256-GCM και ChaCha20-Poly1305. Τι πρέπει να προτιμήσει ένα φθηνό κινητό χωρίς εντολές AES;",
        "options": [
          "AES-256-GCM: το μεγαλύτερο είναι πιο ασφαλές",
          "ChaCha20-Poly1305: γρήγορο και σταθερού χρόνου σε software",
          "Κανένα: χρησιμοποίησε AES-CBC",
          "Όποιο έχει το μικρότερο nonce"
        ],
        "why": "Και τα δύο είναι ισχυρά AEADs. Χωρίς hardware AES, το ChaCha20-Poly1305 είναι πιο γρήγορο και αποφεύγει τις διαρροές cache timing, γι' αυτό τέτοιοι TLS clients το προτιμούν."
      }
    ]
  },
  "padding-oracle": {
    "title": "Το padding oracle",
    "summary": "Ένας server που απαντά \"bad padding\" διαφορετικά από \"bad session\" αφήνει έναν επιτιθέμενο να αποκρυπτογραφήσει ένα cookie AES-CBC byte προς byte, χωρίς κλειδί.",
    "nodes": {
      "att": { "label": "Επιτιθέμενος", "sub": "αντέγραψε cookie θύματος", "tag": "επιτιθέμενος" },
      "srv": { "label": "Web server", "sub": "session cookie AES-CBC" },
      "pad": { "label": "Padding PKCS#7", "sub": "λείπουν 3 bytes → 03 03 03" },
      "res": { "label": "Plaintext cookie", "sub": "48 bytes, όλα άγνωστα" }
    },
    "edges": { "a-r": "byte προς byte" },
    "steps": [
      {
        "title": "Ένα κρυπτογραφημένο cookie",
        "text": [
          "Ένα site κρατά το session σε ένα cookie: 48 bytes κρυπτογραφημένα με AES-CBC, συν ένα IV (το τυχαίο αρχικό block του CBC). Ο επιτιθέμενος αντέγραψε το cookie ενός θύματος αλλά δεν μπορεί να το διαβάσει.",
          "Ο server αποκρυπτογραφεί όποιο cookie του σταλεί. Αυτό τον κάνει δωρεάν <b>υπηρεσία αποκρυπτογράφησης</b>, αν μιλά πολύ."
        ],
        "metrics": [
          { "label": "Cookie", "value": "3 blocks · 48 bytes" },
          { "label": "Γνωστό κλειδί", "value": "όχι" }
        ],
        "flows": [ "cookie" ]
      },
      {
        "title": "Το CBC θέλει padding",
        "text": [
          "Το CBC δουλεύει σε πλήρη blocks των 16 bytes, οπότε το τελευταίο block γεμίζει με <b>padding</b>: N bytes που λείπουν γίνονται N αντίγραφα του byte N.",
          "Μετά την αποκρυπτογράφηση, ο server ελέγχει αυτό το padding πριν από οτιδήποτε άλλο."
        ],
        "flows": [ "τελευταίο block" ],
        "callout": "τελειώνει 03 03 03 ✓ · τελειώνει 03 07 03 ✗"
      },
      {
        "title": "Δύο διαφορετικά σφάλματα",
        "text": [
          "Χαλασμένο padding επιστρέφει \"padding error\". Έγκυρο padding με σκουπίδια μέσα επιστρέφει \"invalid session\".",
          "Αυτές οι δύο απαντήσεις διαρρέουν ένα γεγονός για τα αποκρυπτογραφημένα bytes. Ένας server που το διαρρέει είναι <b>padding oracle</b>."
        ],
        "takeaway": "Κάθε ορατή διαφορά (μήνυμα, status code, χρόνος) μπορεί να είναι το oracle.",
        "flows": [ "πειραγμένο cookie", "padding error" ],
        "callout": "500 padding error  vs  403 invalid session"
      },
      {
        "title": "Μάντεψε ένα byte, έως 256 δοκιμές",
        "text": [
          "Στο CBC, το προηγούμενο block ciphertext γίνεται XOR στο επόμενο plaintext. Ο επιτιθέμενος αλλάζει το τελευταίο του byte, δοκιμάζοντας από 0 έως 255.",
          "Όταν η απάντηση γυρίσει σε \"invalid session\", αυτό το byte αποκρυπτογραφήθηκε σε <code>01</code>: έγκυρο padding. Ένα XOR δίνει μετά το <b>πραγματικό byte plaintext</b>."
        ],
        "subs": { "res": "47 άγνωστα · 1 byte βρέθηκε" },
        "metrics": [ { "label": "Requests για αυτό το byte", "value": "≤ 256" } ],
        "flows": [ "μαντεψιά 0x00…0xff", "invalid session", "1 byte" ]
      },
      {
        "title": "Επανάλαβε για κάθε byte",
        "text": [
          "Μετά ο επιτιθέμενος στοχεύει padding <code>02 02</code>, μετά <code>03 03 03</code>, πηγαίνοντας ένα byte αριστερά κάθε φορά, block προς block.",
          "Όλο το cookie πέφτει σε το πολύ 48 × 256 = 12.288 requests: λίγα λεπτά <b>αυτοματοποιημένης</b> κίνησης."
        ],
        "subs": { "res": "user=ana;role=admin;sid=8f1c…" },
        "metrics": [ { "label": "Μέγιστα requests", "value": "12.288" }, { "label": "Χρειάζεται κλειδί", "value": "όχι" } ],
        "flows": [ null, null, "επόμενο byte" ]
      },
      {
        "title": "Η λύση: έλεγξε πρώτα ένα tag",
        "text": [
          "Με ένα AEAD όπως το AES-GCM δεν υπάρχει padding, και το tag ελέγχεται πριν την αποκρυπτογράφηση. Κάθε πειραγμένο cookie αποτυγχάνει με τον ίδιο τρόπο, οπότε δεν υπάρχει τίποτα να μάθεις.",
          "Επίσης επέστρεφε ένα <b>ενιαίο σφάλμα</b> με τον ίδιο χρόνο για κάθε αποτυχία."
        ],
        "takeaway": "Αυθεντικοποίησε πριν αποκρυπτογραφήσεις, και απότυχε με τον ίδιο τρόπο κάθε φορά.",
        "subs": { "srv": "AES-GCM: πρώτα το tag" },
        "metrics": [ { "label": "Διαφορετικά σφάλματα", "value": "1" }, { "label": "Bytes που διέρρευσαν", "value": "0" } ],
        "flows": [ "πειραγμένο cookie", "tag ✗ (πάντα)" ]
      }
    ],
    "quiz": [
      {
        "q": "Ένας server CBC επιστρέφει HTTP 500 για κακό padding και HTTP 200 με \"please log in\" για κακό session. Είναι αυτό padding oracle;",
        "options": [
          "Όχι: κανένα μήνυμα δεν αναφέρει padding",
          "Ναι: τα status codes διαφέρουν, και αυτό αρκεί στον επιτιθέμενο",
          "Μόνο αν ο επιτιθέμενος ξέρει το κλειδί",
          "Όχι: το HTTPS κρύβει το status code"
        ],
        "why": "Το oracle είναι κάθε ορατή διαφορά ανάμεσα σε \"μη έγκυρο padding\" και \"έγκυρο padding\". Διαφορετικοί κωδικοί, μηνύματα ή χρόνοι απόκρισης μετράνε όλα."
      },
      {
        "q": "Περίπου πόσα requests, το πολύ, για να αποκρυπτογραφήσεις ένα cookie CBC 32 bytes μέσω padding oracle;",
        "options": [ "32", "256", "8.192", "2¹²⁸" ],
        "why": "Έως 256 μαντεψιές ανά byte: 32 × 256 = 8.192. Το byte-ανά-byte κάνει μια αδύνατη αναζήτηση μικρή."
      }
    ]
  }
});
