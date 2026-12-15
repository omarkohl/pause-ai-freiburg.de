# Die Website ändern

[English](contribute.md) | **Deutsch** | [Zurück zur Übersicht](../README.de.md)

Alles auf dieser Seite kannst du im Browser erledigen.

## So kommt eine Änderung online

1. Öffne die Datei auf GitHub und klicke auf den Stift (**Edit this file**).
   Wenn du keine Schreibrechte hast, bietet GitHub dir eine eigene Kopie (einen
   Fork) an. Nimm das an.
2. Ändere den Text. Der Tab **Preview** zeigt ungefähr, wie er aussehen wird.
3. Klicke auf **Commit changes** oder **Propose changes** und erstelle einen
   **Pull Request**.
4. GitHub prüft automatisch, ob sich die Website noch bauen lässt. Danach sieht
   sich jemand aus der Gruppe deine Änderung an.
5. Nach dem Merge ist die Änderung in wenigen Minuten online.

Keine Angst vor Fehlern: Wir sehen uns jeden Pull Request an, bevor er online
geht.

## Wo finde ich was?

| Was            | Deutsch                   | Englisch               |
| -------------- | ------------------------- | ---------------------- |
| Startseite     | `content/de/_index.md`    | `content/en/_index.md` |
| Termine        | `content/de/termine/`     | `content/en/events/`   |
| Blog           | `content/de/blog/`        | `content/en/blog/`     |
| Häufige Fragen | `content/de/faq.md`       | `content/en/faq.md`    |
| Mitmachen      | `content/de/mitmachen.md` | `content/en/join.md`   |
| Bilder         | `static/images/`          | `static/images/`       |

Jede Seite beginnt mit einem Block zwischen zwei `---`-Zeilen. Dort stehen
Angaben wie Titel und Datum. Darunter folgt der Text in Markdown. Lass Teile in
doppelten geschweiften Klammern (`{{< … >}}`) unverändert. Sie fügen Buttons
oder Listen ein.

**Zwei Sprachen:** Jede Seite hat eine deutsche und eine englische Datei. In
beiden steht derselbe `translationKey`, der sie verbindet. Wenn du nur eine
Sprache sprichst, schreib nur diese Version. Die Seite erscheint dann nur in
dieser Sprache.

## Einen Termin eintragen

Öffne den Ordner `content/de/termine/`, klicke auf **Add file → Create new
file** und benenne die Datei nach dem Datum, zum Beispiel
`2027-03-07-treffen.md`. Kopiere diesen Text hinein und passe ihn an:

```markdown
---
title: "Treffen"
eventDate: 2027-03-07T14:00:00+01:00
eventEnd: 2027-03-07T16:00:00+01:00
location: "Café XY, Beispielstraße 1, 79100 Freiburg"
summary: "Ein kurzer Satz für die Terminliste."
translationKey: "2027-03-07-meetup"
---

Beschreibe hier den Termin.
```

Mach dasselbe in `content/en/events/`, mit demselben `translationKey`.

- **Uhrzeit:** Am Ende der Zeile steht im Winter `+01:00` und im Sommer
  (Sommerzeit) `+02:00`.
- **`eventEnd`** (Ende) ist optional.
- Vergangene Termine wandern innerhalb eines Tages automatisch in die Liste der
  vergangenen Termine.

### Einen Termin ändern oder absagen

- **Ändern:** Bearbeite die Datei. Wer den Kalender abonniert hat, bekommt die
  Änderung automatisch. Ändere den `translationKey` nicht.
- **Absagen:** Lösche die Datei (in beiden Sprachen). Der Termin verschwindet
  dann auch aus abonnierten Kalendern.

### Einen wichtigen Termin hervorheben

Ergänze diese Zeilen im Block am Anfang der Datei. Der Termin erscheint dann in
einem Banner auf jeder Seite und in einer großen Box auf der Startseite, bis er
vorbei ist:

```yaml
featured: true
shortLocation: "Rathaus"
callToAction: "Jede Person zählt – komm vorbei!"
```

Gibt es mehrere solche Termine, wird der nächste angezeigt.

### Auf Meetup, Luma oder andere Seiten verlinken

Steht der Termin auch auf einer anderen Seite, füge Links hinzu. Sie erscheinen
auf der Terminseite neben „Teilen“. Links zu Meetup und Luma bekommen deren
Namen (Meetup auch das Logo), andere Links zeigen die Adresse der Seite:

```yaml
links:
  - url: "https://www.meetup.com/..."
  - url: "https://luma.com/..."
  - url: "https://example.org/..."
    name: "Beispiel" # optional: Text des Links
```

### Ein eigenes Vorschaubild verwenden

Für Links in sozialen Medien und Messengern erstellt die Website selbst ein
Vorschaubild. Wenn du ein eigenes verwenden möchtest (am besten 1200x675 Pixel),
lade es in `static/images/events/` hoch und ergänze diese Zeile:

```yaml
images: ["/images/events/mein-bild.jpg"]
```

**Die Vorschau in WhatsApp ist veraltet oder fehlt?** WhatsApp speichert die
Vorschau jedes Links. Hänge `?v=2` an den Link an, um eine neue zu bekommen.

## Einen Blogbeitrag schreiben

Erstelle eine Datei in `content/de/blog/`, zum Beispiel `mein-beitrag.md`:

```markdown
---
title: "Mein Beitrag"
date: 2027-03-01
summary: "Ein kurzer Satz für die Blogübersicht."
translationKey: "my-post"
authors:
  - name: Dein Name
---

Dein Text.
```

`authors` ist optional. Liegt das Datum in der Zukunft, geht der Beitrag erst an
diesem Tag online.

## Hilfe

[Erstelle ein Issue](https://github.com/omarkohl/pause-ai-freiburg.de/issues)
oder schreib an [omar@pause-ai-freiburg.de](mailto:omar@pause-ai-freiburg.de).
Du kannst uns auch einfach deinen Text schicken, und wir tragen ihn ein.
