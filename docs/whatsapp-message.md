# WhatsApp message with the next events

A message in German and English, to post and pin in the WhatsApp group.

## How to fill it in

1. Take the next **3** events from `content/de/termine/` and
   `content/en/events/`. Leave out the highlighted event (`featured: true`): it
   gets its own message.
2. Use one line for the date and one for the event. If there is no public
   address, write "Treffpunkt auf Anfrage" / "meeting point on request".
3. Post the message, then pin it for 30 days. Unpin the old one.

Post a new message when the first event is over, or when something changes.

WhatsApp format: `*bold*`, `_italic_`.

## Template

```text
📅 *Nächste Termine*

*{Wt} {TT.MM.}, {HH:MM} Uhr*
{Titel} – {kurz, Ort}

*{Wt} {TT.MM.}, {HH:MM} Uhr*
{Titel} – {kurz, Ort}

*{Wt} {TT.MM.}, {HH:MM} Uhr*
{Titel} – {kurz, Ort}

Alle Termine: https://pause-ai-freiburg.de/termine/

———

🇬🇧 *Next events*

*{Day} {D Mon}, {HH:MM}*
{Title} – {short, place}

*{Day} {D Mon}, {HH:MM}*
{Title} – {short, place}

*{Day} {D Mon}, {HH:MM}*
{Title} – {short, place}

All events: https://pause-ai-freiburg.de/en/events/
```
