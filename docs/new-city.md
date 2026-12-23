# Make a website for your city

**English** | [Deutsch](new-city.de.md) | [Back to the overview](../README.md)

You need a GitHub account and a domain such as `pause-ai-yourcity.de`. GitHub
hosts the website for free.

Are you stuck?
[Open an issue](https://github.com/omarkohl/pause-ai-freiburg.de/issues) or
write to [omar@pause-ai-freiburg.de](mailto:omar@pause-ai-freiburg.de). We are
happy to help.

## 1. Copy the project

Click **[Fork](https://github.com/omarkohl/pause-ai-freiburg.de/fork)** and give
your copy a name, for example `pause-ai-yourcity.de`.

We recommend a fork because it keeps the Git history. You can then
[get later improvements](#get-improvements-from-freiburg) from Freiburg. If you
prefer a clean cut, that is fine too: see
[Start without the history](#start-without-the-history).

## 2. Enter the details of your group

Tip: press the `.` key in your repository. An editor opens in the browser, in
which you can change and delete many files at once. Save your changes with
**Commit & Push** in the "Source Control" side bar.

**Required:**

- [ ] **`hugo.toml`**: replace all details of Freiburg. Search for "Freiburg"
      and go through the section `[params.local]`:
  - `baseURL`, `title` and the two `description` lines
  - `contactName` (the responsible person) and `email`
  - `whatsapp`: the invite link of your group. The QR code is made
    automatically. If you have no group, write `""`. The website then shows your
    email address.
  - `mailinglist`: the address of your mailing list, or `""` if you have none.
    The privacy page then describes the list. It names Posteo as the provider,
    so change that text if you use another one.
  - `mailinglistSignup` and `mailinglistSignupEmail`: the web page and the
    email address to subscribe. The "Get involved" page shows each one that has
    a value. Write `""` for the ones you do not have.
  - `goatcounter`: visitor statistics. Create a free account at
    [goatcounter.com](https://www.goatcounter.com) and enter its code, or write
    `""` for no statistics.
- [ ] **Events:** delete all files in `content/de/termine/` and
      `content/en/events/`, **except `_index.md`**. Then
      [add your own](contribute.md#add-an-event).
- [ ] **Blog:** delete all files in `content/de/blog/` and `content/en/blog/`,
      **except `_index.md`**.
- [ ] **Imprint** (`content/de/impressum.md`, `content/en/imprint.md`): groups in
      Germany can keep the address of PauseAI Deutschland. Your name and email
      come from `hugo.toml`. In other countries, check which rules apply.
- [ ] **Privacy** (`content/de/datenschutz.md`, `content/en/privacy.md`): at the
      end, replace the data protection authority of Baden-Württemberg with the
      one of your state, and update the date.
- [ ] **Preview image** (`static/images/og-image.png`): it appears when people
      share a link. Make your own with the name of your city and keep the file
      name. Size: 1200x675 pixels. Background: orange `#ff9416`. Leave a margin
      of 60 pixels at the top and bottom, because the website cuts it off when it
      uses the image as a logo in event previews.

**Recommended:**

- [ ] `README.md` and `README.de.md`: change the name, links and contact.
- [ ] `LICENSE`: add your group to the copyright line. Keep the existing names.
- [ ] Read the home page, FAQ and "Get involved" page. Do they fit your group?

## 3. Publish the website

1. **Settings → Pages → Source**: select **GitHub Actions**.
2. Open the **Actions** tab and enable the workflows. Then select **Build and
   deploy** on the left. If you see **Enable workflow**, click it. The site needs
   this daily run to move past events out of the list of upcoming events.
3. Click **Run workflow**. After a few minutes, the address of the website is
   shown under **Settings → Pages**.

From now on, each change on `main` goes online automatically.

**The run fails with "hugo.toml still has details of PauseAI Freiburg"?** This
protects you from publishing our contact details by mistake. Open the failed
run. It shows the lines that you must still change.

## 4. Connect your domain

Until you do this, some links on the website do not work.

1. **Settings → Pages → Custom domain**: enter your domain and save.
2. Create these DNS records at the provider of your domain:

   | Name  | Type  | Value                        |
   | ----- | ----- | ---------------------------- |
   | `@`   | A     | `185.199.108.153`            |
   | `@`   | A     | `185.199.109.153`            |
   | `@`   | A     | `185.199.110.153`            |
   | `@`   | A     | `185.199.111.153`            |
   | `@`   | AAAA  | `2606:50c0:8000::153`        |
   | `@`   | AAAA  | `2606:50c0:8001::153`        |
   | `@`   | AAAA  | `2606:50c0:8002::153`        |
   | `@`   | AAAA  | `2606:50c0:8003::153`        |
   | `www` | CNAME | `your-github-name.github.io` |

3. Wait until the DNS check on the Pages settings page is green. This can take
   up to a day. Then enable **Enforce HTTPS**.
4. Run the workflow again (**Actions → Build and deploy → Run workflow**).
5. Recommended:
   [verify your domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages),
   so that nobody else can take it over on GitHub.

If you have problems, see
[GitHub's documentation on domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

If you want an address such as `hello@pause-ai-yourcity.de`, set up a mailbox or
forwarding at the provider of your domain.

## Later

### Nothing changed for 60 days?

GitHub then pauses the daily run. Past events stay in the list of upcoming
events. Open **Actions → Build and deploy** and click **Enable workflow**.

### Pull requests in a fork

When you create a pull request in your fork, GitHub suggests the Freiburg
repository as the target. Select **your own repository** as the "base
repository".

### Get improvements from Freiburg

This is optional, and only works if you kept the Git history. Do it on your
computer, so that you can check the result before it goes online:

```sh
git remote add freiburg https://github.com/omarkohl/pause-ai-freiburg.de.git  # only once
git pull                       # get your own latest version
git fetch freiburg
git merge --no-ff --no-commit freiburg/main
```

- **If Git reports conflicts:** keep your own details in `hugo.toml` and in your
  texts. Delete Freiburg events and posts that you had already deleted.
- **Always delete new Freiburg events and posts.** They arrive with the merge,
  without a conflict. This command lists the new files:

  ```sh
  git diff --name-only --diff-filter=A HEAD -- content static
  ```

Then save and publish the result:

```sh
git add -A
git commit -m "Get improvements from Freiburg"
git push
```

Be careful with the **Sync fork** button on GitHub: it can put new Freiburg
events online immediately, and its option **Discard commits** deletes your own
changes.

Did you improve something yourself? We are glad to get a pull request.

### Start without the history

Create an empty repository on GitHub. Then run these commands on your computer:

```sh
git clone https://github.com/omarkohl/pause-ai-freiburg.de.git pause-ai-yourcity.de
cd pause-ai-yourcity.de
rm -rf .git
git init -b main
git add .
git commit -m "Copy of pause-ai-freiburg.de"
git remote add origin https://github.com/YOUR-NAME/pause-ai-yourcity.de.git
git push -u origin main
```

Continue with [step 2](#2-enter-the-details-of-your-group).
