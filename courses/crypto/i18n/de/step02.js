// Deutsch: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: ein Hash mit Schlüssel",
    "summary": "Ein Zahlungsanbieter signiert jeden Webhook mit HMAC-SHA256 und einem gemeinsamen Secret, damit dein Server gefälschte „Bestellung bezahlt“-Nachrichten ablehnen kann.",
    "nodes": {
      "prov": { "label": "Zahlungsanbieter", "sub": "sendet Webhooks" },
      "shop": { "label": "Dein Server", "sub": "POST /webhook" },
      "key": { "label": "Webhook-Secret", "sub": "whsec_… einmal geteilt", "tag": "geheim" },
      "atk": { "label": "Angreifer", "sub": "kennt deine URL", "tag": "Angreifer" }
    },
    "edges": {
      "p-s": "bezahlt",
      "a-s": "Fake-Webhook"
    },
    "steps": [
      {
        "title": "„Bestellung 1042 ist bezahlt“",
        "text": [
          "Zahlt ein Kunde 80 $, ruft der Anbieter deinen Server auf: ein <b>Webhook</b>, der sagt, dass Bestellung 1042 bezahlt ist. Dein Server verschickt dann die Ware.",
          "Aber diese URL ist öffentlich. Woher weißt du, dass die Nachricht vom Anbieter kommt?"
        ],
        "metrics": [
          { "label": "Bestellung", "value": "1042" },
          { "label": "Betrag", "value": "80 $" }
        ],
        "flows": [ "1042 bezahlt 80 $" ]
      },
      {
        "title": "Ein einfacher Hash beweist nichts",
        "text": [
          "Angenommen, der Header trüge den SHA-256 des Bodys. Der Angreifer schreibt „Bestellung 1043 bezahlt“, hasht es und schickt beides.",
          "Deine Prüfung klappt, denn ein Hash hat <b>kein Geheimnis</b>: Jeder kann ihn für jede Nachricht berechnen."
        ],
        "metrics": [
          { "label": "Hash-Prüfung", "value": "ok" },
          { "label": "Ware verschickt", "value": "gratis" }
        ],
        "flows": [ "1043 bezahlt + sha256" ]
      },
      {
        "title": "Ein gemeinsames Secret einmischen",
        "text": [
          "Beim Einrichten der Webhooks gibt dir der Anbieter ein Secret, das nur ihr beide kennt.",
          "Jeder Webhook trägt jetzt <b>HMAC</b>-SHA256(secret, body): einen 32-Byte-Tag, der sich komplett ändert, wenn sich das Secret oder ein Byte des Bodys ändert."
        ],
        "metrics": [ { "label": "Tag", "value": "32 Bytes" } ],
        "flows": [ "Secret", "Secret", "Body + Tag" ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Neu berechnen und vergleichen",
        "text": [
          "Dein Server berechnet HMAC-SHA256 des empfangenen Bodys mit seiner eigenen Kopie des Secrets.",
          "Derselbe Tag wie im Header: Der Body kam von einem Secret-Inhaber und wurde nicht verändert. Dieser Tag ist ein <b>MAC</b>, ein Message Authentication Code."
        ],
        "takeaway": "HMAC-Tag = Beweis, dass der Absender den gemeinsamen Schlüssel kennt.",
        "subs": { "shop": "Tag passt: versenden" },
        "flows": [ "1042 bezahlt 80 $" ]
      },
      {
        "title": "Die Fälschung scheitert",
        "text": [
          "Der Angreifer schickt wieder „Bestellung 1043 bezahlt“, jetzt mit einem erfundenen Tag. Ohne das Secret liegt die Chance, den richtigen 256-Bit-Tag zu erraten, bei etwa <b>2⁻²⁵⁶</b>.",
          "Die Tags unterscheiden sich, also antwortet dein Server mit 401 und verschickt nichts."
        ],
        "takeaway": "Einen Hash kann jeder erzeugen. Einen HMAC nur Schlüsselinhaber.",
        "subs": { "shop": "Tag falsch: 401" },
        "metrics": [
          { "label": "Gefälschte Webhooks", "value": "abgelehnt" },
          { "label": "Echte Webhooks", "value": "akzeptiert" }
        ],
        "flows": [ "1043 + geratener Tag" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein interner Dienst signiert Nachrichten mit HMAC. Ein Dritter will später beweisen, dass der Dienst und nicht der Empfänger eine Nachricht geschrieben hat. Leistet HMAC das?",
        "options": [
          "Ja, der Tag beweist, dass der Dienst sie geschrieben hat",
          "Nein: Beide Seiten haben denselben Schlüssel, also hätte jede den Tag erzeugen können",
          "Ja, wenn SHA-512 statt SHA-256 genutzt wird"
        ],
        "why": "Ein MAC beweist die Herkunft nur zwischen den Schlüsselinhabern. Für Außenstehende braucht es eine digitale Signatur, bei der nur der Absender den privaten Schlüssel hat."
      },
      {
        "q": "Welcher Header-Wert stoppt gefälschte Webhooks?",
        "options": [
          "SHA-256(body)",
          "HMAC-SHA256(secret, body)",
          "Der Name des Anbieters in einem „From“-Header",
          "Eine zufällige Request-ID"
        ],
        "why": "Nur ein Wert, der von einem Geheimnis abhängt, das der Angreifer nicht hat, kann die Herkunft beweisen. Alles andere lässt sich kopieren oder neu berechnen."
      }
    ]
  },
  "length-extension": {
    "title": "Warum nicht hash(key + message)",
    "summary": "Eine API signiert „amount=10“ mit SHA-256(key ‖ message). Ein Angreifer, der den Schlüssel nie sieht, hängt „&admin=true“ an und berechnet trotzdem einen gültigen Tag.",
    "nodes": {
      "cli": { "label": "Client", "sub": "signierter Request" },
      "api": { "label": "API-Server", "sub": "tag = sha256(key‖msg)" },
      "atk": { "label": "Angreifer", "sub": "kein Key", "tag": "Angreifer" },
      "st": { "label": "SHA-256-State", "sub": "Digest = letzter State", "tag": "Interna" }
    },
    "edges": {
      "c-a": "msg + Tag",
      "c-x": "beobachtet",
      "x-s": "fortsetzen",
      "s-a": "gefälscht"
    },
    "steps": [
      {
        "title": "Ein selbstgebauter MAC",
        "text": [
          "Eine API prüft Requests mit tag = SHA-256(key ‖ message), der Schlüssel vorne angeklebt. Sieht sicher aus: Ohne Schlüssel kann niemand den Tag berechnen.",
          "Das ist ein <b>Secret-Prefix-MAC</b>, und er ist kaputt."
        ],
        "flows": [ "amount=10 · 9b74…" ],
        "callout": "sha256(key ‖ „amount=10“) = 9b74…"
      },
      {
        "title": "Der Angreifer sieht einen signierten Request",
        "text": [
          "Der Angreifer bekommt <b>eine Nachricht und ihren Tag</b>: aus dem eigenen Account, einer Logdatei oder einem Proxy. Der Schlüssel bleibt geheim.",
          "Mehr braucht er nicht, wegen der Art, wie SHA-256 gebaut ist."
        ],
        "metrics": [
          { "label": "Angreifer kennt", "value": "msg + Tag" },
          { "label": "Key", "value": "unbekannt" }
        ],
        "flows": [ "amount=10 · 9b74…" ],
        "callout": "msg \"amount=10\", Tag 9b74…, Key ???"
      },
      {
        "title": "Der Digest ist der Zustand der Maschine",
        "text": [
          "SHA-256 frisst die Eingabe in 64-Byte-Blöcken und trägt einen 256-Bit-State von Block zu Block. Dieses Design heißt <b>Merkle–Damgård</b>.",
          "Der finale Digest ist einfach dieser State. Der Tag 9b74… verrät dem Angreifer also, wo das Hashen aufgehört hat."
        ],
        "flows": [ "9b74… laden" ]
      },
      {
        "title": "Weiterhashen: ein gültiger gefälschter Tag",
        "text": [
          "Der Angreifer setzt bei diesem State fort und hasht weitere Bytes: das Padding von SHA-256, dann „&admin=true“. Das Ergebnis ist der korrekte Tag für die längere Nachricht.",
          "Diese <b>Length Extension</b> braucht nur eine Schätzung der Schlüssellänge, und ein paar Versuche decken die ab."
        ],
        "subs": { "api": "Tag gültig: Admin!" },
        "metrics": [
          { "label": "Key nötig", "value": "nein" },
          { "label": "Gefälschter Tag", "value": "akzeptiert" }
        ],
        "flows": [ "…&admin=true · c41e…" ]
      },
      {
        "title": "Ist passiert: Flickr, 2009",
        "text": [
          "Flickrs API signierte Aufrufe mit einem MD5-Hash von secret ‖ Parameter. 2009 fälschten die Forscher Duong und Rizzo signierte Aufrufe mit genau diesem Angriff.",
          "MD5, SHA-1, SHA-256 und SHA-512 sind so eingesetzt alle <b>angreifbar</b>."
        ],
        "metrics": [ { "label": "Flickr-API", "value": "2009" } ],
        "flows": [ "fortsetzen", "gefälscht" ]
      },
      {
        "title": "Die Lösung: HMAC",
        "text": [
          "<b>HMAC</b> hasht zweimal: ein innerer Hash aus Schlüssel und Nachricht, dann ein äußerer Hash wieder mit dem Schlüssel. Der Tag ist der äußere Digest, der nichts Brauchbares über den inneren State verrät.",
          "Innen dasselbe SHA-256, aber Extension-Angriffe scheitern."
        ],
        "takeaway": "Bau einen MAC nie als hash(key ‖ msg). Nimm HMAC.",
        "subs": { "api": "HMAC-SHA256: abgelehnt" },
        "metrics": [ { "label": "Gefälschter Tag", "value": "abgelehnt" } ],
        "flows": [ "gefälscht" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Kollege schlägt tag = SHA-256(secret + userId) für Login-Cookies vor. Was ist das Hauptproblem?",
        "options": [
          "SHA-256 ist zu langsam für Cookies",
          "Ein Angreifer kann die Daten verlängern und ohne Secret einen gültigen Tag berechnen",
          "Der Tag ist zu kurz",
          "Nichts, solange das Secret lang ist"
        ],
        "why": "Secret-Prefix-Hashing mit einem Merkle–Damgård-Hash erlaubt Length Extension, egal wie lang das Secret ist. HMAC-SHA256 ist die Standardlösung."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Tags in konstanter Zeit vergleichen",
    "summary": "Ein Server prüft HMAC-Tags mit einem Vergleich, der früh abbricht, und seine Antwortzeit verrät einem Angreifer Byte für Byte, wie viele Bytes stimmten.",
    "nodes": {
      "atk": { "label": "Angreifer", "sub": "schickt geratene Tags", "tag": "Angreifer" },
      "srv": { "label": "Tag-Prüfung", "sub": "stoppt beim 1. Fehler" },
      "clk": { "label": "Stoppuhr", "sub": "mittelt 1000e Versuche" },
      "tag": { "label": "Gewonnener Tag", "sub": "?? ?? ?? … (32 Bytes)" }
    },
    "edges": {
      "a-s": "raten",
      "s-a": "401",
      "a-c": "messen"
    },
    "steps": [
      {
        "title": "Das übliche „==“ stoppt früh",
        "text": [
          "Der Server prüft den HMAC-Tag eines gefälschten Requests mit einem normalen Vergleich. Er läuft die 32 Bytes von links nach rechts ab und kehrt beim ersten Unterschied zurück: ein <b>Early Exit</b>.",
          "Richtige Antwort, jedes Mal. Aber nicht immer in derselben Zeit."
        ],
        "flows": [ "00 00 00…", "401" ],
        "callout": "Byte 1: 00 ≠ a7 → Stopp"
      },
      {
        "title": "Die Zeit verrät, wie weit er kam",
        "text": [
          "Stimmt das erste Byte, läuft die Schleife einen Schritt länger. Der Unterschied ist winzig, Nanosekunden, aber gemittelt über Tausende Requests scheint er durch das Netzwerkrauschen durch.",
          "Information, die über die Zeit leakt, ist ein <b>Timing-Seitenkanal</b>."
        ],
        "metrics": [
          { "label": "1. Byte falsch", "value": "schneller" },
          { "label": "1. Byte richtig", "value": "etwas langsamer" }
        ],
        "flows": [ "raten", "401", "Δt" ]
      },
      {
        "title": "Byte 1: alle 256 Werte probieren",
        "text": [
          "Der Angreifer schickt 256 Versionen des Tags, ändert nur das erste Byte, jede viele Male. Die langsamste, a7, ist richtig.",
          "Er kennt jetzt ein Byte, <b>ohne den Schlüssel</b>."
        ],
        "subs": { "tag": "a7 ?? ?? … (32 Bytes)" },
        "metrics": [ { "label": "Versuche für Byte 1", "value": "256" } ],
        "flows": [ "a5", "a6", "a7", "a7 am langsamsten" ]
      },
      {
        "title": "Dann das nächste Byte, und das nächste",
        "text": [
          "Mit a7 fest wird Byte 2 genauso gefunden: 3f. Dann Byte 3 und so weiter.",
          "Das sind etwa 32 × 256 = 8.192 Versuche (mal die Wiederholungen gegen das Rauschen) statt 2²⁵⁶. Der Angriff funktioniert <b>Byte für Byte</b>."
        ],
        "subs": { "tag": "a7 3f 9c 02 … (32 Bytes)" },
        "metrics": [
          { "label": "Byte für Byte", "value": "≈ 8.192 Versuche" },
          { "label": "Blind raten", "value": "2²⁵⁶" }
        ],
        "flows": [ "a7 3f ??", "401 (langsamer)" ]
      },
      {
        "title": "Die Lösung: immer jedes Byte prüfen",
        "text": [
          "Ein <b>Vergleich in konstanter Zeit</b> schaut sich alle 32 Bytes an, egal wo sie sich unterscheiden, also dauert ein falscher Tag immer gleich lang.",
          "Nimm die Funktion der Bibliothek: hmac.compare_digest in Python, crypto.timingSafeEqual in Node.js, MessageDigest.isEqual in Java."
        ],
        "takeaway": "Prüfe MACs mit einem Vergleich in konstanter Zeit, nie mit ==.",
        "subs": {
          "srv": "prüft alle 32 Bytes",
          "tag": "?? ?? ?? … (32 Bytes)"
        },
        "metrics": [ { "label": "Timing-Leak", "value": "keins" } ],
        "flows": [ "raten", "401", "Δt = 0" ]
      }
    ],
    "quiz": [
      {
        "q": "Dein Node.js-Code prüft ein HMAC mit `if (receivedTag === expectedTag)`. Was solltest du ändern?",
        "options": [
          "Nichts: === ist exakt",
          "crypto.timingSafeEqual auf die beiden Buffer anwenden",
          "Von HMAC-SHA256 auf HMAC-SHA512 wechseln",
          "Vor jeder Antwort eine zufällige Verzögerung einbauen"
        ],
        "why": "=== kann beim ersten abweichenden Zeichen stoppen und Timing leaken. Ein Vergleich in konstanter Zeit beseitigt das Leak; zufällige Verzögerungen fügen nur Rauschen hinzu, das Mitteln wieder entfernt."
      }
    ]
  }
});
