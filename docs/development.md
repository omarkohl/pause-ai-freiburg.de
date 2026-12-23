# Development

[Back to the overview](../README.md)

You need this page only to change the design or the technology. To change
content, see [Change the website](contribute.md).

The site is built with [Hugo](https://gohugo.io) and the
[Hextra](https://imfing.github.io/hextra/) theme. German is the main language
(served at `/`), English is served at `/en/`.

## Local development

Requirements: Hugo **extended** and Go (Hugo uses Go to download the theme
module). The versions are pinned in [`mise.toml`](../mise.toml):

```sh
mise install       # or install Hugo extended and Go manually
hugo server        # http://localhost:1313, live reload
hugo server -D     # also show drafts
hugo build --gc --minify   # production build into public/
```

## Project structure

| Path            | Purpose                                                   |
| --------------- | --------------------------------------------------------- |
| `hugo.toml`     | Site config, details of the local group, languages, menus |
| `content/de/`   | German content                                            |
| `content/en/`   | English content                                           |
| `archetypes/`   | Templates for `hugo new content`                          |
| `assets/`       | CSS, JS, fonts and web app manifest, processed by Hugo    |
| `layouts/`      | Overrides and additions to the theme (events, shortcodes) |
| `i18n/`         | Translations for strings used in `layouts/`               |
| `static/`       | Files copied as-is (images, favicon, …)                   |
| `latex/`        | LaTeX source of PDF articles in `static/files/`           |
| `share-images/` | HTML source of blog share images in `static/images/blog/` |

## Details of the local group

Other cities copy this project. Do not write the city name, contact details or
other local data into templates or general pages. Put them in `hugo.toml`
(`title` and `[params.local]`) and use these shortcodes:

| Shortcode                     | Output                                |
| ----------------------------- | ------------------------------------- |
| `{{< group-name >}}`          | `title`                               |
| `{{< param "local.email" >}}` | A value from `[params.local]`         |
| `{{< contact-button >}}`      | WhatsApp button, else email button    |
| `{{< contact-callout >}}`     | WhatsApp link, QR code and email      |
| `{{% if-mailinglist %}}…`     | Content only if `mailinglist` is set  |
| `{{% if-param "…" %}}…`      | Content only if a parameter is set    |
| `{{% if-statistics %}}…`      | Content only if `goatcounter` is set  |

## Content details

`hugo new content content/de/termine/2026-11-stammtisch.md` creates a file with
all fields. Blog posts made this way are drafts. Remove `draft: true` to publish.

**Translations** are linked through `translationKey`. File names and URLs may
differ between languages.

**Share preview:** each event page gets its own title, description and PNG image,
built by Hugo from `static/images/og-image.png` and the fonts in `assets/fonts/`.
`images` in the front matter replaces the image (a path below `static/images/` or
a page resource) and can differ between languages. See
`layouts/_partials/event_share.html`.

**Calendar:** `/termine/index.ics` and `/en/events/index.ics` are feeds of all
events. Calendar apps reload them about every 12 hours and identify each event by
its `translationKey`. If you change it after publishing, subscribed calendars
delete the event and add it again, and personal reminders are lost. Events that
people add one at a time ("Add to calendar") are copies and do not update.
The menus download the files under a clearer name (`download` attribute); the
URLs stay `index.ics`, so existing subscriptions keep working. A feed and the
event's own file use the same UID. Calendar titles start with "PauseAI: " (see
`layouts/_partials/event_calendar.html`).

**Upcoming and past** events are split at build time. CI therefore rebuilds the
site daily.

## Blog share images

A blog post can have its own share preview (`images` in the front matter). Its
HTML source is `share-images/<name>.html` (1200×675). Keep all text in the
middle 675px: some apps crop the image to a square.

Requirements: Chromium and the fonts Inter, Inter Display and Lobster Two.

```sh
mise run share-images   # render all to static/images/blog/<name>.png
```

## PDF articles

Some blog posts also exist as a PDF. Each PDF has its LaTeX source in
`latex/<name>/` (`<name>.tex`, `references.bib`). The built PDF goes to
`static/files/<name>.pdf`, and the post links to it.

Requirements: a TeX distribution with `latexmk`, `pdflatex` and `biber` (for
example TeX Live).

```sh
mise run pdf   # build all PDFs and copy them to static/files/
```

To build one article only, run `latexmk` in its folder. The output goes to
`build/` (ignored by Git).

The web version (`content/`) and the PDF are separate texts. If you change one,
change the other too, then run `mise run pdf` and commit the source and the PDF.

## Deployment

The [GitHub Actions workflow](../.github/workflows/hugo.yaml) follows the
[official Hugo guide](https://gohugo.io/host-and-deploy/host-on-github-pages/):

- **Pull requests:** the site is built (no deploy) to catch errors.
- **Push to `main`**, daily schedule and manual run: build and deploy to GitHub
  Pages.
- **Copies:** in any other repository, the workflow refuses to deploy while
  `hugo.toml` still has details of PauseAI Freiburg. If this repository is renamed
  or moved, change its name in the workflow.

To deploy manually: **Actions → Build and deploy → Run workflow**. GitHub
disables the daily schedule after 60 days without repository activity. Enable it
again on the same page.

For the setup of GitHub Pages and the domain, see
[Make a website for your city](new-city.md#3-publish-the-website). No `CNAME` file
is needed.

## Updating

- **Hugo / Go:** change the versions in `mise.toml` (CI reads the Hugo version
  from there) and the `go` line in `go.mod`.
- **Theme:** `hugo mod get -u github.com/imfing/hextra && hugo mod tidy`, then
  check the site locally.
- **GitHub Actions:** Dependabot opens pull requests monthly.
