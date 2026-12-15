---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
# Start (and optional end) of the event. Always include the UTC offset.
eventDate: {{ now.Format "2006-01-02" }}T18:00:00+02:00
# eventEnd: {{ now.Format "2006-01-02" }}T20:00:00+02:00
location: ""
summary: ""
# Optional: show the event in a banner on every page and in a box on the home
# page until it ends. Short texts for the banner and the box.
# featured: true
# shortLocation: ""
# callToAction: ""
# Optional share preview image (one per language), instead of the generated
# one. A page resource or a path below static/images. 1200x675 recommended.
# images: ["/images/events/my-event.png"]
# Optional links to the event on other sites, e.g. Meetup or Luma.
# links:
#   - url: ""
# Same value in every language version, so Hugo links the translations.
# Also the event's calendar ID: do not change it after publishing.
translationKey: ""
---
