// Deutsch: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Sicherer Zufall vs. Math.random",
    "summary": "Eine Website erzeugt Tokens zum Passwort-Reset mit Math.random. Ein Angreifer fordert ein paar für sein eigenes Konto an, rekonstruiert den Zustand des Generators und sagt das Token des Opfers voraus.",
    "nodes": {
      "atk": { "label": "Angreifer", "sub": "hat auch ein Konto", "tag": "Angreifer" },
      "vic": { "label": "Ana", "sub": "bekommt Reset-Mails" },
      "app": { "label": "Reset-Dienst", "sub": "token = Math.random()" },
      "prng": { "label": "PRNG-State", "sub": "128 Bit, eine Formel", "tag": "allg. PRNG" },
      "os": { "label": "OS-CSPRNG", "sub": "Hardware-Entropie", "tag": "sicher" },
      "sol": { "label": "State-Solver", "sub": "kennt den Algorithmus" }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 Bytes",
      "a-v": "Token mailen",
      "x-a": "Reset",
      "a-x": "Token",
      "x-s": "3 Tokens"
    },
    "steps": [
      {
        "title": "Tokens, die zufällig aussehen",
        "text": [
          "Passwort vergessen? Die Website mailt einen Reset-Link mit einem Token aus Math.random(). Es sieht zufällig aus: k3f9q2xw….",
          "Aber Math.random ist ein <b>PRNG</b>: eine feste Formel, die einen kleinen internen Zustand in die nächste Zahl verwandelt. Gebaut für Spiele und Simulationen, nicht für Geheimnisse."
        ],
        "flows": [ "next()", "k3f9q2xw…" ]
      },
      {
        "title": "Der Angreifer sammelt ein paar Tokens",
        "text": [
          "Der Angreifer klickt dreimal auf „Passwort vergessen“ für sein eigenes Konto und bekommt drei Tokens.",
          "Jedes Token ist ein Stück der <b>Ausgabe</b> des Generators, und die Ausgaben hängen direkt vom versteckten Zustand ab."
        ],
        "metrics": [ { "label": "Gesehene Tokens", "value": "3" } ],
        "flows": [ "Reset bitte", "next()", "Token 1, 2, 3" ]
      },
      {
        "title": "Den versteckten Zustand ausrechnen",
        "text": [
          "Der Algorithmus ist öffentlich (V8 nutzt xorshift128+). Ein Solver findet den einen 128-Bit-Zustand, der diese drei Tokens erzeugt. Das ist <b>State Recovery</b>.",
          "Ab jetzt kann der Angreifer jede künftige Ausgabe berechnen."
        ],
        "metrics": [ { "label": "Versteckter State", "value": "rekonstruiert" } ],
        "flows": [ "3 Tokens", "State gefunden" ]
      },
      {
        "title": "Anas Token vorhersagen",
        "text": [
          "Der Angreifer fordert einen Reset für Anas Konto an. Die Website mailt ihr die nächste Ausgabe, die der Angreifer schon berechnet hat.",
          "Er öffnet den Reset-Link, bevor Ana die Mail liest. Das ist eine <b>Kontoübernahme</b>."
        ],
        "metrics": [ { "label": "Anas Konto", "value": "übernommen" } ],
        "flows": [ "Reset Ana", "p8d1m0zr…", "p8d1m0zr…" ],
        "callout": "Vorhergesagtes nächstes Token: p8d1m0zr…"
      },
      {
        "title": "Nimm den CSPRNG des OS",
        "text": [
          "Ein <b>CSPRNG</b> (kryptografisch sicherer PRNG) wird vom Betriebssystem aus Hardware-Rauschen geseedet und ist so gebaut, dass vergangene Ausgaben nichts über künftige verraten.",
          "Nimm crypto.randomBytes in Node.js, secrets in Python, SecureRandom in Java. Der Solver kommt nicht weiter."
        ],
        "takeaway": "Alles Geheime (Keys, Tokens, Salts, Nonces) kommt aus dem CSPRNG des OS.",
        "subs": { "app": "Token = 32 CSPRNG-Bytes" },
        "metrics": [ { "label": "Vorhersage", "value": "unmöglich" } ],
        "flows": [ "32 Bytes", "Token", "kein Muster" ]
      }
    ],
    "quiz": [
      {
        "q": "Welche Quelle ist in Python richtig für eine Session-ID?",
        "options": [
          "random.randint, geseedet mit der aktuellen Zeit",
          "secrets.token_urlsafe(32)",
          "uuid1(), das Zeitstempel und MAC-Adresse enthält",
          "hash(username + time)"
        ],
        "why": "Das Modul secrets liest den CSPRNG des OS. Das Modul random, Zeitstempel und uuid1 sind für einen Angreifer vorhersagbar."
      },
      {
        "q": "PRNGs im Stil von Math.random mit einem geheimen 64-Bit-Seed zu seeden löst das Problem. Stimmt das?",
        "options": [
          "Stimmt: Ein geheimer Seed macht die Ausgaben unvorhersagbar",
          "Falsch: Die Ausgaben verraten weiter den State, und die Formel ist nicht dafür gebaut, ihn zu verstecken"
        ],
        "why": "Ein allgemeiner PRNG verrät seinen Zustand über seine Ausgaben, egal wie er geseedet wurde. Ein CSPRNG ist so gebaut, dass Ausgaben den Zustand nicht offenlegen."
      }
    ]
  },
  "entropy": {
    "title": "Entropie heißt Rateversuche zählen",
    "summary": "Ein zufälliges Passwort aus 8 Kleinbuchstaben hat etwa 38 Bit Entropie, vier Zufallswörter aus einer Liste mit 7.776 Wörtern etwa 52, ein Zufallsschlüssel 128: Jedes Bit verdoppelt die Versuche.",
    "nodes": {
      "pw": { "label": "8 Kleinbuchstaben", "sub": "qmzvtrkb" },
      "dw": { "label": "4 Zufallswörter", "sub": "otter-lamp-ninth-grove" },
      "key": { "label": "128-Bit-Key", "sub": "Zufallsbytes" },
      "coin": { "label": "Ein Bit", "sub": "2 Optionen · 10 Bit = 1.024" },
      "rig": { "label": "Rate-Rig", "sub": "10¹⁰ Versuche / s", "tag": "Angreifer" }
    },
    "edges": {
      "r-p": "2³⁸ Versuche",
      "r-d": "2⁵² Versuche",
      "r-k": "2¹²⁸ Versuche"
    },
    "steps": [
      {
        "title": "Ein Bit ist ein Münzwurf",
        "text": [
          "Ein zufälliger Münzwurf hat zwei gleich wahrscheinliche Ergebnisse: ein Bit. Zehn Würfe ergeben 2¹⁰ = 1.024 Ergebnisse.",
          "<b>Entropie</b> zählt in Bit, wie viele gleich wahrscheinliche Werte ein Geheimnis haben könnte. Jedes zusätzliche Bit verdoppelt die Versuche, die ein Angreifer braucht."
        ],
        "metrics": [
          { "label": "1 Bit", "value": "2" },
          { "label": "10 Bit", "value": "1.024" },
          { "label": "20 Bit", "value": "≈ 1 Million" }
        ]
      },
      {
        "title": "8 zufällige Kleinbuchstaben: 38 Bit",
        "text": [
          "Jeder Buchstabe hat 26 Optionen, also ergeben 8 Buchstaben 26⁸ ≈ 2×10¹¹ Passwörter. Das sind etwa 2³⁸: <b>38 Bit</b>.",
          "Gegen einen schnellen Hash mit 10¹⁰ Versuchen pro Sekunde dauert es etwa 21 Sekunden, alle zu probieren."
        ],
        "metrics": [
          { "label": "Entropie", "value": "≈ 38 Bit" },
          { "label": "Zeit für alle", "value": "≈ 21 s" }
        ],
        "flows": [ "raten" ]
      },
      {
        "title": "4 Zufallswörter: 52 Bit",
        "text": [
          "Würfle 4 Wörter aus einer Liste mit 7.776 Wörtern (die <b>Diceware</b>-Methode). Jedes Wort bringt log₂ 7.776 ≈ 12,9 Bit; vier ergeben etwa 52.",
          "Dasselbe Rig: etwa 4 Tage. Hinter einem langsamen Hash wie bcrypt viel länger. Und man kann es sich leicht merken."
        ],
        "metrics": [
          { "label": "Entropie", "value": "≈ 52 Bit" },
          { "label": "Zeit für alle", "value": "≈ 4 Tage" }
        ],
        "flows": [ "raten" ]
      },
      {
        "title": "Ein zufälliger 128-Bit-Schlüssel",
        "text": [
          "Ein Schlüssel aus 16 Zufallsbytes vom CSPRNG hat <b>128 Bit</b>: 2¹²⁸ ≈ 3,4×10³⁸ Werte.",
          "Bei 10¹⁰ Versuchen pro Sekunde sind das etwa 10²¹ Jahre. Maschinen brauchen Schlüssel; Menschen brauchen Passphrasen."
        ],
        "metrics": [
          { "label": "Entropie", "value": "128 Bit" },
          { "label": "Zeit für alle", "value": "≈ 10²¹ Jahre" }
        ],
        "flows": [ "raten" ]
      },
      {
        "title": "Nur Zufall zählt",
        "text": [
          "Diese Zahlen gelten nur, wenn das Geheimnis <b>zufällig</b> gewählt wurde. „Sunshine1“ hat auch 9 Zeichen, aber Menschen wählen es, also steht es weit oben auf jeder Rateliste.",
          "Entropie misst, wie das Geheimnis gewählt wurde, nicht wie es aussieht."
        ],
        "takeaway": "Entropie = log₂(gleich wahrscheinliche Optionen). Jedes Bit verdoppelt die Arbeit des Angreifers.",
        "subs": { "pw": "Sunshine1: vom Menschen" },
        "metrics": [
          { "label": "+1 Bit", "value": "2× Versuche" },
          { "label": "+10 Bit", "value": "≈ 1.000× Versuche" }
        ],
        "flows": [ "Sunshine1?", "raten", "raten" ]
      }
    ],
    "quiz": [
      {
        "q": "Eine PIN hat 6 zufällige Ziffern. Wie viel Bit Entropie sind das etwa?",
        "options": [ "6 Bit", "Etwa 20 Bit", "Etwa 60 Bit", "128 Bit" ],
        "why": "10⁶ = 1.000.000 Werte, und 2²⁰ ≈ 1.048.576, also etwa 20 Bit. Wenig, deshalb brauchen PINs eine Begrenzung der Versuche."
      },
      {
        "q": "Ein Passwortgenerator wählt 5 Zufallswörter aus einer Liste mit 7.776 Wörtern. Wie viel Bit sind das etwa?",
        "options": [ "Etwa 39", "Etwa 52", "Etwa 65", "Etwa 128" ],
        "why": "Jedes Wort bringt log₂ 7.776 ≈ 12,9 Bit, also ergeben 5 Wörter etwa 65 Bit: 7.776-mal mehr Versuche als 4 Wörter."
      }
    ]
  }
});
