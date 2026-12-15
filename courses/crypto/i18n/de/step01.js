// Deutsch: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Ein Hash ist ein Fingerabdruck",
    "summary": "Du lädst ein 4 GB großes Linux-ISO herunter und prüfst es gegen den veröffentlichten SHA-256: 32 Bytes, die sich komplett ändern, wenn ein einziges Bit der Datei kippt.",
    "nodes": {
      "iso": { "label": "linux.iso", "sub": "4 GB Download" },
      "bad": { "label": "Defekte Kopie", "sub": "ein Bit gekippt" },
      "sha": { "label": "SHA-256", "sub": "Hashfunktion", "tag": "Hash" },
      "dig": { "label": "Dein Digest", "sub": "32 Bytes" },
      "pub": { "label": "Veröff. Hash", "sub": "Release-Seite, HTTPS" }
    },
    "edges": {
      "i-s": "4 GB lesen",
      "s-d": "Digest",
      "p-d": "vergleichen",
      "b-s": "4 GB lesen",
      "d-i": "umkehren?"
    },
    "steps": [
      {
        "title": "Ist diese 4-GB-Datei die echte?",
        "text": [
          "Du lädst einen 4 GB großen Linux-Installer von einem Mirror. Ein paar Bits könnten beschädigt sein, oder der Mirror liefert eine manipulierte Datei.",
          "Eine <b>Hashfunktion</b> wie SHA-256 liest jedes Byte und gibt einen kurzen Digest aus: einen Fingerabdruck der Datei."
        ],
        "metrics": [
          { "label": "Eingabe", "value": "4 GB" },
          { "label": "Digest", "value": "32 Bytes" }
        ],
        "flows": [ "4 GB", "e3b7…41fa" ]
      },
      {
        "title": "Gleiche Eingabe, gleicher Digest, feste Größe",
        "text": [
          "Hashe dieselbe Datei noch einmal, und du bekommst exakt dieselben 64 Hex-Zeichen. Hashing ist <b>deterministisch</b>.",
          "Eine 1-Byte-Datei und eine 4-GB-Datei ergeben beide 256 Bit. Die Digest-Größe hängt nie von der Eingabe ab."
        ],
        "subs": { "dig": "256 Bit · e3b7…41fa" },
        "flows": [ "dieselben 4 GB", "e3b7…41fa" ],
        "callout": "Lauf 1: e3b7…41fa · Lauf 2: e3b7…41fa"
      },
      {
        "title": "Mit dem veröffentlichten Hash vergleichen",
        "text": [
          "Das Projekt veröffentlicht den SHA-256 jedes Releases auf seiner eigenen Website. Du vergleichst deinen Digest damit.",
          "Alle 64 Zeichen stimmen, also ist deine Datei Bit für Bit das Release. Diese Prüfung ist eine <b>Integritäts</b>prüfung."
        ],
        "takeaway": "Gleiche Digests bedeuten in der Praxis gleiche Dateien.",
        "metrics": [ { "label": "Treffer", "value": "64 / 64 Hex" } ],
        "flows": [ "e3b7…41fa" ]
      },
      {
        "title": "Ein Bit kippen, halber Digest neu",
        "text": [
          "Jetzt hashe eine Kopie, in der eins von 32 Milliarden Bits gekippt ist. Der neue Digest sieht völlig anders aus.",
          "Etwa die Hälfte der 256 Ausgabebits ändert sich. Das ist der <b>Lawineneffekt</b>: Einen „fast passenden“ Digest gibt es nicht."
        ],
        "subs": { "dig": "256 Bit · 07c2…b19e" },
        "metrics": [
          { "label": "Geänderte Eingabebits", "value": "1 von 3,2×10¹⁰" },
          { "label": "Geänderte Digest-Bits", "value": "≈ 128 von 256" }
        ],
        "flows": [ "1 Bit anders", "07c2…b19e" ]
      },
      {
        "title": "Rückwärts geht es nicht",
        "text": [
          "Könnte jemand die 4-GB-Datei aus ihrem 32-Byte-Digest wiederherstellen? Nein: Ein Hash ist eine Einbahnstraße.",
          "Irgendeine Eingabe zu einem gegebenen Digest zu finden braucht etwa 2²⁵⁶ Versuche. Das ist <b>Preimage-Resistenz</b>."
        ],
        "takeaway": "Ein Hash: gleiche Eingabe, gleicher Digest fester Größe; kleine Änderung, völlig neuer Digest; kein Weg zurück.",
        "subs": { "dig": "256 Bit · e3b7…41fa" },
        "metrics": [ { "label": "Digest umkehren", "value": "≈ 2²⁵⁶ Versuche" } ],
        "flows": [ "umkehren?" ]
      }
    ],
    "quiz": [
      {
        "q": "Du hashst eine 10-Byte-Datei und eine 10-GB-Datei mit SHA-256. Wie lang sind die beiden Digests?",
        "options": [
          "10 Bytes und etwa 10 GB",
          "Beide 32 Bytes (256 Bit)",
          "Beide 64 Bytes",
          "Das hängt vom Inhalt ab"
        ],
        "why": "Eine Hashfunktion liefert immer eine Ausgabe fester Größe. SHA-256 gibt 256 Bit, dargestellt als 64 Hex-Zeichen."
      },
      {
        "q": "Zwei Downloads haben Digests, die sich nur im letzten Hex-Zeichen unterscheiden. Was sagt dir das?",
        "options": [
          "Die Dateien sind fast identisch",
          "Die Dateien unterscheiden sich; mehr lässt sich aus den Digests nicht ablesen",
          "Nur das letzte Byte der Datei ist anders"
        ],
        "why": "Wegen des Lawineneffekts bedeuten ähnliche Digests keine ähnlichen Dateien. Jeder Unterschied im Digest heißt nur, dass sich die Eingaben unterscheiden."
      }
    ]
  },
  "hash-collisions": {
    "title": "Kollisionen und die Geburtstagsschranke",
    "summary": "In einem Raum mit 23 Personen ist ein gemeinsamer Geburtstag ein Münzwurf. Dieselbe Mathematik heißt: Ein n-Bit-Hash widersteht Kollisionen nur etwa 2^(n/2) Versuche lang.",
    "nodes": {
      "room": { "label": "Party mit 23", "sub": "365 mögliche Geburtstage" },
      "pairs": { "label": "Paare", "sub": "23 × 22 / 2 = 253" },
      "match": { "label": "Gleicher Geburtstag", "sub": "Chance: ?" },
      "hash": { "label": "n-Bit-Hash", "sub": "2ⁿ mögliche Digests", "tag": "Hash" },
      "atk": { "label": "Kollisionsjagd", "sub": "zufällige Eingaben hashen", "tag": "Angreifer" },
      "real": { "label": "Echte Hashes", "sub": "MD5 · 128 Bit" }
    },
    "edges": {
      "r-p": "alle vergleichen",
      "p-m": "einer gleich?",
      "r-m": "raten"
    },
    "steps": [
      {
        "title": "23 Personen, 365 Geburtstage",
        "text": [
          "Auf einer Party mit 23 Gästen: Wie groß ist die Chance, dass zwei denselben Geburtstag haben? Die meisten schätzen etwa 6%, weil 23 neben 365 klein ist.",
          "Die echte Antwort überrascht, und sie ist der Schlüssel zum <b>Geburtstagsparadoxon</b>."
        ],
        "metrics": [
          { "label": "Gäste", "value": "23" },
          { "label": "Tage", "value": "365" }
        ],
        "flows": [ "6%?" ]
      },
      {
        "title": "Es geht um Paare, nicht um Personen",
        "text": [
          "Je zwei Gäste können übereinstimmen, und 23 Gäste bilden 253 <b>Paare</b>. Jedes Paar hat eine Chance von 1 zu 365.",
          "Bei so vielen Chancen liegt die Wahrscheinlichkeit für mindestens einen Treffer bei 50,7%. Grob: Treffer tauchen ab etwa √365 ≈ 19 Personen auf."
        ],
        "subs": { "match": "Chance: 50,7%" },
        "metrics": [
          { "label": "Paare", "value": "253" },
          { "label": "P(Treffer)", "value": "50,7%" }
        ],
        "flows": [ "253 Paare", "Treffer!" ]
      },
      {
        "title": "Auch Hashes haben Geburtstage",
        "text": [
          "Eine <b>Kollision</b> sind zwei verschiedene Eingaben mit demselben Digest. Ein Angreifer hasht zufällige Eingaben und wartet, bis zwei übereinstimmen.",
          "Bei einem n-Bit-Hash dauert das etwa 2<sup>n/2</sup> Versuche, die Wurzel aus 2ⁿ, genau wie √365 bei Geburtstagen."
        ],
        "takeaway": "Ein n-Bit-Hash bietet nur etwa n/2 Bit Kollisionsresistenz.",
        "metrics": [
          { "label": "Einen Digest treffen", "value": "≈ 2ⁿ" },
          { "label": "Irgendein Paar", "value": "≈ 2^(n/2)" }
        ],
        "flows": [ "Digest" ]
      },
      {
        "title": "MD5: 128 Bit, gebrochen",
        "text": [
          "MD5 hat 128-Bit-Digests, also gäbe selbst ein perfektes Design nur 2⁶⁴ Kollisionsresistenz.",
          "Schlimmer: 2004 fanden Forscher Abkürzungen. Heute findet ein Laptop MD5-Kollisionen in Sekunden. MD5 ist für alles Sicherheitsrelevante <b>gebrochen</b>."
        ],
        "metrics": [
          { "label": "MD5-Schranke", "value": "2⁶⁴" },
          { "label": "Echter Angriff", "value": "Sekunden" }
        ],
        "flows": [ "Sekunden" ]
      },
      {
        "title": "SHA-1: 160 Bit, SHAttered",
        "text": [
          "SHA-1 hat 160-Bit-Digests: eine Schranke von 2⁸⁰. 2017 erzeugte der <b>SHAttered</b>-Angriff zwei verschiedene PDFs mit demselben SHA-1.",
          "Es kostete etwa 2⁶³ SHA-1-Berechnungen, riesig, aber bezahlbar für Hardware in Google-Größe. Browser waren schon dabei, SHA-1-Zertifikate auszumustern."
        ],
        "subs": { "real": "SHA-1 · 160 Bit" },
        "metrics": [
          { "label": "SHA-1-Schranke", "value": "2⁸⁰" },
          { "label": "SHAttered (2017)", "value": "≈ 2⁶³" }
        ],
        "flows": [ "≈ 2⁶³ Arbeit" ]
      },
      {
        "title": "SHA-256: 2¹²⁸ und hält",
        "text": [
          "SHA-256 hat 256-Bit-Digests, also braucht eine Kollision etwa 2¹²⁸ Versuche, so viel wie Brute Force auf einen 128-Bit-Schlüssel.",
          "Eine Abkürzung ist nicht bekannt. Nimm <b>SHA-256</b>, SHA-3 oder BLAKE2, wann immer Kollisionen zählen: Zertifikate, Signaturen, Datei-IDs."
        ],
        "takeaway": "Willst du 128 Bit Kollisionssicherheit? Dann brauchst du einen 256-Bit-Hash.",
        "subs": {
          "hash": "256 Bit · 2²⁵⁶ Digests",
          "real": "SHA-256 · 256 Bit"
        },
        "metrics": [
          { "label": "SHA-256-Schranke", "value": "2¹²⁸" },
          { "label": "Bekannter Angriff", "value": "keiner" }
        ],
        "flows": [ "Digest", "2¹²⁸ nötig" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein System nutzt einen 64-Bit-Hash als eindeutige ID für hochgeladene Dateien. Ab wie vielen Dateien wird eine Kollision ungefähr wahrscheinlich?",
        "options": [
          "Etwa 2⁶⁴ Dateien",
          "Etwa 2³² Dateien, rund 4 Milliarden",
          "Etwa 64 Dateien",
          "Nie: 64 Bit sind genug"
        ],
        "why": "Nach der Geburtstagsschranke werden Kollisionen ab etwa 2^(n/2) Elementen wahrscheinlich: 2³² bei einem 64-Bit-Hash."
      },
      {
        "q": "Warum gelten MD5 und SHA-1 als gebrochen, SHA-256 aber nicht?",
        "options": [
          "Sie sind langsamer zu berechnen",
          "Für sie gibt es praktische Kollisionsangriffe; für SHA-256 ist keiner bekannt",
          "Ihre Digests lassen sich zur ursprünglichen Eingabe umkehren"
        ],
        "why": "Forscher erzeugten echte kollidierende Eingaben für MD5 (2004) und SHA-1 (SHAttered, 2017). Für SHA-256 ist keine Abkürzung unter seiner Geburtstagsschranke von 2¹²⁸ bekannt."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of Work",
    "summary": "Ein Miner muss eine Nonce finden, deren SHA-256-Digest mit 0000 beginnt: im Schnitt etwa 65.536 Versuche, während jeder die Antwort mit einem Hash prüfen kann.",
    "nodes": {
      "blk": { "label": "Blockdaten", "sub": "Transaktionen + Nonce 0" },
      "sha": { "label": "SHA-256", "sub": "ein Hash pro Versuch", "tag": "Hash" },
      "chk": { "label": "Beginnt 0000?", "sub": "das Ziel", "tag": "Prüfung" },
      "ver": { "label": "Jeder Node", "sub": "prüft die Antwort" }
    },
    "edges": {
      "b-s": "Daten + Nonce",
      "s-c": "Digest",
      "c-b": "nein: Nonce + 1"
    },
    "steps": [
      {
        "title": "Ein Rätsel, das nur Brute Force löst",
        "text": [
          "Ein Miner will einen Block veröffentlichen. Die Regel: Der SHA-256 des Blocks, inklusive eines Zählers namens <b>Nonce</b>, muss mit vier Hex-Nullen beginnen.",
          "Mit Nonce 0 beginnt der Digest mit 8c1f. Nicht gut genug."
        ],
        "metrics": [
          { "label": "Ziel", "value": "0000…" },
          { "label": "Versuche", "value": "1" }
        ],
        "flows": [ "Nonce 0", "8c1f…" ]
      },
      {
        "title": "Versuchen, scheitern, eins dazu, wiederholen",
        "text": [
          "Hashes sind unvorhersehbar, also gibt es <b>keine Abkürzung</b>: Der Miner erhöht die Nonce und hasht erneut.",
          "Jede Hex-Ziffer ist mit einer Chance von 1 zu 16 eine 0, also kommen vier Nullen einmal in 16⁴ Versuchen vor."
        ],
        "subs": { "blk": "Transaktionen + Nonce 1, 2, 3…" },
        "metrics": [
          { "label": "Chance pro Versuch", "value": "1 / 65.536" },
          { "label": "Versuche", "value": "3" }
        ],
        "flows": [ "Nonce 1", "3a07…", "Nonce + 1" ]
      },
      {
        "title": "Etwa 65.536 Versuche später",
        "text": [
          "Im Schnitt braucht es 16⁴ = 65.536 Versuche. In diesem Spiellauf ergibt Nonce 71.284 einen Digest, der mit 0000a91c beginnt.",
          "Diese Nonce ist der <b>Proof of Work</b>: der Beweis, dass jemand echte Rechenarbeit investiert hat."
        ],
        "subs": { "blk": "Transaktionen + Nonce 71.284" },
        "metrics": [
          { "label": "Versuche im Schnitt", "value": "65.536" },
          { "label": "Dieser Lauf", "value": "71.285" }
        ],
        "flows": [ "Nonce 71.284", "0000a91c…" ],
        "callout": "0000a91c… gefunden (Spiellauf)"
      },
      {
        "title": "Eine Null mehr: 16× die Arbeit",
        "text": [
          "Hebe das Ziel auf fünf Nullen, und der Schnitt wird 16⁵ ≈ 1 Million Versuche; bei sechs Nullen etwa 16,8 Millionen.",
          "Dieser Regler ist die <b>Difficulty</b>. Bitcoin dreht sie so hoch, dass das ganze Netzwerk etwa 10 Minuten pro Block braucht."
        ],
        "subs": { "chk": "Ziel: 5 Nullen" },
        "labels": { "c-b": "nein: weiter" },
        "metrics": [
          { "label": "4 Nullen", "value": "65.536" },
          { "label": "5 Nullen", "value": "1.048.576" },
          { "label": "6 Nullen", "value": "16,8 Mio." }
        ],
        "flows": [ "0000f3…", "reicht nicht" ]
      },
      {
        "title": "Prüfen kostet einen Hash",
        "text": [
          "Jeder kann die Arbeit verifizieren: den Block einmal mit der veröffentlichten Nonce hashen und auf die ersten Ziffern schauen.",
          "Schwer zu finden, trivial zu prüfen: Diese <b>Asymmetrie</b> macht Proof of Work nützlich gegen Spam und in Blockchains."
        ],
        "takeaway": "Proof of Work: teuer zu finden, ein Hash zum Prüfen; jede zusätzliche Hex-Null ist 16× mehr Arbeit.",
        "subs": {
          "chk": "Ziel: 4 Nullen",
          "ver": "1 Hash: gültig"
        },
        "metrics": [
          { "label": "Miner", "value": "≈ 65.536 Hashes" },
          { "label": "Prüfer", "value": "1 Hash" }
        ],
        "flows": [ "Nonce 71.284" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Rätsel verlangt einen Digest, der mit 3 Hex-Nullen beginnt. Wie viele Versuche braucht es im Schnitt ungefähr?",
        "options": [ "3", "48", "4.096", "65.536" ],
        "why": "Jede Hex-Ziffer ist mit Wahrscheinlichkeit 1/16 eine 0, also brauchen drei Nullen etwa 16³ = 4.096 Versuche."
      },
      {
        "q": "Warum kann ein Prüfer einen Proof of Work so günstig checken?",
        "options": [
          "Er nutzt die GPU des Miners mit",
          "Er hasht den Block nur einmal mit der angegebenen Nonce",
          "Er vertraut der Signatur des Miners",
          "Er prüft eine Stichprobe der Versuche"
        ],
        "why": "Die Nonce zu finden braucht viele Versuche, aber die Prüfung braucht nur einen Hash des Blocks mit dieser Nonce."
      }
    ]
  }
});
