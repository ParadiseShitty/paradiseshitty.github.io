# Website Paradise Shitty – Anleitung

Die Seite ist ein Nachbau der bisherigen HubSpot-Seite (gleiche Farben, Schriften, Flyer-Aufbau). Sie besteht nur aus HTML-Dateien, einer CSS-Datei und den Bildern. Gehostet wird sie kostenlos über **GitHub Pages**, die Domain bleibt bei Strato.

```
index.html                Startseite
veranstaltungen/          Terminseite (Flyer untereinander)
tickets/                  Tickets (Links zu Eventfrog)
paradisekang/             Kooperation Kangaroo Inn
impressum/ datenschutz/ agb/
css/style.css             Farben und Gestaltung
fonts/                    Schriften Montserrat + Source Serif (lokal, kein Google)
bilder/                   Flyer, Flamingo, PS-Logo
404.html                  Fehlerseite
CNAME                     eigene Domain für GitHub Pages – nicht löschen!
```

Die alten Adressen (/tickets, /veranstaltungen, /impressum …) funktionieren weiter.

---

## Pflege im Alltag (direkt im Browser, ohne Technikkenntnisse)

1. Auf **github.com/ParadiseShitty/website** gehen (angemeldet als ParadiseShitty).
2. Datei anklicken, z. B. `veranstaltungen/index.html`.
3. Oben rechts auf den **Stift** („Edit this file“) klicken.
4. Text ändern → oben rechts **„Commit changes…“** → nochmal **„Commit changes“**.
5. Nach 1–2 Minuten ist die Änderung online.

**Neuen Flyer hochladen:** In den Ordner `bilder` wechseln → **„Add file → Upload files“** → Bild reinziehen → „Commit changes“. Dateinamen am besten ohne Leerzeichen und Umlaute (z. B. `winterbash-2027.png`).

**Neuer Flyer auf der Terminseite:** In `veranstaltungen/index.html` einen Block kopieren (von `<section` bis `</section>`) und den Dateinamen ändern. Oben in der Datei steht eine Anleitung. Die Hintergrundfarbe wählt ihr per Wort: mauve, rosa, hellblau, weinrot oder lila.

**Flyer auf der Startseite tauschen:** Neue Datei in `bilder` hochladen und in `index.html` beim obersten Block den Dateinamen ändern. Oder die neue Datei genauso nennen wie die alte (`save-the-date.png`) und beim Hochladen überschreiben.

**Ticket ausverkauft:** In `tickets/index.html` den Namen in `<span class="ausverkauft">…</span>` setzen und AUSVERKAUFT dahinter schreiben. Die beiden obersten Kategorien zeigen, wie das aussieht.

**Open-Air-Infos (Anreise, Parken …):** stehen in `index.html`, sind aber wie auf der alten Seite ausgeblendet. Zum Einblenden im Block „OPEN-AIR-INFOS“ das Wort `hidden` löschen.

**Farben ändern:** ganz oben in `css/style.css`.

Kopf- und Fußzeile (Menü) stehen in jeder Seite einzeln. Wenn ihr das Menü ändert, müsst ihr es in allen sieben `index.html`-Dateien ändern.

**Vertippt?** GitHub speichert jede Version. Unter „Commits“ lässt sich jede Änderung ansehen und rückgängig machen.

**Weitere Vorstandsmitglieder** können mitpflegen: Settings → Collaborators → „Add people“.

---

## Technik (einmalig eingerichtet)

**GitHub Pages:** Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`. Custom domain: `paradise-shitty.de`, „Enforce HTTPS“ an.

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
- **Kontaktformular** (lief über HubSpot) ist ersetzt durch einen Knopf mit eurer Mailadresse.
- **Schriften** liegen auf eurem Webspace statt bei Google.
- **Impressum:** Gesetzesverweise aktualisiert (§ 5 DDG statt TMG, § 18 MStV statt RStV), Postleitzahl korrigiert, Hinweis auf die EU-Streitschlichtungsplattform entfernt (die Plattform wurde am 20.07.2025 abgeschaltet). Mitgliedsanträge und Satzung stehen dort unter „Mitglied werden“.
- **Datenschutz:** neu geschrieben, passend zur neuen Seite (keine Formulare, keine Cookies, Spotify erst nach Klick, Hosting bei GitHub).
- **AGB:** inhaltlich übernommen. Der Abschnitt „Fernabsatzgesetz“ heißt jetzt „Kein Widerrufsrecht“ und nennt die aktuelle Rechtsgrundlage (§ 312g Abs. 2 Nr. 9 BGB).
- **Bitte prüfen:** In den AGB stehen zwei Sätze, die nicht mehr zur Startseite passen: „Das OpenAir findet bei jeder Witterung im Freien statt“ (Startseite: bei schlechtem Wetter drinnen) und „Kinder bis 12 Jahre erhalten freien Eintritt“ (Startseite: unter 18 frei).

Rechtstexte bitte vor dem Livegang noch einmal gegenlesen. Das hier ist keine Rechtsberatung.
