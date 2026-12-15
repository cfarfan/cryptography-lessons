// Deutsch: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Start",
      "phase": "Start",
      "intro": [
        "Kryptografie gibt dir ein paar verschiedene Versprechen, und jedes Werkzeug hält nur einige davon. Sie zu verwechseln ist der häufigste Fehler.",
        "• **Vertraulichkeit**: Nur die Richtigen können es lesen (Verschlüsselung).",
        "• **Integrität**: Niemand hat es unterwegs verändert (Hashes, MACs).",
        "• **Authentizität**: Es kommt wirklich von dem, der es behauptet (MACs, Signaturen).",
        "• Die Algorithmen sind öffentlich; nur der **Schlüssel** ist geheim (Kerckhoffs’ Prinzip)."
      ]
    },
    "step-1": {
      "title": "Hashes",
      "phase": "Integrität",
      "intro": [
        "Ein **kryptografischer Hash** macht aus jeder Eingabe einen kurzen Fingerabdruck fester Größe. Er ist schnell berechnet und praktisch weder umkehrbar noch kollidierbar.",
        "• Gleiche Eingabe, gleicher Digest; ein geändertes Bit ändert etwa die Hälfte der Ausgabe.",
        "• Die Kollisionssicherheit ist nur die halbe Ausgabegröße (die Geburtstagsschranke).",
        "• MD5 und SHA-1 sind für Kollisionen gebrochen; nimm SHA-256, SHA-3 oder BLAKE2."
      ]
    },
    "step-2": {
      "title": "MACs",
      "phase": "Integrität",
      "intro": [
        "Ein Hash beweist nichts darüber, wer eine Nachricht geschickt hat: Jeder kann ihn neu berechnen. Ein **MAC** mischt einen geheimen Schlüssel hinein, also können nur Schlüsselinhaber einen gültigen Tag erzeugen.",
        "• Nimm HMAC (oder den eingebauten Tag einer Chiffre), nie ein selbstgebautes hash(key + message).",
        "• Prüfe Tags mit einem Vergleich in konstanter Zeit.",
        "• Ein MAC beweist Integrität und Herkunft zwischen Parteien, die einen Schlüssel teilen."
      ]
    },
    "step-3": {
      "title": "Passwörter",
      "phase": "Integrität",
      "intro": [
        "Passwörter sind Geheimnisse mit wenig Entropie, die Menschen wiederverwenden. Wenn eine Datenbank leakt, entscheidet die Art der Speicherung, ob Angreifer Millionen zurückgewinnen oder fast keine.",
        "• Speichere nie Passwörter oder schnelle Hashes davon.",
        "• Füge pro Nutzer einen eindeutigen, zufälligen **Salt** hinzu.",
        "• Nimm einen langsamen Passwort-Hash: Argon2id oder scrypt (memory-hard), sonst bcrypt."
      ]
    },
    "step-4": {
      "title": "Zufall",
      "phase": "Schlüssel",
      "intro": [
        "Jeder Schlüssel, jede Nonce und jedes Token beginnt als Zufallsbits. Kann ein Angreifer sie vorhersagen, hilft auch die stärkste Chiffre nicht.",
        "• Nimm den **CSPRNG** des Betriebssystems, nie einen allgemeinen PRNG.",
        "• Stärke wird in Bits Entropie gezählt: Jedes Bit verdoppelt die Rateversuche."
      ]
    },
    "step-5": {
      "title": "Schlüsselaustausch",
      "phase": "Schlüssel",
      "intro": [
        "Zwei Parteien, die sich nie getroffen haben, können sich auf ein gemeinsames Geheimnis einigen, während alle mithören. **Diffie–Hellman** hat das möglich gemacht, und es steckt in fast jeder sicheren Verbindung.",
        "• Jede Seite behält eine private Zahl und veröffentlicht einen daraus abgeleiteten Wert.",
        "• Beide kommen zum selben Geheimnis; ein Lauscher müsste einen diskreten Logarithmus lösen.",
        "• Ein nicht authentifizierter Schlüsselaustausch fällt einem Man-in-the-Middle zum Opfer."
      ]
    },
    "step-6": {
      "title": "Symmetrische Chiffren",
      "phase": "Verschlüsselung",
      "intro": [
        "Eine **symmetrische Chiffre** nutzt denselben Schlüssel zum Ver- und Entschlüsseln. Sie ist schnell genug für Gigabytes und trägt deshalb fast alle verschlüsselten Daten.",
        "• AES verschlüsselt 16-Byte-Blöcke; ein **Modus** bestimmt, wie Blöcke verkettet werden.",
        "• ECB verrät Muster; CTR und GCM brauchen pro Nachricht eine eindeutige Nonce.",
        "• Eine Nonce mit demselben Schlüssel wiederzuverwenden kann den Klartext offenlegen."
      ]
    },
    "step-7": {
      "title": "Authentifizierte Verschlüsselung",
      "phase": "Verschlüsselung",
      "intro": [
        "Verschlüsselung versteckt Daten, verhindert aber keine Manipulation. **Authentifizierte Verschlüsselung** (AEAD) fügt einen Tag hinzu, also wird jede Änderung am Ciphertext vor dem Entschlüsseln abgelehnt.",
        "• Nimm AES-GCM oder ChaCha20-Poly1305, keinen nackten Modus.",
        "• Fehlermeldungen und Timing können den Klartext verraten (Padding-Orakel)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Public Keys",
      "intro": [
        "**RSA** gibt allen einen öffentlichen Schlüssel zum Verschlüsseln und behält den privaten zum Entschlüsseln. Seine Sicherheit beruht darauf, wie schwer es ist, eine riesige Zahl zu faktorisieren.",
        "• Rohes („Textbook“-)RSA ist deterministisch und unsicher; nimm OAEP-Padding.",
        "• RSA ist langsam, also schützt es einen kleinen Zufallsschlüssel, und AES verschlüsselt die Daten."
      ]
    },
    "step-9": {
      "title": "Elliptische Kurven",
      "phase": "Public Keys",
      "intro": [
        "**Elliptische-Kurven-Kryptografie** bietet dieselbe Sicherheit wie RSA mit viel kleineren Schlüsseln: Ein 256-Bit-Kurvenschlüssel ist etwa so stark wie ein 3072-Bit-RSA-Schlüssel.",
        "• Einen Punkt mit einer Zahl zu multiplizieren ist leicht; es rückgängig zu machen nicht.",
        "• ECDH (X25519) einigt sich auf Schlüssel; ECIES verschlüsselt an einen Public Key."
      ]
    },
    "step-10": {
      "title": "Signaturen",
      "phase": "Public Keys",
      "intro": [
        "Eine **digitale Signatur** wird mit einem privaten Schlüssel erstellt und mit dem öffentlichen geprüft. Jeder kann sie verifizieren, niemand sonst kann sie fälschen, und ein geändertes Byte macht sie ungültig.",
        "• RSA, ECDSA und EdDSA signieren alle einen Hash der Nachricht.",
        "• ECDSA braucht pro Signatur eine frische geheime Nonce; Ed25519 leitet sie sicher ab."
      ]
    },
    "step-11": {
      "title": "In der Praxis",
      "phase": "Protokolle",
      "intro": [
        "Echte Systeme kombinieren die Teile: Zertifikate binden Namen an Schlüssel, TLS verbindet Schlüsselaustausch, Signaturen und AEAD zu einem Handshake, und Einmalcodes nutzen HMAC wieder.",
        "• Ein Browser vertraut einer Website über eine Kette signierter Zertifikate.",
        "• TLS 1.3 baut eine verschlüsselte Verbindung in einem Round Trip auf."
      ]
    },
    "step-12": {
      "title": "Identität und Medien",
      "phase": "Protokolle",
      "intro": [
        "Anmelden, Zugriff gewähren und einen Film schützen nutzen alle dieselben Werkzeuge: Signaturen, zufällige Challenges, Hashes und AES.",
        "• Ein Passkey signiert eine frische Challenge mit einem Schlüssel pro Website, also gibt es kein Passwort, das gephisht oder geleakt werden kann.",
        "• OAuth gibt einer App ein begrenztes, kurzlebiges Access Token statt deines Passworts; PKCE bindet den Einmalcode an die App, die ihn angefordert hat.",
        "• OpenID Connect fügt ein ID Token hinzu: ein signiertes JWT, das sagt, wer du bist, und das die App prüfen muss, bevor sie ihm vertraut.",
        "• Video-DRM verschlüsselt einen Film einmal mit AES und gibt jedem Player den Content Key in einer Lizenz, die für sein Gerät verpackt ist."
      ]
    },
    "step-13": {
      "title": "Post-Quanten",
      "phase": "Protokolle",
      "intro": [
        "Ein großer Quantencomputer würde RSA und elliptische Kurven brechen, nicht aber AES-256 oder SHA-256. Heute aufgezeichnete Daten könnten später entschlüsselt werden, also hat der Umstieg schon begonnen.",
        "• Das NIST hat 2024 ML-KEM (Schlüsselaustausch) und ML-DSA (Signaturen) standardisiert.",
        "• Browser kombinieren X25519 mit ML-KEM, damit ein Bruch von nur einem nicht reicht."
      ]
    }
  }
}
);
