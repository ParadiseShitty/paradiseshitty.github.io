# Website Paradise Shitty – Anleitung

Die Seite ist ein Nachbau der bisherigen HubSpot-Seite (gleiche Farben, Schriften, Flyer-Aufbau). Sie besteht nur aus HTML-Dateien, einer CSS-Datei und den Bildern. Gehostet wird sie kostenlos über **GitHub Pages**, die Domain bleibt bei Strato.

```
index.html                die ganze Startseite (OnePager): Start, Termine, Tickets, Paradise Kang, Über uns, Musik, Kontakt
impressum/ datenschutz/ agb/
tickets/ veranstaltungen/ paradisekang/   leiten nur noch auf die passende Stelle der Startseite weiter
css/style.css             Farben und Gestaltung
js/seite.js               Menü, Einblenden, Spotify, Kontaktformular (muss nicht angefasst werden)
fonts/                    Schriften Archivo Black + Space Mono (lokal, kein Google)
bilder/                   Flyer, Flamingo, PS-Logo
downloads/                Satzung und Mitgliedsanträge als PDF
404.html                  Fehlerseite
```

---

## Pflege im Alltag (direkt im Browser, ohne Technikkenntnisse)

1. Auf **github.com/ParadiseShitty/paradiseshitty.github.io** gehen (angemeldet als ParadiseShitty).
2. `index.html` anklicken → oben rechts auf den **Stift** („Edit this file“).
3. Text ändern → oben rechts **„Commit changes…“** → nochmal **„Commit changes“**.
4. Nach 1–2 Minuten ist die Änderung online.

Jeder Bereich in `index.html` beginnt mit einer Überschrift wie `<!-- ===== TERMINE ===== -->`. Mit Strg+F findet ihr ihn schnell.

**Neuer Termin:** Im Bereich TERMINE einen Block von `<li class="termin` bis `</li>` kopieren, Datum, Name und Ort ändern. Vergangene Termine löschen.

**Neuer Flyer:** In den Ordner `bilder` wechseln → **„Add file → Upload files“** → Bild reinziehen → „Commit changes“. Dateinamen ohne Leerzeichen und Umlaute (z. B. `open-air-2027.png`). Dann in `index.html` den Dateinamen beim passenden Flyer eintragen.

**Satzung oder Antrag austauschen:** Neue PDF im Ordner `downloads` hochladen und genauso nennen wie die alte (z. B. `satzung-paradise-shitty.pdf`), dann wird sie einfach ersetzt.

**Ticketlink ändern:** Im Bereich TICKETS (und bei den Terminen) die Eventfrog-Adresse ersetzen.

**Kontaktformular freischalten (einmalig):** Auf **web3forms.com** eure E-Mail-Adresse eingeben → ihr bekommt einen Zugangsschlüssel per Mail. Diesen in `index.html` im Bereich KONTAKT bei `HIER-ZUGANGSSCHLUESSEL-EINTRAGEN` einsetzen. Der Schlüssel darf öffentlich sein, eure Mailadresse steht nirgends im Quelltext. Kostenlos sind 250 Nachrichten im Monat.

**Farben ändern:** ganz oben in `css/style.css`.

**Vertippt?** GitHub speichert jede Version. Unter „Commits“ lässt sich jede Änderung ansehen und rückgängig machen.

**Weitere Vorstandsmitglieder** können mitpflegen: Settings → Collaborators → „Add people“.

---

## Technik (einmalig eingerichtet)

**GitHub Pages:** Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`. Vorschau-Adresse: https://paradiseshitty.github.io. Beim Umzug: Datei `CNAME` mit dem Inhalt `paradise-shitty.de` anlegen, Custom domain `paradise-shitty.de` eintragen, „Enforce HTTPS“ an.

**DNS bei Strato** (Domains → Verwaltung → paradise-shitty.de → DNS):

| Eintrag | Typ | Wert |
|---|---|---|
| paradise-shitty.de | A | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| paradise-shitty.de | AAAA (optional) | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| www | CNAME | paradiseshitty.github.io |

**Die MX-Einträge (E-Mail) bleiben unverändert**, sonst kommt bei info@paradise-shitty.de nichts mehr an.

---

## Was sich gegenüber der alten Seite geändert hat

- **Spotify-Playlists** sehen aus wie vorher, laden aber erst nach Klick auf „Playlist laden“. So braucht die Seite keinen Cookie-Banner.
- **OnePager:** alles auf einer Seite mit festem Menü, geschwungenen Übergängen und weichem Einblenden. Alte Adressen leiten weiter.
- **Kontaktformular** läuft jetzt über Web3Forms statt HubSpot. Die Mailadresse steht nur noch im Impressum und ist dort gegen Spam-Roboter verschleiert.
- **Schriften:** Archivo Black (Überschriften) und Space Mono (Text), lokal statt bei Google.
- **Impressum:** Gesetzesverweise aktualisiert (§ 5 DDG statt TMG, § 18 MStV statt RStV), Postleitzahl korrigiert, Hinweis auf die EU-Streitschlichtungsplattform entfernt (die Plattform wurde am 20.07.2025 abgeschaltet). Mitgliedsanträge und Satzung stehen dort unter „Mitglied werden“.
- **Datenschutz:** neu geschrieben, passend zur neuen Seite (Kontaktformular über Web3Forms, keine Cookies, Spotify erst nach Klick, Hosting bei GitHub).
- **AGB:** inhaltlich übernommen. Der Abschnitt „Fernabsatzgesetz“ heißt jetzt „Kein Widerrufsrecht“ und nennt die aktuelle Rechtsgrundlage (§ 312g Abs. 2 Nr. 9 BGB).
- **Bitte prüfen:** In den AGB stehen zwei Sätze, die nicht mehr zur Startseite passen: „Das OpenAir findet bei jeder Witterung im Freien statt“ (Startseite: bei schlechtem Wetter drinnen) und „Kinder bis 12 Jahre erhalten freien Eintritt“ (Startseite: unter 18 frei).

Rechtstexte bitte vor dem Livegang noch einmal gegenlesen. Das hier ist keine Rechtsberatung.
