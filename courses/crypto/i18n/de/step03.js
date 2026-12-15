// Deutsch: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Langsame Hashes speichern, keine Passwörter",
    "summary": "Eine Datenbank mit 1 Million Nutzern leakt. Im Klartext liegt jedes Passwort offen; als SHA-256 testet eine GPU Milliarden Versuche pro Sekunde; mit bcrypt kriecht das Knacken.",
    "nodes": {
      "atk": { "label": "Angreifer", "sub": "geleakte DB · 1 GPU", "tag": "Angreifer" },
      "plain": { "label": "Klartext", "sub": "sunshine1", "tag": "gespeichert als" },
      "sha": { "label": "SHA-256", "sub": "4b1a…e07c", "tag": "gespeichert als" },
      "bc": { "label": "bcrypt, Cost 12", "sub": "$2b$12$…", "tag": "gespeichert als" }
    },
    "edges": {
      "a-p": "einfach lesen"
    },
    "steps": [
      {
        "title": "1 Million Zeilen leaken",
        "text": [
          "Die Nutzertabelle eines Shops wird gestohlen: 1 Million E-Mails mit Passwörtern. Was in der Passwortspalte steht, entscheidet, wie schlimm das ist.",
          "Im <b>Klartext</b> gibt es nichts zu knacken. Jedes Passwort liegt sofort offen, und viele werden auch für E-Mail und Bank genutzt."
        ],
        "metrics": [
          { "label": "Nutzer", "value": "1.000.000" },
          { "label": "Offengelegt", "value": "100%" }
        ],
        "flows": [ "1 Mio. Passwörter" ]
      },
      {
        "title": "Ein schneller Hash bremst nur ein wenig",
        "text": [
          "Als SHA-256 gespeichert sieht die Spalte verwürfelt aus. Aber der Angreifer kann wahrscheinliche Passwörter hashen und vergleichen.",
          "SHA-256 ist ein <b>schneller Hash</b>: Eine moderne GPU berechnet etwa 10 Milliarden pro Sekunde. Eine Liste mit 1 Milliarde gängiger Passwörter dauert etwa 0,1 s pro Nutzer."
        ],
        "metrics": [
          { "label": "GPU-Tempo (ca.)", "value": "≈ 10¹⁰ / s" },
          { "label": "1 Mrd. Versuche", "value": "≈ 0,1 s" }
        ],
        "flows": [ "raten" ]
      },
      {
        "title": "Ein absichtlich langsamer Hash",
        "text": [
          "bcrypt ist gebaut, um langsam zu sein, und sein <b>Cost-Faktor</b> legt fest, wie langsam. Bei Cost 12 dauert ein Hash auf einer Server-CPU etwa 0,25 s.",
          "Dieselbe GPU schafft jetzt nur noch rund tausend Versuche pro Sekunde. Alle Zahlen hier sind grob; sie hängen von der Hardware ab."
        ],
        "metrics": [
          { "label": "SHA-256 (ca.)", "value": "≈ 10¹⁰ / s" },
          { "label": "bcrypt 12 (ca.)", "value": "≈ 10³ / s" }
        ],
        "flows": [ "raten" ]
      },
      {
        "title": "Rechne es durch",
        "text": [
          "Mit bcrypt dauern 1 Milliarde Versuche für einen Nutzer etwa 11 Tage. Für alle 1 Million Nutzer etwa 30.000 GPU-Jahre.",
          "Schwache Passwörter wie 123456 fallen trotzdem, weil sie ganz oben auf der Liste stehen. Aber der <b>Großteil</b> der Tabelle bleibt außer Reichweite."
        ],
        "subs": {
          "sha": "ganze Tabelle: ≈ 1 Tag",
          "bc": "ganze Tabelle: ≈ 30.000 GPU-Jahre"
        },
        "metrics": [
          { "label": "Pro Nutzer, bcrypt", "value": "≈ 11 Tage" },
          { "label": "Alle Nutzer", "value": "≈ 30.000 GPU-Jahre" }
        ],
        "flows": [ "geknackt", "läuft noch" ]
      },
      {
        "title": "Du zahlst einmal, sie pro Versuch",
        "text": [
          "Ein echter Login kostet deinen Server einen bcrypt-Hash: 0,25 s, einmal. Der Angreifer zahlt diesen Preis für jeden einzelnen Versuch.",
          "Wird die Hardware schneller, erhöhe den <b>Cost</b>: Jedes +1 verdoppelt die Arbeit."
        ],
        "takeaway": "Speichere Passwörter mit einem langsamen, einstellbaren Hash, nie im Klartext oder mit einem schnellen Hash.",
        "metrics": [
          { "label": "Dein Login", "value": "≈ 0,25 s" },
          { "label": "Cost 12 → 13", "value": "2× Arbeit" }
        ],
        "flows": [ "sofort", "schnell", "langsam" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Team speichert SHA-512(password) und sagt: „SHA-512 ist stärker als SHA-256, also sind wir sicher.“ Was ist das echte Problem?",
        "options": [
          "SHA-512 lässt sich umkehren",
          "Jeder allgemeine Hash ist schnell, also bleiben Versuche billig; nimm bcrypt, scrypt oder Argon2id",
          "SHA-512-Digests sind zu lang zum Speichern",
          "Nichts: SHA-512 ist für Passwörter in Ordnung"
        ],
        "why": "Passwörter knacken heißt raten, nicht umkehren. Ein schneller Hash lässt Angreifer Milliarden Versuche pro Sekunde testen; ein langsamer Passwort-Hash macht jeden Versuch teuer."
      },
      {
        "q": "bcrypt mit Cost 12 dauert 0,25 s. Die Hardware wird doppelt so schnell. Was solltest du tun?",
        "options": [
          "Auf SHA-256 wechseln",
          "Den Cost auf 13 erhöhen, um die Arbeit wieder zu verdoppeln",
          "Den Cost auf 11 senken, damit Logins schnell bleiben"
        ],
        "why": "Der Cost-Faktor ist exponentiell: +1 verdoppelt die Arbeit und bringt die Zeit pro Hash dorthin zurück, wo sie war."
      }
    ]
  },
  "salt": {
    "title": "Salt macht vorberechnete Tabellen nutzlos",
    "summary": "Drei Nutzer haben alle „sunshine1“ gewählt. Ohne Salt sind ihre Hashes identisch, und eine vorberechnete Tabelle knackt sie sofort; mit je einem zufälligen Salt ist jeder Hash einzigartig.",
    "nodes": {
      "u1": { "label": "Ana", "sub": "sunshine1" },
      "u2": { "label": "Ben", "sub": "sunshine1" },
      "u3": { "label": "Chen", "sub": "sunshine1" },
      "salt": { "label": "Salt", "sub": "je 16 Zufallsbytes" },
      "h": { "label": "Hash", "sub": "hash(password)", "tag": "Hash" },
      "db": { "label": "Nutzertabelle", "sub": "a1f9… · a1f9… · a1f9…" },
      "rt": { "label": "Lookup-Tabelle", "sub": "vorberechnete Hashes", "tag": "Angreifer" }
    },
    "edges": {
      "r-d": "nachschlagen"
    },
    "steps": [
      {
        "title": "Gleiches Passwort, gleicher Hash",
        "text": [
          "Ana, Ben und Chen haben alle sunshine1 gewählt. Die Website speichert hash(password), ohne Zusatz: ein <b>ungesalzener</b> Hash.",
          "Hashing ist deterministisch, also steht in allen drei Zeilen derselbe Wert."
        ],
        "metrics": [ { "label": "Verschiedene Hashes", "value": "1 für 3 Nutzer" } ],
        "flows": [ "sunshine1", "sunshine1", "sunshine1", "a1f9…" ]
      },
      {
        "title": "Gleiche Zeilen verraten etwas",
        "text": [
          "Ein Angreifer mit der Tabelle sieht, dass drei Nutzer ein Passwort teilen, und dass es wohl ein gängiges ist.",
          "Knack eine Zeile, und du hast alle drei. Identische Hashes machen aus einem Versuch viele <b>Treffer</b>."
        ],
        "metrics": [
          { "label": "Nötige Versuche", "value": "1" },
          { "label": "Geknackte Konten", "value": "3" }
        ],
        "callout": "a1f9… kommt 3-mal vor: einmal knacken, 3× gewinnen"
      },
      {
        "title": "Einmal hashen, für immer knacken",
        "text": [
          "Schlimmer: Der Angreifer muss gar nicht hashen. Er hat die Hashes von Milliarden gängiger Passwörter vor langer Zeit einmal berechnet.",
          "Knacken ist jetzt ein Nachschlagen. Vorberechnete Tabellen wie <b>Rainbow Tables</b> wirken gegen jede ungesalzene Datenbank mit diesem Hash."
        ],
        "metrics": [ { "label": "Arbeit pro Datenbank", "value": "≈ 0" } ],
        "flows": [ "a1f9… = sunshine1" ]
      },
      {
        "title": "Ein zufälliges Salt pro Nutzer",
        "text": [
          "Erzeuge bei der Registrierung für jeden Nutzer 16 Zufallsbytes: ein <b>Salt</b>. Speichere hash(salt ‖ password) und das Salt in derselben Zeile; es ist nicht geheim.",
          "Jetzt haben die drei Hashes nichts mehr gemeinsam."
        ],
        "subs": {
          "h": "hash(salt ‖ password)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [ { "label": "Verschiedene Hashes", "value": "3 für 3 Nutzer" } ],
        "flows": [ "Salt", "7c02…", "e95b…", "30da…" ]
      },
      {
        "title": "Die Tabellen sind jetzt nutzlos",
        "text": [
          "Eine vorberechnete Tabelle müsste für jedes mögliche Salt neu gebaut werden: 2¹²⁸ Stück. Der Angreifer muss für jeden Nutzer <b>von vorn anfangen</b>.",
          "Salt macht einen einzelnen Versuch nicht langsamer, also kombiniere es mit einem langsamen Hash. bcrypt, scrypt und Argon2 fügen das Salt für dich hinzu."
        ],
        "takeaway": "Ein eindeutiges Zufalls-Salt pro Nutzer, plus ein langsamer Hash.",
        "metrics": [
          { "label": "Vorberechnete Tabellen", "value": "nutzlos" },
          { "label": "Arbeit", "value": "× jeder Nutzer" }
        ],
        "flows": [ "kein Treffer" ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Entwickler nutzt ein festes Salt für alle Nutzer, gespeichert in der Config-Datei. Was ist noch falsch?",
        "options": [
          "Nichts: Salt ist Salt",
          "Nutzer mit gleichem Passwort haben weiter denselben Hash, und eine Tabelle für dieses Salt knackt alle",
          "Das Salt muss geheim bleiben, nicht in der Config",
          "Feste Salts machen das Hashen langsamer"
        ],
        "why": "Salt hilft nur, wenn es pro Nutzer eindeutig ist. Ein gemeinsames Salt heißt nur, dass der Angreifer eine neue Tabelle baut und sie für die ganze Datenbank nutzt."
      },
      {
        "q": "Wo sollte das Salt jedes Nutzers gespeichert werden?",
        "options": [
          "In einem separaten, geheimen Tresor",
          "Neben dem Hash, in derselben Zeile",
          "Nirgends: bei jedem Login neu erzeugen"
        ],
        "why": "Das Salt ist kein Geheimnis; du brauchst es, um beim Login den Hash neu zu berechnen. Seine Aufgabe ist, eindeutig zu sein, nicht versteckt."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "Memory-hard KDFs: scrypt und Argon2",
    "summary": "Argon2id mit 64 MB und 3 Durchläufen dauert etwa 0,5 s pro Login, und eine 24-GB-GPU kann nur ein paar Hundert Versuche gleichzeitig laufen lassen statt Tausende.",
    "nodes": {
      "login": { "label": "Dein Login", "sub": "ein Nutzer, ein Versuch" },
      "argon": { "label": "Argon2id", "sub": "64 MB · 3 Durchläufe", "tag": "KDF" },
      "mem": { "label": "Speicher", "sub": "gefüllt, neu gelesen" },
      "gpu": { "label": "Knack-GPU", "sub": "16.384 Kerne · 24 GB", "tag": "Angreifer" },
      "slots": { "label": "Laufende Versuche", "sub": "≈ 16.000 gleichzeitig" }
    },
    "edges": {
      "g-s": "parallel"
    },
    "steps": [
      {
        "title": "GPUs gewinnen durch Tausende gleichzeitig",
        "text": [
          "Eine GPU hat Tausende kleine Kerne. Hashes, die wenig Speicher brauchen, wie SHA-256 oder sogar bcrypt (etwa 4 KB), laufen auf den meisten davon gleichzeitig.",
          "Diese <b>Parallelität</b> ist der echte Vorteil des Angreifers gegenüber deiner einzelnen Server-CPU."
        ],
        "metrics": [ { "label": "GPU-Kerne", "value": "16.384" } ],
        "flows": [ "raten" ]
      },
      {
        "title": "Jeder Versuch braucht viel Speicher",
        "text": [
          "Eine <b>memory-hard</b> Funktion zwingt jede Berechnung, einen großen RAM-Block zu füllen und in unvorhersehbarer Reihenfolge zurückzulesen. scrypt und Argon2 arbeiten so.",
          "Weniger Speicher geht nur, wenn man viel neu berechnet, und das kostet mehr Zeit."
        ],
        "metrics": [
          { "label": "Speicher pro Versuch", "value": "64 MB" },
          { "label": "Durchläufe", "value": "3" }
        ],
        "flows": [ "sunshine1", "64 MB schreiben", "zurücklesen" ]
      },
      {
        "title": "Günstig genug für deinen Server",
        "text": [
          "Mit 64 MB und 3 Durchläufen dauert ein Login auf einem Server etwa 0,5 s, dann wird der Speicher freigegeben. Diese <b>Parameter</b> stehen im Hash-String, also kannst du sie später erhöhen."
        ],
        "metrics": [ { "label": "Login-Zeit (ca.)", "value": "≈ 0,5 s" } ],
        "flows": [ "Login", "64 MB" ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "Der GPU geht der Speicher aus, nicht die Kerne",
        "text": [
          "Der Angreifer muss jedem Versuch auch 64 MB geben. In eine 24-GB-GPU passen 24 GB ÷ 64 MB = 384 Versuche gleichzeitig.",
          "Die meisten ihrer 16.384 Kerne stehen still. Der Speicher ist <b>der Engpass</b>, und Speicher ist teuer zu skalieren, selbst in Spezialchips."
        ],
        "subs": { "slots": "≈ 384 gleichzeitig" },
        "metrics": [
          { "label": "Vorher", "value": "≈ 16.000 parallel" },
          { "label": "Argon2id 64 MB", "value": "≈ 384 parallel" }
        ],
        "flows": [ "raten" ]
      },
      {
        "title": "Was du nehmen solltest",
        "text": [
          "Nimm <b>Argon2id</b> für neue Systeme; 64 MB mit 3 Durchläufen ist eine der in RFC 9106 empfohlenen Einstellungen. scrypt ist die gute zweite Wahl, dann bcrypt.",
          "PBKDF2 ist nur zeitlich teuer; nimm es, wenn ein Standard wie FIPS es verlangt, mit hoher Iterationszahl."
        ],
        "takeaway": "Langsam allein reicht gegen GPUs nicht: Jeder Versuch muss auch Speicher brauchen.",
        "flows": [ "64 MB", "raten" ]
      }
    ],
    "quiz": [
      {
        "q": "Du konfigurierst Argon2id mit 256 MB pro Hash. Eine Knack-GPU hat 24 GB. Wie viele Versuche kann sie etwa gleichzeitig laufen lassen?",
        "options": [ "Etwa 16.000", "Etwa 96", "Etwa 384", "Etwa 24" ],
        "why": "24 GB ÷ 256 MB ≈ 96. Je mehr Speicher jeder Versuch braucht, desto weniger passen gleichzeitig auf die Karte."
      },
      {
        "q": "Warum ist bcrypt gegen GPUs schwächer als Argon2id, selbst bei ähnlicher Zeit pro Hash?",
        "options": [
          "bcrypt hat kein Salt",
          "bcrypt braucht nur ein paar KB Speicher, also laufen viele Versuche parallel",
          "bcrypt gibt kürzere Hashes aus"
        ],
        "why": "bcrypt ist langsam, aber klein im Speicher. Bei Argon2id wählst du hohe Speicherkosten, und die begrenzen, wie viele Versuche gleichzeitig laufen."
      }
    ]
  }
});
