# Change the website

**English** | [Deutsch](contribute.de.md) | [Back to the overview](../README.md)

You can do everything on this page in the browser.

## How a change gets online

1. Open the file on GitHub and click the pencil (**Edit this file**). If you
   have no write access, GitHub offers to make your own copy (a fork). Accept.
2. Make your change. The **Preview** tab shows roughly how the text will look.
3. Click **Commit changes** or **Propose changes** and create a **pull
   request**.
4. GitHub checks automatically that the website can still be built. Somebody
   from the group then reviews your change.
5. After the merge, the change is online in a few minutes.

Do not worry about mistakes: we look at every pull request before it goes
online.

## Where to find things

| What         | German                    | English                |
| ------------ | ------------------------- | ---------------------- |
| Home page    | `content/de/_index.md`    | `content/en/_index.md` |
| Events       | `content/de/termine/`     | `content/en/events/`   |
| Blog         | `content/de/blog/`        | `content/en/blog/`     |
| FAQ          | `content/de/faq.md`       | `content/en/faq.md`    |
| Get involved | `content/de/mitmachen.md` | `content/en/join.md`   |
| Images       | `static/images/`          | `static/images/`       |

Each page starts with a block between two `---` lines. It contains details such
as the title and date. The text follows below it in Markdown. Leave parts in
double braces (`{{< … >}}`) as they are. They insert buttons or lists.

**Two languages:** each page has a German and an English file. Both contain the
same `translationKey`, which links them. If you only speak one language, write
only that version. The page then appears only in that language.

## Add an event

Open the folder `content/en/events/`, click **Add file → Create new file** and
name the file by date, for example `2027-03-07-meetup.md`. Copy this text into
it and adapt it:

```markdown
---
title: "Meetup"
eventDate: 2027-03-07T14:00:00+01:00
eventEnd: 2027-03-07T16:00:00+01:00
location: "Café XY, Example Street 1, 79100 Freiburg"
summary: "One short sentence for the event list."
translationKey: "2027-03-07-meetup"
---

Describe the event here.
```

Do the same in `content/de/termine/`, with the same `translationKey`.

- **Time:** the end of the line is `+01:00` in winter and `+02:00` in summer
  (daylight saving time).
- **`eventEnd`** is optional.
- Past events move to the "past" list automatically, within a day.

### Change or cancel an event

- **Change:** edit the file. People who subscribe to the calendar get the
  change automatically. Do not change `translationKey`.
- **Cancel:** delete the file (in both languages). The event also disappears
  from subscribed calendars.

### Promote an important event

Add these lines to the block at the top. The event then appears in a banner on
every page and in a large box on the home page, until it is over:

```yaml
featured: true
shortLocation: "Town hall"
callToAction: "Every person counts. Join us!"
```

If there are several such events, the next one is shown.

### Link to Meetup, Luma or other sites

If the event is also on another site, add links. They show on the event page,
next to "Share". Meetup and Luma links get their name (Meetup also its logo),
other links show the site's address:

```yaml
links:
  - url: "https://www.meetup.com/..."
  - url: "https://luma.com/..."
  - url: "https://example.org/..."
    name: "Example" # optional: text of the link
```

### Use your own preview image

The website makes a preview image for links in social media and messengers. To
use your own (ideally 1200x675 pixels), upload it to `static/images/events/` and
add this line:

```yaml
images: ["/images/events/my-image.jpg"]
```

**The preview in WhatsApp is old or missing?** WhatsApp saves the preview of
each link. Add `?v=2` to the end of the link to get a new one.

## Write a blog post

Create a file in `content/en/blog/`, for example `my-post.md`:

```markdown
---
title: "My post"
date: 2027-03-01
summary: "One short sentence for the blog list."
translationKey: "my-post"
authors:
  - name: Your name
---

Your text.
```

`authors` is optional. If the date is in the future, the post goes online on
that day.

## Help

[Open an issue](https://github.com/omarkohl/pause-ai-freiburg.de/issues) or
write to [omar@pause-ai-freiburg.de](mailto:omar@pause-ai-freiburg.de). You can
also send us your text, and we will add it.
