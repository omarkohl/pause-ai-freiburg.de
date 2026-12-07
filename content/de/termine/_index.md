---
title: "Termine"
description: "Treffen, Vorträge und Aktionen von PauseAI Freiburg. Alle sind willkommen – auch ohne Vorwissen."
translationKey: "events"
# Also an index.ics feed of all events (see layouts/events/list.ics).
outputs: ["html", "rss", "calendar"]
cascade:
  - type: "events"
  # Each event also gets an index.ics file (see layouts/events/single.ics).
  - outputs: ["html", "calendar"]
    target:
      kind: "page"
---
