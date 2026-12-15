// Deutsch: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman mit Farbe",
    "summary": "Ana und Ben einigen sich über Café-WLAN auf eine geheime Farbe, während Eve jeden Farbeimer sieht, den sie schicken: Mischen ist leicht, Entmischen nicht.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "Laptop im Café" },
      "wifi": { "label": "Café-WLAN", "sub": "jeder kann mithören", "tag": "Netzwerk" },
      "ben": { "label": "Ben", "sub": "Laptop im Café" },
      "base": { "label": "Öffentliche Basis", "sub": "Gelb · allen bekannt" },
      "eve": { "label": "Eve", "sub": "kopiert jede Mischung", "tag": "Angreifer" }
    },
    "edges": {
      "w-e": "Kopie"
    },
    "steps": [
      {
        "title": "Zwei Fremde, ein offenes Netz",
        "text": [
          "Ana und Ben wollen ihren Chat verschlüsseln, also brauchen sie denselben geheimen Schlüssel. Sie haben sich nie getroffen, und alles, was sie senden, geht über das Café-WLAN.",
          "Können sich zwei Menschen auf ein Geheimnis einigen, während alle mithören? Das ist <b>Schlüsselaustausch</b>."
        ],
        "metrics": [
          { "label": "Gemeinsames Geheimnis", "value": "noch keins" },
          { "label": "Privater Kanal", "value": "keiner" }
        ]
      },
      {
        "title": "Start mit einer öffentlichen Farbe",
        "text": [
          "Stell dir Geheimnisse als Farbe vor. Beide einigen sich öffentlich auf eine <b>Grundfarbe</b>: Gelb.",
          "Noch ist nichts versteckt. Jeder im Café darf die Basis kennen."
        ],
        "flows": [ "Gelb", "Gelb" ]
      },
      {
        "title": "Jeder mischt eine private Farbe hinein",
        "text": [
          "Ana fügt eine <b>private Farbe</b> hinzu, Rot, die sie nie verschickt. Ben fügt Blau hinzu. Ana hat jetzt Orange, Ben hat Grün.",
          "Mischen dauert eine Sekunde. Eine Mischung wieder in ihre Farben zu trennen ist praktisch unmöglich."
        ],
        "takeaway": "Leicht in eine Richtung, schwer rückgängig zu machen: Diese Asymmetrie ist der ganze Trick.",
        "subs": {
          "ana": "geheim Rot · Mix Orange",
          "ben": "geheim Blau · Mix Grün"
        }
      },
      {
        "title": "Die Mischungen öffentlich tauschen",
        "text": [
          "Sie schicken ihre Mischungen über das WLAN. Eve kopiert beide: Sie hat jetzt Gelb, Orange und Grün.",
          "Das ist in Ordnung. Die <b>öffentlichen Werte</b> sollen gesehen werden."
        ],
        "subs": { "eve": "hat Gelb, Orange, Grün" },
        "flows": [ "Orange", "Orange", "Grün", "Grün", "kopiert" ]
      },
      {
        "title": "Noch einmal das eigene Geheimnis dazu",
        "text": [
          "Ana gießt ihr Rot in Bens Grün. Ben gießt sein Blau in Anas Orange.",
          "Beide Eimer enthalten jetzt Gelb + Rot + Blau: dasselbe Braun. Dieses Braun ist ihr <b>gemeinsames Geheimnis</b>."
        ],
        "takeaway": "Dieselben drei Farben, andere Reihenfolge, gleiches Ergebnis.",
        "subs": {
          "ana": "Grün + Rot = Braun",
          "ben": "Orange + Blau = Braun"
        },
        "metrics": [ { "label": "Gemeinsames Geheimnis", "value": "Braun" } ]
      },
      {
        "title": "Eve hat jeden Eimer außer dem richtigen",
        "text": [
          "Eve könnte Orange und Grün mischen, aber da steckt zweimal Gelb drin: der falsche Ton. Für Braun müsste sie Rot oder Blau aus einer Mischung herausholen, und das kann sie nicht.",
          "Beim echten Diffie–Hellman ist die Farbe eine Zahl, und Entmischen ist ein <b>schweres mathematisches Problem</b>."
        ],
        "takeaway": "Diffie–Hellman: Mischungen veröffentlichen, Zutaten behalten, beide erreichen ein Geheimnis.",
        "subs": { "eve": "Orange + Grün = falscher Ton" },
        "metrics": [
          { "label": "Gemeinsames Geheimnis", "value": "Braun" },
          { "label": "Eve", "value": "steckt fest" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was darf Ana in der Farbversion nie über das WLAN schicken?",
        "options": [
          "Das Grund-Gelb",
          "Ihre orange Mischung",
          "Ihr privates Rot",
          "Bens grüne Mischung"
        ],
        "why": "Die Basis und die Mischungen sind absichtlich öffentlich. Nur die private Zutat bleibt zu Hause; genau die bräuchte Eve."
      },
      {
        "q": "Warum kann Eve nicht einfach die beiden öffentlichen Mischungen zusammenkippen, um das Geheimnis zu bekommen?",
        "options": [
          "Das Ergebnis enthält die Basis doppelt, also ist es der falsche Wert",
          "Mischen ist für sie zu langsam",
          "Das WLAN verschlüsselt die Mischungen",
          "Sie kennt die Basis nicht"
        ],
        "why": "Orange + Grün = Gelb + Gelb + Rot + Blau. Das Geheimnis braucht genau eine Basis, also müsste sie entmischen, und das ist die schwere Richtung."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman mit Zahlen",
    "summary": "Aus Farbe werden modulare Potenzen: Mit den Spielzahlen p = 23 und g = 5 kommen Ana und Ben beide auf das Geheimnis 2, und Eve steht vor einem diskreten Logarithmus.",
    "nodes": {
      "params": { "label": "Öffentliche Werte", "sub": "p = 23 (prim) · g = 5" },
      "ana": { "label": "Ana", "sub": "privat a = 6" },
      "ben": { "label": "Ben", "sub": "privat b = 15" },
      "eve": { "label": "Eve", "sub": "kennt p und g", "tag": "Angreifer" }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "mitgehört",
      "b-e": "mitgehört"
    },
    "steps": [
      {
        "title": "Öffentliche Zahlen, private Zahlen",
        "text": [
          "Aus Farbe wird Arithmetik. Alle kennen eine Primzahl <code>p = 23</code> und eine Basis <code>g = 5</code>. Das sind Spielgrößen, damit du die Rechnung prüfen kannst.",
          "Ana wählt einen <b>privaten Exponenten</b> <code>a = 6</code>; Ben wählt <code>b = 15</code>. Keiner davon wird je gesendet."
        ],
        "metrics": [
          { "label": "p (Spiel)", "value": "23" },
          { "label": "Echtes p", "value": "2048+ Bit" }
        ],
        "flows": [ "p, g", "p, g" ]
      },
      {
        "title": "Mischen: g hoch dein Geheimnis",
        "text": [
          "Ana berechnet <code>A = g^a mod p</code>: 5<sup>6</sup> = 15.625, und 15.625 mod 23 = 8. Ben bekommt <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> behält nur den Rest, also wachsen die Zahlen nie über p hinaus, und der Exponent bleibt versteckt."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15.625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "A und B offen tauschen",
        "text": [
          "Ana schickt 8, Ben schickt 19. Eve zeichnet beides auf. Das sind die <b>Public Keys</b> dieses Austauschs.",
          "Eve kennt jetzt p, g, A und B: alles außer a und b."
        ],
        "subs": { "eve": "kennt 23, 5, 8, 19" },
        "flows": [ null, null, "Kopie", "Kopie" ]
      },
      {
        "title": "Beide landen bei derselben Zahl",
        "text": [
          "Ana berechnet <code>B^a = 19^6 mod 23 = 2</code>. Ben berechnet <code>A^b = 8^15 mod 23 = 2</code>.",
          "Beides ist <code>g^(a·b) mod p</code>, nur in anderer Reihenfolge. 2 ist das <b>gemeinsame Geheimnis</b>; ein Hash davon wird der AES-Schlüssel."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: dasselbe Geheimnis, auf jeder Seite berechnet.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          { "label": "Gemeinsames Geheimnis", "value": "2" },
          { "label": "Über die Leitung", "value": "nie" }
        ]
      },
      {
        "title": "Eve muss eine Potenz umkehren",
        "text": [
          "Für das Geheimnis braucht Eve a: die Zahl mit <code>5^a mod 23 = 8</code>. Sie zu finden ist das Problem des <b>diskreten Logarithmus</b>.",
          "Bei p = 23 probiert sie einfach alle 22 Exponenten. Spielzahlen fallen sofort."
        ],
        "subs": { "eve": "finde a: 5^a mod 23 = 8" },
        "metrics": [ { "label": "Versuche bei p = 23", "value": "≤ 22" } ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Echte Größen machen es hoffnungslos",
        "text": [
          "Echtes Diffie–Hellman nutzt eine Primzahl mit <b>2048 Bit</b> oder mehr: eine 617-stellige Zahl. Selbst die besten bekannten Algorithmen können diesen Logarithmus nicht in brauchbarer Zeit berechnen.",
          "Diffie–Hellman auf elliptischen Kurven (X25519) erreicht dieselbe Sicherheit mit viel kleineren Schlüsseln."
        ],
        "takeaway": "Diffie–Hellman ist sicher, weil Potenzieren mod p leicht ist und die Umkehrung, der diskrete Logarithmus, nicht.",
        "subs": { "eve": "p hat 617 Stellen: fest" },
        "metrics": [
          { "label": "p (echt)", "value": "2048 Bit" },
          { "label": "Sicherheit", "value": "≈ 112 Bit" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Spiellauf: p = 23, g = 5, Anas a = 2, Bens b = 3. Was ist A, der Wert, den Ana schickt?",
        "options": [ "10", "2", "25", "8" ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. Gesendet wird der Rest nach der Division durch p."
      },
      {
        "q": "Eve hat p, g, A und B. Welches Problem muss sie lösen, um das gemeinsame Geheimnis zu bekommen?",
        "options": [
          "p in Primfaktoren zerlegen",
          "a aus g^a mod p = A finden (diskreter Logarithmus)",
          "Eine Hashfunktion umkehren",
          "Den AES-Schlüssel direkt erraten"
        ],
        "why": "Kennt sie a (oder b), kann sie das Geheimnis berechnen. Einen Exponenten aus g^a mod p zu gewinnen ist das Problem des diskreten Logarithmus, bei 2048 Bit undurchführbar."
      }
    ]
  },
  "mitm": {
    "title": "Der Man in the Middle",
    "summary": "An einem falschen Hotel-Hotspot führt Mallory einen Diffie–Hellman-Austausch mit Ana und einen zweiten mit Ben und liest dann alles dazwischen mit, bis Ben seine Hälfte signiert.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "schickt A" },
      "mal": { "label": "Mallory", "sub": "betreibt den Hotspot", "tag": "Angreifer" },
      "ben": { "label": "Ben", "sub": "schickt B" },
      "cert": { "label": "Bens Zertifikat", "sub": "bürgt für seinen Signaturschlüssel" }
    },
    "edges": {
      "c-a": "prüfen"
    },
    "steps": [
      {
        "title": "Anas Hälfte landet am falschen Ort",
        "text": [
          "Ana verbindet sich mit dem WLAN „Hotel_Guest“. Es ist Mallorys Laptop. Ana startet Diffie–Hellman mit Ben und schickt ihren Wert A.",
          "Einfaches Diffie–Hellman ist <b>nicht authentifiziert</b>: Nichts in A oder B sagt, wer es geschickt hat."
        ],
        "metrics": [ { "label": "Beweis, wer A schickte", "value": "keiner" } ],
        "flows": [ "A" ]
      },
      {
        "title": "Mallory gibt sich als Ana aus",
        "text": [
          "Mallory behält A und schickt Ben ihren eigenen Wert M, als käme er von Ana.",
          "Ben kann M nicht von einem echten A unterscheiden: Beides sind nur Zahlen. Dieses <b>Vertauschen</b> ist der Kern des Angriffs."
        ],
        "subs": { "ben": "hält M für Anas" },
        "flows": [ "M (als Ana)" ]
      },
      {
        "title": "Mallory gibt sich als Ben aus",
        "text": [
          "Ben antwortet mit B. Mallory behält es und schickt Ana M, als wäre es Bens.",
          "Jede Seite beendet einen <b>normal aussehenden Austausch</b>. Nirgends erscheint ein Fehler."
        ],
        "subs": { "ana": "hält M für Bens" },
        "flows": [ "B", "M (als Ben)" ]
      },
      {
        "title": "Zwei Schlüssel, einer in der Mitte",
        "text": [
          "Ana teilt Schlüssel K1 mit Mallory; Ben teilt K2 mit Mallory. Ana und Ben teilen nichts.",
          "Mallory hat beide Schlüssel: Sie ist der <b>Man in the Middle</b>."
        ],
        "takeaway": "Die Mathematik hat perfekt funktioniert. Nur mit der falschen Person.",
        "subs": {
          "ana": "Key K1 (mit Mallory)",
          "ben": "Key K2 (mit Mallory)",
          "mal": "hat K1 und K2"
        },
        "metrics": [
          { "label": "Erzeugte Keys", "value": "2" },
          { "label": "Von Ana und Ben geteilt", "value": "0" }
        ]
      },
      {
        "title": "Entschlüsseln, lesen, neu verschlüsseln, weiter",
        "text": [
          "Ana schickt eine Nachricht unter K1. Mallory entschlüsselt sie, liest oder ändert sie, verschlüsselt sie wieder unter K2 und reicht sie weiter.",
          "Beide Seiten sehen einen funktionierenden verschlüsselten Chat. Dieses stille <b>Weiterleiten</b> kann stundenlang laufen."
        ],
        "flows": [ "K1-Nachricht", "K2-Nachricht" ],
        "callout": "„Türcode ist 4417“: gelesen, dann weitergeleitet"
      },
      {
        "title": "Die Lösung: Ben signiert seine Hälfte",
        "text": [
          "Ben signiert B mit einem langfristigen privaten Schlüssel, und sein <b>Zertifikat</b> sagt Ana, welcher Schlüssel wirklich seiner ist. Mallory kann M nicht als Ben signieren, also lehnt Ana es ab.",
          "Signaturen und Zertifikate kommen in Schritt 10 und 11."
        ],
        "takeaway": "Schlüsselaustausch bringt Geheimhaltung; nur Authentifizierung sagt dir, mit wem du sie teilst.",
        "subs": {
          "ana": "lehnt M ab: nicht von Ben",
          "ben": "signiert B"
        },
        "metrics": [ { "label": "Beweis, wer B schickte", "value": "Signatur" } ],
        "flows": [ "Bens Key", "M, falsche Signatur" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Diffie–Hellman-Austausch endet auf beiden Seiten ohne Fehler. Was beweist das?",
        "options": [
          "Niemand hat mitgehört",
          "Jede Seite teilt einen Schlüssel mit jemandem, nicht unbedingt miteinander",
          "Der gemeinsame Schlüssel ist 2048 Bit lang",
          "Die Verbindung ist authentifiziert"
        ],
        "why": "Ein Man in the Middle erzeugt zwei völlig gültige Austausche. Ohne Signaturen sagt Erfolg nichts darüber, wer am anderen Ende ist."
      },
      {
        "q": "Welche Änderung stoppt den Man in the Middle?",
        "options": [
          "Eine größere Primzahl p nehmen",
          "Den Austausch zweimal ausführen",
          "Das gemeinsame Geheimnis vor der Nutzung hashen",
          "Die DH-Werte mit einem Schlüssel signieren, den die andere Seite prüfen kann"
        ],
        "why": "Der Angriff vertauscht öffentliche Werte. Eine an eine bekannte Identität gebundene Signatur macht einen vertauschten Wert erkennbar; größere Zahlen oder zusätzliches Hashen nicht."
      }
    ]
  }
});
