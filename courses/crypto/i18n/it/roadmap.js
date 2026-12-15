// Italiano: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Inizio",
      "phase": "Inizio",
      "intro": [
        "La crittografia ti dà alcune promesse distinte, e ogni strumento ne mantiene solo alcune. Confonderle è l'errore più comune.",
        "• **Riservatezza**: solo le persone giuste possono leggerlo (cifratura).",
        "• **Integrità**: nessuno l'ha modificato lungo la strada (hash, MAC).",
        "• **Autenticità**: arriva davvero da chi dice di essere (MAC, firme).",
        "• Gli algoritmi sono pubblici; solo la **chiave** è segreta (principio di Kerckhoffs)."
      ]
    },
    "step-1": {
      "title": "Hash",
      "phase": "Integrità",
      "intro": [
        "Un **hash crittografico** trasforma qualsiasi input in un'impronta corta e di dimensione fissa. È veloce da calcolare e in pratica impossibile da invertire o da far collidere.",
        "• Stesso input, stesso digest; un bit cambiato cambia circa metà dell'output.",
        "• La sicurezza contro le collisioni è solo metà della dimensione dell'output (il limite del compleanno).",
        "• MD5 e SHA-1 sono rotti per le collisioni; usa SHA-256, SHA-3 o BLAKE2."
      ]
    },
    "step-2": {
      "title": "MAC",
      "phase": "Integrità",
      "intro": [
        "Un hash non dimostra nulla su chi ha inviato un messaggio: chiunque può ricalcolarlo. Un **MAC** ci mescola una chiave segreta, così solo chi ha la chiave può produrre un tag valido.",
        "• Usa HMAC (o il tag integrato di un cifrario), mai un hash(chiave + messaggio) fatto in casa.",
        "• Verifica i tag con un confronto a tempo costante.",
        "• Un MAC dimostra integrità e origine tra parti che condividono una chiave."
      ]
    },
    "step-3": {
      "title": "Password",
      "phase": "Integrità",
      "intro": [
        "Le password sono segreti a bassa entropia che le persone riutilizzano. Quando un database trapela, il modo in cui le hai salvate decide se gli attaccanti ne recuperano milioni o quasi nessuna.",
        "• Non salvare mai le password né loro hash veloci.",
        "• Aggiungi un **salt** casuale e unico per ogni utente.",
        "• Usa un hash lento per password: Argon2id o scrypt (memory-hard), altrimenti bcrypt."
      ]
    },
    "step-4": {
      "title": "Casualità",
      "phase": "Chiavi",
      "intro": [
        "Ogni chiave, nonce e token nasce come bit casuali. Se un attaccante può prevederli, nemmeno il cifrario più forte aiuta.",
        "• Usa il **CSPRNG** del sistema operativo, mai un PRNG generico.",
        "• La forza si conta in bit di entropia: ogni bit raddoppia i tentativi."
      ]
    },
    "step-5": {
      "title": "Scambio di chiavi",
      "phase": "Chiavi",
      "intro": [
        "Due parti che non si sono mai incontrate possono accordarsi su un segreto condiviso mentre tutti ascoltano. **Diffie–Hellman** l'ha reso possibile, ed è dentro quasi ogni connessione sicura.",
        "• Ogni parte tiene un numero privato e pubblica un valore derivato da esso.",
        "• Entrambe arrivano allo stesso segreto; chi ascolta dovrebbe risolvere un logaritmo discreto.",
        "• Uno scambio di chiavi non autenticato cade davanti a un man in the middle."
      ]
    },
    "step-6": {
      "title": "Cifrari simmetrici",
      "phase": "Cifratura",
      "intro": [
        "Un **cifrario simmetrico** usa la stessa chiave per cifrare e decifrare. È abbastanza veloce per gigabyte di dati, per questo trasporta quasi tutti i dati cifrati.",
        "• AES cifra blocchi di 16 byte; una **modalità** decide come si concatenano i blocchi.",
        "• ECB fa trapelare schemi; CTR e GCM richiedono un nonce unico per messaggio.",
        "• Riusare un nonce con la stessa chiave può esporre il testo in chiaro."
      ]
    },
    "step-7": {
      "title": "Cifratura autenticata",
      "phase": "Cifratura",
      "intro": [
        "La cifratura nasconde i dati ma non impedisce le manomissioni. La **cifratura autenticata** (AEAD) aggiunge un tag, così qualsiasi modifica al testo cifrato viene rifiutata prima di decifrare.",
        "• Usa AES-GCM o ChaCha20-Poly1305, non una modalità nuda.",
        "• Messaggi di errore e tempi di risposta possono far trapelare il testo in chiaro (padding oracle)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Chiavi pubbliche",
      "intro": [
        "**RSA** dà a tutti una chiave pubblica con cui cifrare e tiene la chiave privata per decifrare. La sua sicurezza si basa su quanto è difficile fattorizzare un numero enorme.",
        "• L'RSA grezzo ('da manuale') è deterministico e insicuro; usa il padding OAEP.",
        "• RSA è lento, quindi protegge una piccola chiave casuale e AES cifra i dati."
      ]
    },
    "step-9": {
      "title": "Curve ellittiche",
      "phase": "Chiavi pubbliche",
      "intro": [
        "La **crittografia a curve ellittiche** dà la stessa sicurezza di RSA con chiavi molto più piccole: una chiave su curva da 256 bit è forte circa quanto una chiave RSA da 3072 bit.",
        "• Moltiplicare un punto per un numero è facile; annullarlo no.",
        "• ECDH (X25519) concorda le chiavi; ECIES cifra verso una chiave pubblica."
      ]
    },
    "step-10": {
      "title": "Firme",
      "phase": "Chiavi pubbliche",
      "intro": [
        "Una **firma digitale** si crea con una chiave privata e si verifica con la chiave pubblica. Chiunque può verificarla, nessun altro può falsificarla, e cambiare un byte la rompe.",
        "• RSA, ECDSA ed EdDSA firmano tutti un hash del messaggio.",
        "• ECDSA richiede un nonce segreto nuovo per ogni firma; Ed25519 lo deriva in modo sicuro."
      ]
    },
    "step-11": {
      "title": "Nel mondo reale",
      "phase": "Protocolli",
      "intro": [
        "I sistemi reali combinano i pezzi: i certificati legano nomi a chiavi, TLS cuce scambio di chiavi, firme e AEAD in un solo handshake, e i codici monouso riusano HMAC.",
        "• Un browser si fida di un sito tramite una catena di certificati firmati.",
        "• TLS 1.3 apre una connessione cifrata in un solo round trip."
      ]
    },
    "step-12": {
      "title": "Identità e media",
      "phase": "Protocolli",
      "intro": [
        "Accedere, concedere permessi e proteggere un film riusano tutti gli stessi strumenti: firme, challenge casuali, hash e AES.",
        "• Una passkey firma un challenge nuovo con una chiave per sito, quindi non c'è nessuna password da rubare con il phishing o da far trapelare.",
        "• OAuth dà a un'app un access token limitato e di breve durata invece della tua password; PKCE lega il codice monouso all'app che l'ha chiesto.",
        "• OpenID Connect aggiunge un ID token: un JWT firmato che dice chi sei, che l'app deve verificare prima di fidarsi.",
        "• Il DRM video cifra un film una volta con AES e consegna a ogni player la chiave del contenuto in una licenza avvolta per il suo dispositivo."
      ]
    },
    "step-13": {
      "title": "Post-quantum",
      "phase": "Protocolli",
      "intro": [
        "Un grande computer quantistico romperebbe RSA e le curve ellittiche, ma non AES-256 o SHA-256. I dati registrati oggi potrebbero essere decifrati domani, quindi il passaggio è già iniziato.",
        "• Nel 2024 il NIST ha standardizzato ML-KEM (scambio di chiavi) e ML-DSA (firme).",
        "• I browser combinano X25519 con ML-KEM, così rompere uno solo dei due non basta."
      ]
    }
  }
}
);
