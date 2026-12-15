// Deutsch: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Schloss, Fingerabdruck, Siegel",
    "summary": "Ana mailt Ben über Café-WLAN eine Rechnung über 500 $. Eve liest sie, Mallory ändert sie, und jedes Krypto-Werkzeug stoppt einen anderen Angriff.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "Rechnung: 500 $" },
      "wifi": { "label": "Café-WLAN", "sub": "jeder in der Nähe", "tag": "Netzwerk" },
      "ben": { "label": "Ben", "sub": "zahlt Rechnungen" },
      "eve": { "label": "Eve", "sub": "liest Traffic", "tag": "Angreifer" },
      "mal": { "label": "Mallory", "sub": "ändert Traffic", "tag": "Angreifer" },
      "tools": { "label": "Werkzeugkiste", "sub": "(leer)" }
    },
    "edges": {
      "a-w": "Rechnung",
      "w-b": "Rechnung",
      "w-e": "Kopie",
      "m-w": "ändern"
    },
    "steps": [
      {
        "title": "Eine Rechnung quert ein offenes Netz",
        "text": [
          "Ana schickt Ben eine Rechnung: Zahle 500 $ auf ihr Bankkonto. Sie läuft über Café-WLAN, wo jeder in der Nähe die Pakete sehen oder ändern kann.",
          "Kryptografie gibt ein paar getrennte <b>Versprechen</b>. Schauen wir, welchen Angriff jedes davon stoppt."
        ],
        "metrics": [ { "label": "Rechnung", "value": "500 $" } ],
        "flows": [ "500 $", "500 $" ]
      },
      {
        "title": "Eve liest alles mit",
        "text": [
          "Eve hört nur zu. Sie kopiert die Rechnung und kennt jetzt Anas Bankkonto und ihre Kunden.",
          "Das gebrochene Versprechen ist <b>Vertraulichkeit</b>: Nur Ana und Ben sollten sie lesen können."
        ],
        "metrics": [ { "label": "Vertraulichkeit", "value": "gebrochen" } ],
        "flows": [ "500 $", "Kopie" ],
        "callout": "Zahle 500 $ an IBAN DE89 3704…"
      },
      {
        "title": "Mallory ändert den Betrag",
        "text": [
          "Mallory ist schlimmer: Sie sitzt in der Mitte und macht aus 500 $ 5.000 $, mit ihrer eigenen Kontonummer.",
          "Ben merkt nichts. Das gebrochene Versprechen ist <b>Integrität</b>: Die Nachricht kommt genau so an, wie sie gesendet wurde."
        ],
        "metrics": [
          { "label": "Integrität", "value": "gebrochen" },
          { "label": "Ben zahlt", "value": "5.000 $" }
        ],
        "flows": [ "500 $", "ändern", "5.000 $" ]
      },
      {
        "title": "Das Schloss: Verschlüsselung",
        "text": [
          "Ana und Ben teilen einen geheimen Schlüssel. Ana verwürfelt die Rechnung damit: <b>Verschlüsselung</b>. Eve kopiert jetzt nur noch Rauschen.",
          "Vorsicht: Ein Schloss versteckt den Inhalt, beweist allein aber nicht, dass niemand ihn manipuliert hat."
        ],
        "subs": {
          "ana": "verschlüsselt mit Key",
          "eve": "sieht nur Rauschen",
          "tools": "Schloss: Geheimhaltung"
        },
        "metrics": [ { "label": "Vertraulichkeit", "value": "gewahrt" } ],
        "flows": [ "9f3a…", "9f3a…" ],
        "callout": "9f3a 1c77 e0b2 … (Rauschen)"
      },
      {
        "title": "Der Fingerabdruck: ein Hash",
        "text": [
          "Ana hängt einen <b>Hash</b> der Rechnung an, einen kurzen Fingerabdruck. Jede Änderung an der Rechnung ändert ihn.",
          "Aber jeder kann einen Hash berechnen. Mallory ändert den Betrag, berechnet einen neuen Fingerabdruck, und Bens Prüfung klappt trotzdem."
        ],
        "subs": { "tools": "Schloss: geheim · Hash: Änderung" },
        "metrics": [
          { "label": "Versehentliche Änderung", "value": "erkannt" },
          { "label": "Mallory", "value": "nicht gestoppt" }
        ],
        "flows": [ "5.000 $ + neuer Hash", "Prüfung ok" ]
      },
      {
        "title": "Das Siegel: MAC oder Signatur",
        "text": [
          "Ein Siegel ist ein Fingerabdruck, den nur der Schlüsselinhaber erzeugen kann. Ein <b>MAC</b> mischt den gemeinsamen Schlüssel in den Tag; eine digitale Signatur nutzt Anas privaten Schlüssel.",
          "Mallory kann das Siegel für 5.000 $ nicht neu berechnen, also lehnt Ben die Änderung ab."
        ],
        "takeaway": "Nur ein Siegel mit Schlüssel stoppt einen Angreifer, der ändern und neu berechnen kann.",
        "subs": {
          "ben": "lehnt falsches Siegel ab",
          "mal": "Änderung abgelehnt",
          "tools": "Schloss: geheim · Hash: Änderung · Siegel: Absender"
        },
        "metrics": [
          { "label": "Integrität", "value": "gewahrt" },
          { "label": "Authentizität", "value": "gewahrt" }
        ],
        "flows": [ "5.000 $, altes Siegel", "Siegel ungültig" ]
      },
      {
        "title": "Jedes Werkzeug hält ein Versprechen",
        "text": [
          "Echte Systeme wie HTTPS kombinieren alle drei: verschlüsseln für Geheimhaltung, siegeln für Integrität und Herkunft.",
          "Wenn du ein Werkzeug wählst, frag zuerst, <b>welches Versprechen</b> du brauchst. Die meisten Krypto-Bugs entstehen, weil ein Schloss genutzt wurde, wo ein Siegel nötig war, oder umgekehrt."
        ],
        "takeaway": "Das Schloss versteckt, der Fingerabdruck erkennt Änderungen, das Siegel beweist den Absender.",
        "subs": { "ben": "zahlt 500 $" },
        "metrics": [
          { "label": "Geheimhaltung", "value": "Schloss" },
          { "label": "Integrität", "value": "Siegel" },
          { "label": "Herkunft", "value": "Siegel" }
        ],
        "flows": [ "verschlossen + gesiegelt", "500 $" ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Firma verschlüsselt ihre Backups, fügt aber nie einen MAC oder eine Signatur hinzu. Welcher Angriff wird NICHT verhindert?",
        "options": [
          "Jemand liest die Backup-Dateien",
          "Jemand verändert die Backup-Dateien unbemerkt",
          "Jemand errät den Dateiinhalt aus dem Ciphertext"
        ],
        "why": "Verschlüsselung bringt Geheimhaltung. Änderungen zu erkennen braucht Integritätsschutz: einen MAC, eine Signatur oder eine authentifizierte Chiffre."
      },
      {
        "q": "Eine Download-Seite zeigt einen SHA-256-Hash neben der Datei, beide vom selben gehackten Server. Was beweist der Hash?",
        "options": [
          "Dass die Datei das Original ist",
          "Nichts Nützliches: Der Angreifer kann beides ersetzen",
          "Dass der Server echt ist"
        ],
        "why": "Ein Hash hat keinen Schlüssel, also kann jeder, der die Datei ändert, auch einen passenden Hash veröffentlichen. Herkunft zu beweisen braucht ein Siegel: einen MAC oder eine Signatur."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Geheimer Schlüssel, offenes Design",
    "summary": "Ein Angreifer hat die vollständige AES-Spezifikation und den Ciphertext; nur der 128-Bit-Schlüssel fehlt, und alle Schlüssel durchzuprobieren würde etwa 10¹⁹ Jahre dauern.",
    "nodes": {
      "design": { "label": "AES-Design", "sub": "veröffentlicht, geprüft", "tag": "öffentlich" },
      "key": { "label": "Geheimer Key", "sub": "128 Zufallsbits", "tag": "geheim" },
      "enc": { "label": "Verschlüsseln", "sub": "AES-128", "tag": "Chiffre" },
      "ct": { "label": "Ciphertext", "sub": "offen gesendet" },
      "atk": { "label": "Angreifer", "sub": "kennt AES, nicht den Key", "tag": "Angreifer" },
      "rig": { "label": "Knack-Rig", "sub": "10¹² Keys / Sekunde", "tag": "Angreifer" }
    },
    "edges": {
      "d-e": "Algorithmus",
      "k-e": "Key",
      "e-c": "Ciphertext",
      "d-a": "liest Spec",
      "r-c": "Key testen"
    },
    "steps": [
      {
        "title": "Zwei Eingaben: Design und Schlüssel",
        "text": [
          "Eine Chiffre wie AES hat zwei Teile: den Algorithmus, der öffentlich ist, und einen Schlüssel, den nur du kennst.",
          "<b>Kerckhoffs’ Prinzip</b>: Ein System soll sicher bleiben, auch wenn alles außer dem Schlüssel öffentlich ist."
        ],
        "metrics": [
          { "label": "Öffentlich", "value": "Algorithmus" },
          { "label": "Geheim", "value": "nur der Key" }
        ],
        "flows": [ "AES", "Key", "9f3a…" ]
      },
      {
        "title": "Nimm an, der Angreifer kennt das Design",
        "text": [
          "Der Angreifer liest die AES-Spezifikation, lädt Open-Source-Code herunter und fängt den Ciphertext ab. Das ist in Ordnung.",
          "Den Algorithmus stattdessen zu verstecken, <b>Security through Obscurity</b>, scheitert, sobald jemand ihn per Reverse Engineering rekonstruiert, und ein geheimes Design wird nie öffentlich geprüft."
        ],
        "flows": [ "Spec" ],
        "callout": "Ich habe die Spec, den Code und den Ciphertext. Keinen Key."
      },
      {
        "title": "Bleibt nur: den Schlüssel raten",
        "text": [
          "Ohne Schwachstelle in AES bleibt nur <b>Brute Force</b>: Schlüssel einen nach dem anderen probieren, bis der Ciphertext zu etwas Sinnvollem entschlüsselt.",
          "Dieses Rig probiert eine Billion (10¹²) Schlüssel pro Sekunde."
        ],
        "metrics": [
          { "label": "Mögliche Keys", "value": "2¹²⁸ ≈ 3,4×10³⁸" },
          { "label": "Tempo", "value": "10¹² / s" }
        ],
        "flows": [ "Key #1", "Key #2", "Key #3" ]
      },
      {
        "title": "10¹⁹ Jahre",
        "text": [
          "3,4×10³⁸ Schlüssel bei 10¹² pro Sekunde sind etwa 3,4×10²⁶ Sekunden: rund <b>10¹⁹ Jahre</b>, um alle zu probieren.",
          "Das Universum ist etwa 1,4×10¹⁰ Jahre alt. Eine Milliarde solcher Rigs bräuchte immer noch zehn Milliarden Jahre."
        ],
        "takeaway": "Ein 128-Bit-Schlüssel lässt sich nicht per Brute Force knacken. Angreifer suchen andere Schwächen.",
        "metrics": [
          { "label": "Zeit für alle", "value": "≈ 10¹⁹ Jahre" },
          { "label": "Alter Universum", "value": "1,4×10¹⁰ Jahre" }
        ],
        "flows": [ "rät noch" ]
      },
      {
        "title": "Ein 40-Bit-Schlüssel fällt in einer Sekunde",
        "text": [
          "In den 1990ern beschränkten US-Exportregeln manche Produkte auf 40-Bit-Schlüssel, sogenannte <b>Export-Grade</b>-Krypto.",
          "2⁴⁰ sind etwa 1,1×10¹² Schlüssel: Dasselbe Rig probiert sie alle in etwa einer Sekunde."
        ],
        "subs": { "key": "40 Bit (Export-Grade)" },
        "metrics": [
          { "label": "Mögliche Keys", "value": "2⁴⁰ ≈ 1,1×10¹²" },
          { "label": "Zeit für alle", "value": "≈ 1 Sekunde" }
        ],
        "flows": [ "gefunden" ]
      },
      {
        "title": "Jedes Bit verdoppelt die Arbeit",
        "text": [
          "Von 40 auf 128 Bit macht den Angriff nicht 3-mal schwerer, sondern 2⁸⁸-mal, weil jedes zusätzliche Bit die Zahl der Schlüssel <b>verdoppelt</b>.",
          "Also: Design öffentlich, Schlüssel geheim, Schlüssel lang."
        ],
        "takeaway": "Öffentlicher Algorithmus, geheimer Schlüssel, langer Schlüssel.",
        "subs": { "key": "128 Zufallsbits" },
        "metrics": [ { "label": "40 → 128 Bit", "value": "2⁸⁸ × mehr Arbeit" } ],
        "flows": [ "128-Bit-Key", "9f3a…" ]
      }
    ],
    "quiz": [
      {
        "q": "DES nutzt 56-Bit-Schlüssel. Wie lange dauert es bei 10¹² Schlüsseln pro Sekunde ungefähr, alle zu probieren?",
        "options": [
          "Etwa 20 Stunden",
          "Etwa 2.000 Jahre",
          "Etwa 10¹⁹ Jahre",
          "Etwa eine Sekunde"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ Schlüssel ÷ 10¹² pro Sekunde ≈ 72.000 Sekunden, etwa 20 Stunden. Deshalb wurde DES ausgemustert."
      },
      {
        "q": "Ein Anbieter sagt: „Unsere Chiffre ist proprietär und geheim, also sicherer als AES.“ Was ist die beste Antwort?",
        "options": [
          "Stimmt: Was Angreifer nicht sehen, können sie nicht angreifen",
          "Ein geheimes Design leakt irgendwann und wurde nie öffentlich geprüft; nur der Schlüssel sollte geheim sein",
          "Nur wenn sein Schlüssel länger als 128 Bit ist"
        ],
        "why": "Kerckhoffs’ Prinzip: Nimm an, der Angreifer kennt den Algorithmus. Öffentlichen, gut untersuchten Chiffren vertraut man gerade, weil viele Experten daran gescheitert sind, sie zu brechen."
      }
    ]
  }
});
