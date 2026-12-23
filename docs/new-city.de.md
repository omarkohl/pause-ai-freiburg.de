# Eine Website für deine Stadt erstellen

[English](new-city.md) | **Deutsch** | [Zurück zur Übersicht](../README.de.md)

Du brauchst ein GitHub-Konto und eine Domain wie `pause-ai-deinestadt.de`.
GitHub hostet die Website kostenlos.

Du kommst nicht weiter?
[Erstelle ein Issue](https://github.com/omarkohl/pause-ai-freiburg.de/issues)
oder schreib an [omar@pause-ai-freiburg.de](mailto:omar@pause-ai-freiburg.de).
Wir helfen gerne.

## 1. Projekt kopieren

Klicke auf **[Fork](https://github.com/omarkohl/pause-ai-freiburg.de/fork)** und
gib deiner Kopie einen Namen, zum Beispiel `pause-ai-deinestadt.de`.

Wir empfehlen einen Fork, weil dabei die Git-Historie erhalten bleibt. So kannst
du später
[Verbesserungen aus Freiburg übernehmen](#verbesserungen-aus-freiburg-übernehmen).
Ein klarer Schnitt ist aber auch in Ordnung: siehe
[Ohne Historie starten](#ohne-historie-starten).

## 2. Angaben deiner Gruppe eintragen

Tipp: Drücke in deinem Repository die Taste `.` (Punkt). Im Browser öffnet sich
ein Editor, in dem du viele Dateien auf einmal ändern und löschen kannst.
Speichere deine Änderungen in der Seitenleiste „Source Control“ mit
**Commit & Push**.

**Notwendig:**

- [ ] **`hugo.toml`**: Ersetze alle Freiburger Angaben. Suche nach „Freiburg“ und
      geh den Abschnitt `[params.local]` durch:
  - `baseURL`, `title` und die beiden Zeilen mit `description`
  - `contactName` (die verantwortliche Person) und `email`
  - `whatsapp`: der Einladungslink deiner Gruppe. Der QR-Code entsteht
    automatisch. Wenn ihr keine Gruppe habt, schreib `""`. Die Website zeigt dann
    deine E-Mail-Adresse.
  - `mailinglist`: die Adresse eurer Mailingliste, oder `""`, wenn ihr keine
    habt. Die Datenschutzseite beschreibt dann die Liste. Sie nennt Posteo als
    Anbieter. Ändere den Text, wenn ihr einen anderen nutzt.
  - `mailinglistSignup` und `mailinglistSignupEmail`: die Webseite und die
    E-Mail-Adresse zum Anmelden. Die Mitmachen-Seite zeigt jede, die einen Wert
    hat. Schreib `""` bei denen, die ihr nicht habt.
  - `goatcounter`: Besucherstatistik. Erstelle ein kostenloses Konto bei
    [goatcounter.com](https://www.goatcounter.com) und trage dessen Code ein,
    oder schreib `""`, wenn du keine Statistik möchtest.
- [ ] **Termine:** Lösche alle Dateien in `content/de/termine/` und
      `content/en/events/`, **außer `_index.md`**. Danach kannst du
      [eigene Termine eintragen](contribute.de.md#einen-termin-eintragen).
- [ ] **Blog:** Lösche alle Dateien in `content/de/blog/` und `content/en/blog/`,
      **außer `_index.md`**.
- [ ] **Impressum** (`content/de/impressum.md`, `content/en/imprint.md`): Gruppen
      in Deutschland können die Adresse von PauseAI Deutschland behalten. Name
      und E-Mail-Adresse kommen aus `hugo.toml`. Prüfe in anderen Ländern, welche
      Regeln dort gelten.
- [ ] **Datenschutz** (`content/de/datenschutz.md`, `content/en/privacy.md`):
      Ersetze am Ende die Datenschutzbehörde von Baden-Württemberg durch die
      deines Bundeslandes und aktualisiere das Datum.
- [ ] **Vorschaubild** (`static/images/og-image.png`): Es erscheint, wenn jemand
      einen Link teilt. Erstelle ein eigenes mit dem Namen deiner Stadt und
      behalte den Dateinamen bei. Größe: 1200x675 Pixel. Hintergrund: Orange
      `#ff9416`. Lass oben und unten 60 Pixel Rand, denn die Website schneidet
      ihn ab, wenn sie das Bild als Logo in der Vorschau von Terminen verwendet.

**Empfohlen:**

- [ ] `README.md` und `README.de.md`: Passe Name, Links und Kontakt an.
- [ ] `LICENSE`: Ergänze deine Gruppe in der Copyright-Zeile. Lass die
      vorhandenen Namen stehen.
- [ ] Lies die Startseite, die häufigen Fragen und die Seite „Mitmachen“. Passen
      sie zu deiner Gruppe?

## 3. Website veröffentlichen

1. **Settings → Pages → Source**: Wähle **GitHub Actions**.
2. Öffne den Tab **Actions** und aktiviere die Workflows. Wähle dann links
   **Build and deploy**. Wenn dort **Enable workflow** steht, klicke darauf. Die
   Website braucht diesen täglichen Lauf, damit vergangene Termine aus der Liste
   der kommenden Termine verschwinden.
3. Klicke auf **Run workflow**. Nach ein paar Minuten steht die Adresse der
   Website unter **Settings → Pages**.

Ab jetzt geht jede Änderung auf `main` automatisch online.

**Der Lauf scheitert mit „hugo.toml still has details of PauseAI Freiburg“?** Das
schützt dich davor, versehentlich unsere Kontaktdaten zu veröffentlichen. Öffne
den fehlgeschlagenen Lauf. Er zeigt dir die Zeilen, die du noch ändern musst.

## 4. Eigene Domain verbinden

Solange du das nicht gemacht hast, funktionieren einige Links der Website nicht.

1. **Settings → Pages → Custom domain**: Trage deine Domain ein und speichere.
2. Lege beim Anbieter deiner Domain diese DNS-Einträge an:

   | Name  | Typ   | Wert                         |
   | ----- | ----- | ---------------------------- |
   | `@`   | A     | `185.199.108.153`            |
   | `@`   | A     | `185.199.109.153`            |
   | `@`   | A     | `185.199.110.153`            |
   | `@`   | A     | `185.199.111.153`            |
   | `@`   | AAAA  | `2606:50c0:8000::153`        |
   | `@`   | AAAA  | `2606:50c0:8001::153`        |
   | `@`   | AAAA  | `2606:50c0:8002::153`        |
   | `@`   | AAAA  | `2606:50c0:8003::153`        |
   | `www` | CNAME | `dein-github-name.github.io` |

3. Warte, bis die DNS-Prüfung in den Pages-Einstellungen grün ist. Das kann bis
   zu einem Tag dauern. Aktiviere dann **Enforce HTTPS**.
4. Starte den Workflow noch einmal (**Actions → Build and deploy → Run
   workflow**).
5. Empfohlen:
   [Verifiziere deine Domain](https://docs.github.com/de/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages),
   damit niemand sonst sie auf GitHub übernehmen kann.

Bei Problemen hilft die
[Dokumentation von GitHub zu Domains](https://docs.github.com/de/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Wenn du eine Adresse wie `hallo@pause-ai-deinestadt.de` möchtest, richte beim
Anbieter deiner Domain ein Postfach oder eine Weiterleitung ein.

## Später

### 60 Tage lang nichts geändert?

Dann pausiert GitHub den täglichen Lauf. Vergangene Termine bleiben in der Liste
der kommenden Termine stehen. Öffne **Actions → Build and deploy** und klicke auf
**Enable workflow**.

### Pull Requests in einem Fork

Wenn du in deinem Fork einen Pull Request erstellst, schlägt GitHub das
Freiburger Repository als Ziel vor. Wähle bei „base repository“ **dein eigenes
Repository** aus.

### Verbesserungen aus Freiburg übernehmen

Das ist optional und geht nur, wenn du die Git-Historie behalten hast. Mach es
auf deinem Computer, damit du das Ergebnis prüfen kannst, bevor es online geht:

```sh
git remote add freiburg https://github.com/omarkohl/pause-ai-freiburg.de.git  # nur einmal
git pull                       # deinen eigenen aktuellen Stand holen
git fetch freiburg
git merge --no-ff --no-commit freiburg/main
```

- **Wenn Git Konflikte meldet:** Behalte deine eigenen Angaben in `hugo.toml` und
  in deinen Texten. Lösche Freiburger Termine und Beiträge, die du schon einmal
  gelöscht hattest.
- **Lösche immer neue Freiburger Termine und Beiträge.** Sie kommen beim Merge
  ohne Konflikt mit. Dieser Befehl zeigt die neuen Dateien:

  ```sh
  git diff --name-only --diff-filter=A HEAD -- content static
  ```

Speichere und veröffentliche dann das Ergebnis:

```sh
git add -A
git commit -m "Verbesserungen aus Freiburg übernehmen"
git push
```

Vorsicht mit dem Button **Sync fork** auf GitHub: Er kann neue Freiburger Termine
sofort online bringen, und die Option **Discard commits** löscht deine eigenen
Änderungen.

Hast du selbst etwas verbessert? Wir freuen uns über einen Pull Request.

### Ohne Historie starten

Erstelle auf GitHub ein leeres Repository. Führe dann auf deinem Computer diese
Befehle aus:

```sh
git clone https://github.com/omarkohl/pause-ai-freiburg.de.git pause-ai-deinestadt.de
cd pause-ai-deinestadt.de
rm -rf .git
git init -b main
git add .
git commit -m "Kopie von pause-ai-freiburg.de"
git remote add origin https://github.com/DEIN-NAME/pause-ai-deinestadt.de.git
git push -u origin main
```

Weiter geht es mit [Schritt 2](#2-angaben-deiner-gruppe-eintragen).
