---
title: "Events"
description: "Meetups, talks and actions of PauseAI Freiburg. Everyone is welcome – no prior knowledge needed."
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
