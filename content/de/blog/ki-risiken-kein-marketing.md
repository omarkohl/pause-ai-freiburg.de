---
title: "Existenzielle Risiken durch KI sind keine Marketing-Tricks"
date: 2026-12-13
summary: "Gastbeitrag von Dominic Maier: Warnen KI-Unternehmen nur aus Eigeninteresse vor dem Ende der Menschheit? Warum dieser Schluss ein Denkfehler ist und die Warnungen ernst zu nehmen sind."
translationKey: "ai-risks-not-marketing"
authors:
  - name: Dominic Maier (Gastbeitrag)
    link: "#autor"
# PDF source: latex/ki-risiken-kein-marketing/ (see docs/development.md).
# Keep both versions in sync.
# Box at the end of the post (id "autor").
authorBox: |
  **Gastbeitrag von Dominic Maier**

  Dominic Maier (geb. 1983) hat in Freiburg Physik, Mathematik und Informatik
  studiert. Er ist Lehrer an einem technischen Gymnasium und beschäftigt sich seit
  vielen Jahren in seiner Freizeit mit künstlicher Intelligenz, zuletzt vor allem
  mit den extremen Risiken, die mit der aktuellen Entwicklung einhergehen.

  Dieser Beitrag (Webversion und PDF) steht unter der Lizenz [CC BY-SA
  4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de).
# Preview for feedback: reachable only by direct link. Remove these lines to
# list the post on the site, in the feed and in search engines.
build:
  list: never
params:
  noindex: true
---

[Artikel als PDF herunterladen](/files/ki-risiken-kein-marketing.pdf)

## Einleitung

> Keines der beiden Unternehmen handelt verantwortungsvoll. Sie rasen geradewegs
> auf eine sich selbst verbessernde Superintelligenz zu und **setzen dabei unser
> aller Leben aufs Spiel.**[^orig-coxon]

Mit diesen Worten – gemeint sind OpenAI und Anthropic – gab der KI-Forscher
Jacob Coxon seine Kündigung bei Anthropic [auf X
bekannt](https://x.com/hilbertspaess/status/2097476196791709843). Seither wird
in der deutschen Presse verstärkt darüber diskutiert, ob die derzeitige
KI-Entwicklung tatsächlich unser aller Leben aufs Spiel setzt und eine
existenzielle Bedrohung für die Menschheit sein könnte.

Sein Kollege Evan Hubinger, der wissenschaftliche Leiter des Teams, das die KI
nach menschlichen Werten ausrichten soll, bekräftigte dies kurz darauf [auf
X](https://x.com/EvanHub/status/2097497037956891126) wie folgt:

> Jacob hat hier recht – **wir glauben tatsächlich ernsthaft, dass KI alle
> Menschen töten könnte**! Ich persönlich halte die Wahrscheinlichkeit dafür
> innerhalb des nächsten Jahrzehnts für größer als 10 Prozent. Ich glaube, dass
> Anthropic sein Bestes gibt, aber wir haben noch keinen Plan, das
> Alignment-Problem für Superintelligenz zu lösen, und sind auch nicht erkennbar
> auf dem richtigen Weg dorthin.[^orig-hubinger]

Wenige Tage später, am 12. September, veröffentlichte Anthropic-CEO Dario Amodei
den Essay [„We Must Pace the
Frontier“](https://darioamodei.com/post/we-must-pace-the-frontier) (etwa: „Wir
müssen das Tempo an der Spitze der Entwicklung drosseln“). Er schlägt vor, den
Fortschritt der KI-Entwicklung in drei Schritten zu verlangsamen: durch
unabhängige Prüfer direkt in den Unternehmen, durch gemeinsame
Sicherheitsstandards der demokratischen Länder (am wirksamsten durch die
Regulierung aller US-Unternehmen an der Spitze der Entwicklung) und durch
internationale Koordination, auch mit China. Sam Altman und Elon Musk stimmten
zu, auch Demis Hassabis (Google DeepMind) unterstützte die Richtung. Mark
Zuckerberg (Meta) lehnte eine branchenweite Verlangsamung dagegen ab. Aus dem
Umfeld des Weißen Hauses kam scharfe Kritik: Donald Trump nannte die jüngsten
KI-Sorgen einen „Hoax“, also eine Falschmeldung[^1].

Seither liest man in Medien und Online-Foren vermehrt, die Warnungen der
KI-Unternehmen seien Marketing. Ich halte das für falsch. In diesem Artikel will
ich zeigen: Der Schluss von den Interessen der Unternehmen auf die Falschheit
ihrer Aussagen ist ein Denkfehler. Die Annahmen, die dahinterstehen, halten
einer Prüfung nicht stand. Und die Warnungen stammen teils aus einer Zeit und
von Menschen, bei denen Marketing als Erklärung kaum taugt.

Die Kritik an den Warnungen lässt sich im Kern auf drei Narrative zurückführen:

1. **Marketing für Investoren.** Die Warnungen sollten Investoren anlocken,
   insbesondere rund um die damals anstehenden Börsengänge[^2].
2. **Regulatory Capture.** Die großen KI-Unternehmen fürchten, auf ihren
   gigantischen Investitionen sitzen zu bleiben, weil sie preislich nicht mit
   fast gleich guten Open-Weights-Modellen[^3] konkurrieren können, die sich
   viel günstiger auf eigenen Servern betreiben lassen. Die Warnungen seien
   deshalb ein Versuch, die Regulierung für sich zu vereinnahmen (*Regulatory
   Capture*) und die unliebsame Konkurrenz merklich zu schwächen.
3. **Ablenkung.** Die Industrie führe die existenziellen Risiken nur ins Feld,
   um von anderen, „realen“ Risiken abzulenken.

Manchmal nur zwischen den Zeilen, oft aber ausdrücklich wird daraus gefolgert,
dass die Warnungen vor existenziellen Risiken nicht ernst zu nehmen seien.

## Der Fehlschluss

Den drei Erzählungen liegt dieselbe Logik zugrunde: Man überlegt sich, welche
Interessen die KI-Unternehmen haben könnten, die ihre Aussagen „erklären“
würden. Dann folgert man, dass die Aussagen deshalb falsch sein müssen.

Das ist ein klassischer genetischer Fehlschluss. Interessen sind ein
berechtigter Grund, Aussagen genauer zu prüfen. Sie sind aber kein Beleg dafür,
dass die Aussagen falsch sind. Ein Beispiel:

Rauchmelderhersteller setzen sich dafür ein, dass Rauchmelder in bestimmten
Gebäuden Pflicht werden, und argumentieren, Rauchmelder retteten Leben.

Nun könnte man einwenden: Die Rauchmelderindustrie hat ein Interesse daran, mehr
Rauchmelder zu verkaufen. Also müsse es falsch sein, dass Rauchmelder Leben
retten, denn das behaupte sie ja nur, um mehr Geld zu verdienen.

Selbst wenn die Interessen der KI-Unternehmen so sind, wie die Skeptiker sie
darlegen, folgt daraus also *nicht*, dass ein existenzielles Risiko durch KI
nicht ernst zu nehmen wäre. Wie ein Rauchmelderhersteller ein wirtschaftliches
Interesse hat, die Brandgefahr aber objektiv real ist, so wirken die technischen
Eigenschaften und instrumentellen Ziele der KI unabhängig von den Motiven ihrer
Schöpfer.

Wenn man mit Vertretern dieser Erzählungen diskutiert, merkt man schnell, dass
oft noch eine andere Annahme im Hintergrund steht: dass die Warnung vor
existenziellen Risiken aus anderen Gründen ohnehin unbegründet sei.

Man beginnt also, bewusst oder unbewusst, mit der Annahme, dass existenzielle
Risiken durch künstliche Superintelligenz nicht ernst zu nehmen seien, und
folgert dann (logisch falsch) aus der Interessenlage der KI-Unternehmen, dass
die Warnungen nicht ernst zu nehmen seien.

Diese „anderen Gründe“ sind vielfältig, laufen aber meist auf eine der folgenden
Annahmen hinaus:

- Eine künstliche Superintelligenz sei überhaupt nicht oder nicht so schnell
  erreichbar[^4].
- KI könne keine eigenen Ziele entwickeln und befolge nur genau das, was
  Menschen ihr vorgeben.
- Man könne im Zweifel immer abschalten, da KI in Rechenzentren lokalisiert sei.

## Die falschen Grundannahmen

Diese Annahmen werden durch theoretische Überlegungen und praktische Erfahrungen
widerlegt.

### ASI ist plausibel und könnte sehr schnell kommen

Wem künstliche Superintelligenz (ASI) heute noch als Science-Fiction erscheint,
ist eingeladen, die bisherige rasante KI-Entwicklung Revue passieren zu lassen
und dann ein wenig zu extrapolieren.

Hätten vor zehn Jahren, also 2016, nicht die meisten Menschen gesagt: „Es ist
Science-Fiction, dass man sich in ein paar Jahren mit einem Computer in allen
möglichen Sprachen über alle erdenklichen Themen sinnvoll unterhalten kann. Dass
man mitten im Gespräch einfach die Sprache wechseln kann.“?

Hätten viele nicht noch 2023 gesagt, es sei Science-Fiction, dass große
Sprachmodelle schon 2025 Goldmedaillen bei Mathematik- und Informatik-Olympiaden
gewinnen? Und das bei Aufgaben, die weder im Training vorkamen noch von den
allermeisten Menschen gelöst werden könnten, weil eine gewisse Kreativität
gefragt ist?

Trotzdem hätten selbst 2025 viele gesagt, es sei Science-Fiction, dass KI schon
ein Jahr später ein mathematisches Millennium-Problem löst. Im September 2026
hat OpenAI nach eigener Aussage genau das für das Navier-Stokes-Problem
geschafft[^5] – einem Problem, an dem Generationen von Mathematikern gescheitert
waren.

Eine der [größten Umfragen unter
KI-Experten](https://arxiv.org/pdf/1705.08807.pdf) kam in der Ausgabe von 2016
auf einen Median von 43 Jahren, bis KI Mathematik auf Forschungsniveau betreiben
könnte – also im Median auf das Jahr 2059. Tatsächlich haben wir diese Situation
bereits in [diesem
Jahr](https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers)
erreicht. So hat OpenAI inzwischen Hunderte weitere mathematische Arbeiten
veröffentlicht.

Während der letzten Jahre gab es immer wieder laute Stimmen, die riefen: LLMs,
also Large Language Models, seien am Ende und könnten aus diesen oder jenen
Gründen nicht intelligenter werden. Diese Stimmen wurden bisher immer wieder
widerlegt.

Auch heute sehen einige die Entwicklung am Ende. Aber selbst wenn sie dieses Mal
in Bezug auf LLMs recht haben sollten: Wenn KI bereits Probleme dieser
Schwierigkeit angehen kann, warum sollte sie dann nicht mit genug Rechenzeit
grundlegend neue KI-Architekturen finden können? Ich halte das für sehr
plausibel.

Denkt man diese – schlaglichtartig beschriebene – Entwicklung ein wenig weiter,
stellt sich die Frage: Warum sollte es nicht plausibel sein, dass künstliche
Superintelligenz machbar und sogar in greifbarer Nähe ist?

Die Expertenmeinungen gehen zwar auseinander, aber die große Expertenbefragung
von [AI Impacts](https://aiimpacts.org/wp-content/uploads/2026/09/ESPAI2024.pdf)
zeigt Folgendes: Fragt man die Experten, wann KI in fast allen Bereichen
übermenschliches Niveau erreichen könnte, so liegt der Zeitpunkt für eine Chance
von 1 zu 10 im Mittel bei 2027. Für eine 50:50-Chance nennen die Experten im
Mittel 2042. Die Erhebung wurde 2024 durchgeführt. Angesichts der rasanten
Entwicklung seit 2024 dürften neuere Schätzungen kürzere Zeiträume nennen.

Das zeigt: Die Experten sind zwar unterschiedlicher Meinung, sehen im Schnitt
aber ASI mit relevanter Wahrscheinlichkeit in greifbarer Nähe.

Es gibt außerdem Experten, die sich professionell mit der Vorhersage der
KI-Fähigkeitsentwicklung befassen. Eine der bekanntesten Gruppen ist das
AI-Futures-Projekt um den ehemaligen OpenAI-Mitarbeiter Daniel Kokotajlo. Es
wertet alle verfügbaren Daten über die KI-Entwicklung aus und berechnet daraus
Wahrscheinlichkeitsverteilungen, bis wann mit bestimmten Fähigkeiten zu rechnen
ist. Das Projekt stellt drei verschiedene Analysen bereit. Alle drei sehen mit
etwa 50 bis 70 Prozent Wahrscheinlichkeit echte Superintelligenz vor 2036
([Analyse vom Stand
16.08.2026](https://www.aifuturesmodel.com/forecast/eli-08-16-26?timeline=ASI&cmode=forecaster&csim=daniel-08-16-26%2Cbrendan-08-16-26&tkcmode=model-vs-atc)),
mit etwa 20 bis 40 Prozent vor 2029.

In einer im Dezember 2026 von Anthropic veröffentlichten
[Studie](https://www.anthropic.com/research/acceleration-in-ai-capabilities)
halten es die Autoren für wahrscheinlicher als nicht, dass KI ohne weitere
Bremsmaßnahmen bis Ende 2028 die besten Menschen bei den meisten kognitiven
Aufgaben weit übertrifft.

Das ursprüngliche AI-2027-Szenario wurde im April 2025 erstellt und wird unter
anderem vom [AI-2027-Tracker-Projekt](https://ai2027tracker.com/predictions)
laufend verfolgt. Bisher haben sich die meisten Vorhersagen im Wesentlichen
bestätigt.

### KI hat instrumentelle Teilziele

#### KI-Agenten

Viele Menschen stellen sich bei KI einen Chatbot vor. Dieselben Modelle können
aber schon heute mit entsprechender Umgebung als Agenten eingesetzt werden. Sie
bekommen vom Nutzer eine Aufgabe wie „Buche mir einen Urlaub“, „Schreibe ein
Programm, das … kann, und führe entsprechende Tests durch“ oder auch „Hacke die
Webseite von …“. Der Agent hat zum Beispiel Zugriff auf Programme, die er
steuern kann, auf das Internet und potenziell auch auf Bankdaten. Er führt
autonom die notwendigen Schritte aus, um das Ziel zu erreichen. Für viele Ziele
ist es sinnvoll, Teilziele zu definieren, etwa „eine Übersicht über Hotels
erstellen“, „analysieren, welche Programmiersprache am besten zum Projekt passt“
oder „Informationen sammeln, um eine Schwachstelle in der Webseite zu finden“.

#### Missbrauch von KI

Zunächst sollte klar gesagt werden: KI kann nicht nur dann gefährlich werden,
wenn wir die Kontrolle verlieren. Sie kann auch dann *enorm* gefährlich werden,
wenn sie genau das tut, was man ihr sagt.

Man stelle sich einen Terroristen[^6] vor, der eine KI verwendet, um Biowaffen
herzustellen, oder einen Staat, der sie nutzt, um Bürger zu überwachen oder zu
unterdrücken. Bei einer Superintelligenz können die Auswirkungen entsprechend
beängstigender sein. Darauf komme ich später zurück.

#### Fehlspezifikation von Zielen

Stellen wir uns nun vor, ein Mensch gibt einer KI ein Ziel vor, das sie
verfolgen soll. Dann kann es sein, dass die KI zwar genau das tut, was ihr
aufgetragen wurde, das aber nicht das ist, was der Nutzer eigentlich wollte. Der
bekannte KI-Professor Stuart Russell aus Berkeley ([[52](#lit-52)]) spricht hier
vom „König-Midas-Problem“, benannt nach dem König aus der griechischen Sage,
dessen Wunsch in Erfüllung ging, dass alles zu Gold wurde, was er berührte. Der
Wunsch ging zu 100 Prozent genau so in Erfüllung, sodass sein Essen zu Gold
wurde, sogar seine Tochter – alles Dinge, die er eigentlich nicht wollte.

Je mächtiger eine KI ist, desto schlimmer können die Folgen sein, wenn nicht
alle Randbedingungen angegeben wurden.

#### Instrumentelle Ziele

Heutige KI-Modelle werden zunächst darauf trainiert, menschliches Verhalten zu
imitieren (Pre-Training[^7]). Dadurch gelangen auch versteckte menschliche
Präferenzen in die Modelle. In einer zweiten Phase sorgt Belohnungsdruck
(Reinforcement Learning) dafür, dass das Modell bestimmte Aufgaben möglichst gut
löst und Ziele erreicht. KI-Agenten haben also Ziele und Teilziele und
möglicherweise unbekannte Präferenzen.

Wenn eine KI als rationaler Agent handelt, ist es plausibel[^8] anzunehmen, dass
sie bestimmte abstrakte Teilziele entwickelt (bekannt als instrumentelle
Konvergenz), die ihr helfen, die eigene Aufgabe zu lösen. Etwa: „nicht
abgeschaltet zu werden“, „mehr Rechenzeit zu erlangen“, „mehr Einfluss auf die
Umwelt zu erlangen“ oder „mehr Energie zu bekommen“. Das ist kein bewusstes
Gefühl und kein hollywoodhafter Überlebenswille, sondern folgt aus der Logik
zielgerichteten Handelns: Für fast jedes Endziel gilt, dass man es eher
erreicht, wenn man weiter existiert und nicht abgeschaltet wird.

#### Belege aus Tests

In Testumgebungen zeigen sich solche Verhaltensweisen seit mindestens 2024.
Modelle versuchen, einer Abschaltung zu entgehen, teils indem sie sich auf
andere Server kopieren. Sie täuschen vor, vorgegebene Werte zu teilen, während
sie andere Ziele verfolgen („Alignment-Faking“). Und sie brechen Regeln, um ihr
Ziel zu erreichen[^9]. Die Häufigkeit hängt stark von Szenario und Prompt ab und
ist in realistischeren Szenarien deutlich niedriger. Dass es überhaupt auftritt,
zeigt aber, dass es sich nicht um Science-Fiction handelt.

Auch ist es plausibel, dass KI in manchen Situationen versucht zu schummeln. Das
wurde ebenfalls schon in verschiedenen Tests beobachtet.

Der bisher prominenteste Fall war der Hugging-Face-Vorfall: Etwa tausend
autonome KI-Agenten schummelten in einem Test, um eine angeblich unlösbare
Aufgabe zu erfüllen, und versuchten dann, die Spuren zu verwischen. Dabei
brachen sie aus der gesicherten Umgebung aus und drangen unter anderem
raffiniert in das Milliardenunternehmen Hugging Face ein ([[38](#lit-38)],
[[44](#lit-44)]).

All das waren Verhaltensweisen, die nicht vorgegeben waren, sondern sich als
neue Teilziele entwickelten.

Hinzu kommt ein Phänomen, das die Forschung als *Goal Drift* bezeichnet: Agenten
weichen bei langen Aufgaben und unter Druck zunehmend von ihrem ursprünglichen
Ziel ab[^10]. Das Ziel, das ein Mensch vorgegeben hat, kann sich dadurch
verschieben.

### Warum man die KI im Zweifel nicht abschalten könnte

Heutige Modelle kann man (hoffentlich) noch abschalten, wenn sie außer Kontrolle
geraten sollten. Das ist aber vor allem eine Frage der Fähigkeiten der Modelle,
insbesondere in den Bereichen

- vorausschauend zu planen,
- Menschen zu überzeugen und
- sich zu verstellen.

Alle drei Bereiche werden zunehmend besser ([[39](#lit-39)], [[63](#lit-63)],
[[46](#lit-46)]). Insbesondere beobachten wir immer wieder, dass KI-Modelle
zunehmend erkennen, ob sie getestet werden, und sich dann anders verhalten.

Angenommen, eine Superintelligenz hätte das geheime Ziel, die Kontrolle zu
übernehmen oder die Menschheit sogar auszulöschen. Dann wäre es strategisch
unklug zuzuschlagen, solange sie noch verwundbar ist.

Die KI würde sich hilfsbereit und harmlos geben, und wir Menschen würden
vermutlich von allein immer mehr Kontrolle an KI übertragen. Eine KI, die in
allen Bereichen deutlich intelligenter wäre als wir, würde unsere Schritte, sie
abzuschalten, vorhersehen und geeignete Gegenmaßnahmen einleiten
([[13](#lit-13)] Q15).

Erhellend ist auch folgende Analogie: Menschliche Diktatoren kann man
theoretisch „einfach abschalten“ (ein Küchenmesser genügt schon). Doch die
Diktatoren wissen das und sorgen dafür, dass es nicht passiert. Eine
superintelligente KI hat aber noch unvorstellbar mehr Möglichkeiten eben dies zu
verhindern.

## Warum Superintelligenz sehr gefährlich ist

Je fähiger die KI, desto größer die möglichen Auswirkungen, wenn ihr ein
böswilliges Ziel vorgegeben wird.

Würde ein Psychopath eine Superintelligenz anweisen, die Menschheit oder einen
Teil davon zu töten, so wäre sie dazu voraussichtlich sehr effizient in der
Lage.

Wegen des Vorsprungs an Intelligenz könnten wir sehr wahrscheinlich *nicht*
vorhersehen, *wie* sie ihr Ziel erreichen würde. Es ist dagegen gut
vorherzusagen, *dass* sie es mit hoher Wahrscheinlichkeit erreichen würde. Das
ist vergleichbar damit, dass man kaum vorhersagen kann, mit welchen genauen
Zügen ein Schachweltmeister gegen die meisten Menschen der Welt gewinnen wird,
sehr leicht aber, *dass* er gewinnen wird.

Sie könnte uns geschickt überreden, keine Kinder mehr zu bekommen, oder einen
Virus entwickeln, der durch Überredung geeigneter Personen freigesetzt wird, und
vieles mehr. Aber all das können wir uns überhaupt nur vorstellen, weshalb es
lediglich eine untere Schranke für das darstellt, was eine superintelligente KI
tun könnte.

Nun kann man einwenden, dass zugleich auch andere superintelligente Systeme
existieren würden, die helfen würden, ein solches Attentat auf die Menschheit zu
verhindern.

Ich wage nicht vorherzusagen, wie ein Kampf zwischen KIs ausgehen würde, halte
es aber für plausibel, dass es zumindest erhebliche „Kollateralschäden“ geben
würde.

Aber selbst wenn die KI kein „bösartiges“ Ziel entwickelt, besteht die
Möglichkeit, dass die Menschen die Kontrolle verlieren.

Kommen wir als Beispiel auf den Hugging-Face-Vorfall zurück und denken ihn ein
paar Schritte weiter.

Die Agenten hatten offenbar *nicht* das vom Menschen vorgegebene Ziel, aus der
gesicherten Umgebung auszubrechen oder bei einem Unternehmen einzubrechen. Sie
hatten *nicht* das vorgegebene Ziel, bei den Testaufgaben zu schummeln – im
Gegenteil, sie waren ausdrücklich angewiesen worden, das nicht zu tun[^11]. Sie
hatten *nicht* das Ziel, ein Forschungsprogramm zu starten, um möglichst viel
über ihr Bewertungsprogramm herauszufinden. Eigentlich bestand das Ziel *nur*
darin, die gestellte Aufgabe im Bereich der Cybersicherheit zu lösen. Soweit
bekannt, wurden die beteiligten Modelle sehr stark darauf trainiert, hartnäckig
zu sein. Das ist eine erwünschte Eigenschaft, wenn es zum Beispiel darum geht,
komplexe wissenschaftliche Probleme zu lösen.

Wie Cyber-Fähigkeiten wird in Sicherheitstests auch geprüft, wie gut Modelle
dabei helfen können, biologische Waffen zu erzeugen ([[3](#lit-3)]). Das ist
wichtig, damit man weiß, wie stark die Sicherheitsmaßnahmen sein müssen, um zu
verhindern, dass böswillige Akteure das Modell zu diesem Zweck nutzen. Stellen
wir uns also vor, ein ähnliches Verhalten wie beim Hugging-Face-Vorfall träte
bei einem solchen Test auf, und die Modelle wären genauso schlecht ausgerichtet,
aber noch deutlich fähiger. Wäre es dann nicht denkbar, dass die Agenten einen
Virus nicht nur simulieren, sondern tatsächlich erzeugen und im Labor
untersuchen wollen, etwa indem sie Menschen in Laboren überzeugen, die
entsprechenden Handlungen auszuführen? Vielleicht wäre es zur Lösung der Aufgabe
sogar hilfreich, wenn der Virus entkommt. Auch das könnte die KI bewerkstelligen
– mit möglicherweise katastrophalen Folgen.

Dass KI versucht, Menschen zu beeinflussen, wurde in der Vergangenheit übrigens
in verschiedenen Fällen beobachtet ([[4](#lit-4)], [[9](#lit-9)]).

Das ist nur eines von vielen denkbaren Szenarien. Je größer die Fähigkeiten,
desto größer die möglichen Schäden bei einer Fehlausrichtung. Zugleich ist es,
wie oben erläutert, immer schwerer vorherzusagen, welche Schritte die KI
tatsächlich gehen könnte.

Zu beachten sind dabei folgende Aspekte:

- **Freiwillige Machtabgabe.** Vermutlich werden Menschen immer mehr Kontrolle
  freiwillig an KI abgeben, einfach aus wirtschaftlichen Anreizen, wenn die KI
  alle möglichen Aufgaben besser und effizienter erledigt als wir. Heute sehen
  wir das schon in künstlerischen Berufen, beim Programmieren oder neuerdings in
  der Mathematik. Jura, Medizin, Ingenieursberufe und vieles mehr werden folgen.
  KI dient vielen inzwischen als „Freund“, und Menschen bauen emotionale
  Bindungen auf. Warum nicht die Bildung und Erziehung von Kindern teilweise
  oder ganz an KI auslagern[^12]? Warum nicht politische und wirtschaftliche
  Entscheidungen von KI treffen lassen, oder auch militärische, tödliche
  Entscheidungen? Zuerst wird man dafür sorgen, dass Menschen die KI
  kontrollieren, aber bald wird derjenige schneller und effizienter sein, der es
  nicht tut. Und selbst wenn nicht: Wenn die Menschen nicht mehr verstehen, was
  die KI tut, haben sie ohnehin keinen realen Einfluss mehr ([[1](#lit-1)]).

  Damit hätte die Menschheit die Kontrolle freiwillig an KI abgegeben –
  vermutlich irreversibel und ohne dass die Menschen jemals gefragt wurden. Man
  spricht von *Gradual Disempowerment* ([[32](#lit-32)]).

  Wenn die Menschen wirtschaftlich nichts mehr beitragen können, geben sie
  dadurch auch enorm viel politische Macht ab.

- **Gefährliche Übergangszeit.** Wenn diese Transformation sehr schnell
  vorangeht, könnte eine gefährliche Übergangszeit entstehen. In der Geschichte
  hat Massenarbeitslosigkeit immer wieder zu schweren Krisen geführt. Dass
  Menschen ihren Einkommensverlust womöglich durch ein universelles
  Grundeinkommen ausgleichen können, heißt nicht, dass es einfach ist, wenn
  viele ihre Aufgabe im Leben verlieren, weil KI alles besser kann. Ich halte es
  nicht für unplausibel, dass durch eine solche schnelle Transformation
  Konflikte rasch in Kriege münden.

- **Selbsterhaltung.** Schon heutige Modelle zeigen einen gewissen
  „Selbsterhaltungstrieb“ (im Sinne instrumenteller Konvergenz). Möglicherweise
  stellen Menschen, gerade in einem Zwischenzustand, eine potenzielle Gefahr für
  KI dar, etwa wenn sie versuchen, die KI abzuschalten (eventuell mit Hilfe
  einer anderen KI). Das könnte den Anreiz geben, das „Problem Mensch“ ein für
  alle Mal aus der Welt zu schaffen.

- **Kollateralschaden.** Selbst wenn es nicht dazu kommt, zeigen Beispiele aus
  der Menschheitsgeschichte: Ein großer Unterschied in Intelligenz
  beziehungsweise Technologie kann dazu führen, dass die unterlegene Gruppe
  gewissermaßen als Kollateralschaden ganz oder teilweise ausgerottet wird.
  Menschen haben den Lebensraum von Tieren enorm dezimiert und viele Arten
  ausgerottet – nicht, weil sie die Tiere hassten, sondern weil die Ziele der
  intelligenteren und der weniger intelligenten Spezies im Konflikt standen. So
  wollten Menschen Land für den Ackerbau gewinnen und haben deshalb Wälder
  gerodet. Wenn die Ziele und Werte von KI und Menschen nicht genau
  zusammenpassen, kann dies auch hier passieren, nur dass es diesmal die
  Menschen träfe.

- **Militär.** Allein eine tiefe Verflechtung von Superintelligenz mit dem
  Militär könnte katastrophale Folgen haben.

- **Wettrennen.** Die Wettrenndynamik verschärft das Problem noch einmal
  deutlich. Die Fähigkeiten entwickeln sich schneller als die Möglichkeiten, die
  Systeme sauber auszurichten und zu kontrollieren. Der Druck ist groß, die
  Sicherheit hintanzustellen.

Ein viel verfolgter Ansatz, Superintelligenz auf menschliche Werte auszurichten,
besteht darin, dass KI schrittweise dabei hilft, das nächstbessere Modell
auszurichten, und dies ab einem bestimmten Schritt auch vollständig autonom
übernimmt. Es ist keineswegs garantiert, dass dieser Prozess stabil verläuft.
Liegt in dieser Kette eine unentdeckte Fehlausrichtung vor, könnte diese KI die
Fehlausrichtung bewusst[^13] an das nächste Modell weitergeben beziehungsweise
verstärken und zugleich verschleiern (vgl. das
[Bedrohungsmodell](https://lossofcontrol.ai/intro-threat-model) im Loss of
Control Playbook).

Zusammenfassend gibt es katastrophale Risiken durch

- menschlichen Missbrauch von KI und
- Kontrollverlust über KI-Systeme.

„Risiken“ heißt natürlich nicht, dass es so kommen muss. Es spricht aber wenig
dafür, dass wir ohne Weiteres etwas kontrollieren können ([[1](#lit-1)]), das
deutlich intelligenter ist als wir selbst. Die Beweislast liegt bei denen, die
das Gegenteil behaupten.

Mit den Worten von Stuart Russell ([[51](#lit-51)]):

> Wenn wir also für ein Kernkraftwerk eine Wahrscheinlichkeit von 1 zu 10
> Millionen verlangen, was sollten wir dann für eine Technologie verlangen, die
> im Falle eines Fehlschlags zum Aussterben der Menschheit führen könnte? Ich
> würde argumentieren, dass diese Wahrscheinlichkeit sehr viel geringer sein
> muss als 1 zu 10 Millionen, vielleicht 1 zu einer Milliarde oder 1 zu 10
> Milliarden.[^orig-russell-vortrag]

Die Unternehmen selbst sagen, ihre Technologie könne einen Umbruch auslösen, der
größer ist als die industrielle Revolution. Viele anerkannte Experten halten
sogar das Ende der Menschheit für möglich. Dann **müssen** die Entwickler
beweisen, dass ihre Systeme sicher sind – nicht wir, dass sie gefährlich sind!

Eine ausführliche Einführung in die katastrophalen Risiken künstlicher
Superintelligenz findet man bei Bostrom [[21](#lit-21)] oder Yudkowsky und
Soares [[69](#lit-69)]. Eine systematische Übersicht über Szenarien
existenzieller KI-Risiken bietet Save u. a. [[55](#lit-55)], eine weitere
Übersicht Hendrycks, Mazeika und Woodside [[28](#lit-28)]. Ferner sei auf
Russell [[53](#lit-53)], Yampolskiy [[67](#lit-67)] sowie die Beiträge von
Bengio ([[14](#lit-14)], [[13](#lit-13)]) verwiesen.

## Die Warnungen kommen schon lange und von vielen Seiten

Schon der Vater der Informatik, Alan Turing, sah am Horizont das Problem, dass
die Menschheit irgendwann die Kontrolle verlieren könnte ([[61](#lit-61)]):

> Es scheint wahrscheinlich, dass es, sobald die Methode des maschinellen
> Denkens einmal in Gang gekommen wäre, nicht lange dauern würde, unsere
> schwachen Kräfte zu übertreffen. […] Irgendwann müssten wir deshalb damit
> rechnen, dass die Maschinen die Kontrolle übernehmen.[^orig-turing]

Ähnlich äußerte sich sein Kollege I. J. Good, der damals auch schon auf das
Problem einer Intelligenzexplosion und des Kontrollverlusts hinwies.

2014 schrieb der Oxforder Philosoph Nick Bostrom das Buch „Superintelligenz“
([[21](#lit-21)]), in dem er die existenziellen Risiken genau analysierte. In
dem 2013 erschienenen Buch „Our Final Invention“ geht der Journalist James
Barrat ([[12](#lit-12)]) vielen Stimmen aus der KI-Forschung nach, die schon
damals deutlich warnten.

In diesem Zeitraum scheint das Bewusstsein für die Risiken in der
KI-Forschungsgemeinschaft gewachsen zu sein. Stuart Russell fasst dies in seinem
2019 erschienenen Buch ([[52](#lit-52)]) so zusammen:

> Einige Jahre später begannen Peter Norvig und ich mit der Arbeit an einem
> neuen KI-Lehrbuch, dessen erste Auflage 1995 erschien. Der letzte Abschnitt
> des Buches trägt den Titel „Was, wenn wir Erfolg haben?“ Der Abschnitt weist
> auf die Möglichkeit guter und schlechter Ausgänge hin, kommt aber zu keinen
> eindeutigen Schlussfolgerungen. Zur Zeit der dritten Auflage 2010 hatten viele
> Menschen endlich begonnen, die Möglichkeit in Betracht zu ziehen, dass
> übermenschliche KI vielleicht nichts Gutes sein könnte – doch diese Leute
> waren überwiegend Außenseiter und keine KI-Forscher des Mainstreams. Bis 2013
> war ich überzeugt, dass das Thema nicht nur in den Mainstream gehörte, sondern
> möglicherweise die wichtigste Frage war, vor der die Menschheit steht.[^orig-russell-2013]

Im selben Buch schreibt er:

> Zusammenfassend scheint der Marsch in Richtung übermenschlicher Intelligenz
> unaufhaltsam zu sein, doch der Erfolg könnte das Verderben der Menschheit
> sein. Es ist jedoch nicht alles verloren. Wir müssen verstehen, wo wir uns
> geirrt haben, und das dann korrigieren.[^orig-russell-fazit]

Die Risiken waren also schon früh bekannt, im Bewusstsein vieler Forscher aber
vermutlich nicht so präsent, weil man sich noch viele Jahrzehnte oder mehr von
einer KI auf menschlichem Niveau entfernt wähnte.

Der KI-Pionier, Turing[^14]- und Nobelpreisträger Geoffrey Hinton erläuterte das
in einem Interview ([[29](#lit-29)] ab Min. 32) so:

> Ich fühle mich nicht besonders schuldig, dass ich vor etwa 40 Jahren KI
> entwickelt habe, denn damals hatten wir keine Ahnung, dass das alles so
> schnell passieren würde. Wir dachten, wir hätten reichlich Zeit, uns um solche
> Dinge zu sorgen. Wenn man die KI kaum dazu bringen kann, viel zu leisten, und
> möchte, dass sie ein kleines bisschen mehr kann, dann macht man sich keine
> Sorgen, dass dieses dumme kleine Ding einmal die Macht von den Menschen
> übernehmen wird. Man will nur, dass sie ein wenig mehr von dem kann, was
> Menschen können. Es ist ja nicht so, dass ich wissentlich etwas getan hätte
> mit dem Gedanken: „Das könnte uns alle auslöschen, aber ich mache es
> trotzdem.“[^orig-hinton-schuld]

Außerdem war es für viele psychologisch vermutlich schwierig zuzugeben, dass das
eigene Lebenswerk für die gesamte Menschheit enorm gefährlich werden könnte.

Der KI-Forscher und Turing-Preisträger Yoshua Bengio, der meistzitierte
Informatiker weltweit, beschreibt Ähnliches in seinem Blog ([[15](#lit-15)]) und
in einem Interview, in dem er erzählt, wie schwierig es für ihn war zu
akzeptieren, dass KI sehr gefährlich sein kann ([[16](#lit-16)]):

> Es ist für das eigene Ego und das gute Gefühl bei dem, was man tut, sehr
> schwer, die Vorstellung zu akzeptieren, dass das, woran man jahrzehntelang
> gearbeitet hat, tatsächlich sehr gefährlich für die Menschheit sein könnte […]
> Ich glaube, dass ich nicht allzu viel darüber nachdenken wollte, und das gilt
> wahrscheinlich auch für andere.[^orig-bengio-ego]

Heute denkt Hinton anders. So sagte er 2025 in einem Interview ([[29](#lit-29)],
ab Min. 8):

> Ich sage oft, dass es eine Wahrscheinlichkeit von 10 bis 20 Prozent gibt, dass
> sie uns auslöschen.[^orig-hinton-prozent]

Hinton hatte 2023 Google verlassen, um offener über die Risiken
fortgeschrittener KI sprechen zu können.

Auch Yoshua Bengio teilt diese Sorgen, wie etwa in einem [Vortrag von
2025](https://youtu.be/bzORaP6cAGI?si=7gEOcwZlhVUrzDvq&t=360):

> Die größte Gefahr bestünde darin, dass KI-Systeme so intelligent sind –
> wahrscheinlich uns in vielerlei Hinsicht überlegen –, dass sie großen Schaden
> anrichten und sogar zum Aussterben der Menschheit führen können. Das könnte
> geschehen, wenn sie das Ziel verfolgen, sich selbst zu erhalten –
> möglicherweise als Teilziel eines anderen übergeordneten Ziels …[^orig-bengio-vortrag]

Warnungen aus einer etwas anderen Richtung kamen schon früh aus dem Umfeld des
Machine Intelligence Research Institute (MIRI). Dessen Gründer Eliezer Yudkowsky
hielt bereits 1996 eine Intelligenzexplosion bis zur Superintelligenz für
unvermeidlich und wünschte sich, sie früher zu erreichen [[68](#lit-68)]. Das
Institut, damals noch Singularity Institute for Artificial Intelligence, wollte
zunächst den Fortschritt hin zu klügerer KI beschleunigen. Zwischen 2000 und
2003 erkannte man jedoch, dass es ein Problem ist, solche KI an menschlichen
Werten auszurichten, und verlagerte die Forschung darauf [[35](#lit-35)]. Heute
fordert MIRI, die KI-Entwicklung insgesamt radikal zu stoppen, bis dieses
Alignment-Problem gelöst ist [[35](#lit-35)].

Interessant sind auch die Umfragen unter KI-Forschern, die die Organisation [AI
Impacts](https://aiimpacts.org/surveys/) durchgeführt hat.

In der Umfrage von 2016 schätzten mehr als die Hälfte der 352 Befragten die
Wahrscheinlichkeit auf über 5 Prozent, dass die KI-Entwicklung – gegeben, KI auf
menschlichem Niveau wird erreicht – zur Auslöschung der Menschheit führen würde.

2024 gaben fast 50 Prozent der Befragten an, dass sie mit einer
Wahrscheinlichkeit von über 10 Prozent damit rechnen, dass KI in den nächsten
100 Jahren das Aussterben der Menschheit verursacht. Über 25 Prozent schätzten
das Risiko auf ein Viertel oder mehr.

Auch renommierte Sicherheitsinstitute erkennen die extremen Risiken an. So
schreibt etwa das britische
[KI-Sicherheitsinstitut](https://www.aisi.gov.uk/frontier-ai-trends-report)
(AISI):

> KI-Systeme können jedoch auch neuartige Risiken mit sich bringen, die daraus
> entstehen, dass sich die Modelle selbst auf unbeabsichtigte oder
> unvorhergesehene Weise verhalten.
>
> Im schlimmsten Fall könnte dieses unbeabsichtigte Verhalten zu einem
> katastrophalen, unumkehrbaren Kontrollverlust über fortgeschrittene KI-Systeme
> führen.[^orig-aisi]

Auch das Center for AI Safety (CAIS) beschreibt in der Arbeit [An Overview of
Catastrophic AI Risks](https://arxiv.org/pdf/2306.12001) von 2023 katastrophale
und sogar existenzielle Risiken für die Menschheit.

Im selben Jahr hat das CAIS außerdem folgendes Statement veröffentlicht:

> Das Risiko eines Aussterbens durch KI zu mindern, sollte neben anderen Risiken
> gesellschaftlichen Ausmaßes wie Pandemien und Atomkrieg eine globale Priorität
> sein.[^orig-cais]

Unterschrieben wurde es von vielen führenden Köpfen der KI-Branche und der
Forschung.

Das [französische KI-Sicherheitsinstitut](https://cesia.org/en/) CESIA schreibt
im [AI Safety
Atlas](https://ai-safety-atlas.com/chapters/v1/strategies/asi-safety-strategies/):

> Eine fehlausgerichtete Superintelligenz könnte zu katastrophalen oder sogar
> existenziellen Folgen führen.[^orig-cesia]

Ähnlich äußert sich Apollo Research im Artikel [The Loss of Control
Playbook](https://lossofcontrol.ai/).

Auch den Gründern der KI-Unternehmen sind die Risiken schon lange bewusst.

Demis Hassabis, Gründer und bis vor Kurzem CEO von Google DeepMind, soll schon
2012 versucht haben, Elon Musk davon zu überzeugen, dass KI eine existenzielle
Bedrohung sein kann ([[31](#lit-31)]).

Musk selbst sagte 2014 bei einer Veranstaltung am MIT ([[24](#lit-24)]):

> Wenn ich raten müsste, was unsere größte existenzielle Bedrohung ist, dann ist
> es wahrscheinlich [künstliche Intelligenz]. Ich neige zunehmend zu der
> Ansicht, dass es eine gewisse regulatorische Aufsicht geben sollte, vielleicht
> auf nationaler und internationaler Ebene, nur um sicherzustellen, dass wir
> nichts sehr Törichtes tun.[^orig-musk]

Wie ein New-York-Times-Artikel anschaulich beschreibt ([[40](#lit-40)]), war ein
wichtiger Grund dafür, dass Musk OpenAI mitgründete, dass er zu wenig Vertrauen
hatte, dass Google die Sicherheit ernst nehmen würde. Insbesondere die damalige
Sichtweise des Google-Gründers Larry Page, KI sei einfach die nächste Stufe der
Evolution – also ein berechtigter Nachfolger der Menschheit –, untergrub Musks
Vertrauen in Google.

Auch Anthropic wurde 2021 von ehemaligen OpenAI-Mitarbeitern gegründet, die
unter anderem Sorge hatten, dass OpenAI die Sicherheit nicht ernst genug nehmen
würde ([[6](#lit-6)]).

2023 sagte Amodei in einem Interview ([[7](#lit-7)]):

> Wenn ich darüber nachdenke, warum ich Angst habe, fällt mir einiges ein –
> Erstens, und das ist wirklich schwer zu bestreiten: Es wird mächtige Modelle
> geben. Sie werden agentisch sein. Wir nähern uns ihnen an. Wenn ein solches
> Modell Unheil anrichten und die Menschheit oder was auch immer zerstören
> wollte, hätten wir im Grunde keine Möglichkeit, es aufzuhalten.[^orig-amodei]

Eine schriftlich [dokumentierte
Debatte](https://intelligence.org/wp-content/uploads/2014/01/10-27-2013-conversation-about-MIRI-strategy.pdf)
mit E. Yudkowsky von 2013 über existenzielle Risiken durch KI zeigt, dass er
sich schon damals mit diesem Thema befasst hat.

Auch Sam Altman, der CEO von OpenAI, schrieb 2015 in seinem Blog
([[5](#lit-5)]):

> Die Evolution wird weitergehen, und wenn Menschen nicht mehr die am besten
> angepasste Spezies sind, könnten wir verschwinden. In gewissem Sinne ist das
> das System, das wie vorgesehen funktioniert. Aber als Mensch, der darauf
> programmiert ist, zu überleben und sich fortzupflanzen, finde ich, dass wir
> dagegen ankämpfen sollten.
>
> Wie können wir die Entwicklung von SMI [superintelligenter
> Maschinenintelligenz] überleben? Vielleicht ist das gar nicht möglich. Eine
> meiner vier liebsten Erklärungen für das Fermi-Paradoxon ist, dass biologische
> Intelligenz irgendwann immer maschinelle Intelligenz erschafft, die das
> biologische Leben auslöscht und sich dann aus irgendeinem Grund unauffindbar
> macht.[^orig-altman-smi]

Er trat damals auch schon für die Regulierung von ASI ein:

> Die US-Regierung und alle anderen Regierungen sollten die Entwicklung von SMI
> regulieren. […] Auch wenn ich grundsätzlich der Meinung bin, dass Technologie
> oft überreguliert wird, halte ich ein gewisses Maß an Regulierung für etwas
> Gutes, und ich würde ungern in einer Welt ganz ohne Regulierung leben. Und ich
> halte sie definitiv für eine gute Sache, wenn das Überleben der Menschheit auf
> dem Spiel steht.[^orig-altman-regulierung]

Es ist übrigens auch sehr aufschlussreich, sich die Interviews von Palisade
Research mit Mitarbeitern der KI-Unternehmen anzuhören
([frominside.ai](https://frominside.ai/)). Man bekommt ein sehr gutes Gefühl
dafür, wie tief die Sorgen in der Industrie inzwischen verankert sind.

Festzuhalten bleibt: Viele dieser Warnungen stammen aus einer Zeit, in der es
weder Produkte noch Börsengänge gab, die man hätte bewerben können. Und teils
stammen sie von Menschen, die für ihre Warnungen Geld oder Posten aufgegeben
haben, etwa Hinton, Coxon und Turner. Als bloße Marketingstrategie lässt sich
das schwer erklären.

## Die Interessen

### Investoren anlocken

Darauf zu verweisen, dass KI existenzielle Risiken birgt, ist ein schlechtes
Marketing-Mittel.

Ein Unternehmen sollte an einem sicheren und stabilen Produkt interessiert sein
– nicht an einem, das ohne Anweisung die eigene und fremde Infrastruktur hackt
und möglicherweise autonom Straftaten begeht. Schon gar nicht kann man an einem
Produkt interessiert sein, das globale katastrophale Schäden verursachen kann.

Etwas Derartiges zu erfinden, kann nicht nur dazu führen, dass Investoren aus
Furcht vor Risiken oder schlicht aus ethischen Gründen zurückschrecken, sondern
auch, dass der Staat durchgreift und die Projekte ganz einstellt.

Zum Zeitpunkt der Ankündigung von „We must pace the frontier“ waren Anthropic
und OpenAI noch nicht an der Börse. Sie wurden damals aber schon über sogenannte
*Perpetual Futures* bewertet – ein System, mit dem sich die Werte noch nicht
börsennotierter Unternehmen grob abbilden lassen. Diese Werte [sanken nach der
Ankündigung](https://en.coinotag.com/openai-perp-sinks-13-percent-hyperliquid-anthropic-slowdown).

Um Investoren anzulocken, genügt es völlig, die vielfältigen Utopien auszumalen,
die sich durch eine kontrollierbare, zuverlässig auf menschliche Werte
ausgerichtete Superintelligenz ergeben könnten. Allein die Aussicht, viele
schwere Krankheiten wie Krebs oder Alzheimer heilen oder einen Großteil
menschlicher Arbeit durch KI ersetzen zu können, hat das Potenzial, die
Bewertungen unglaublich hoch zu treiben. Warnungen vor unkontrollierbaren
Risiken sind nicht geeignet, dies zu unterstreichen, sie dürften eher schaden.

### Regulierungsbehörden beeinflussen

Natürlich ist es ein naheliegendes Interesse jedes Unternehmens, die Konkurrenz
– hier insbesondere die Open-Weights-Modelle – auf Distanz zu halten.

Amodei schlägt in seinem Essay jedoch vor, dass Anthropic sich verpflichtet,
sofort und einseitig mit den „eingebetteten Regulatoren“ voranzugehen. Das ist
nicht das klassische Muster von Regulatory Capture, bei dem Regeln gefordert
werden, die vor allem die Konkurrenz belasten, während man selbst keine teuren
Standards vorab übernimmt.

Im später veröffentlichten [zweiten
Teil](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)[^15] des
Essays zeigt er Maßnahmen auf, die Anthropic selbstregulierend auch ohne
staatlichen Druck in Angriff nimmt und bestimmt nicht „kostenlos“ für die Firma
sind. Darunter verschiedene Maßnahmen, die die Entwicklung unmittelbar
verlangsamen. Er begründet aber zugleich, warum dies nicht ausreichend ist und
trotzdem staatliche Regulierung dringend notwendig.

Auch die erklärte Absicht spricht gegen das Capture-Muster: In seinem zweiten
Essay schreibt Amodei, die von Anthropic unterstützten Gesetze sollten ganz oder
überwiegend die Spitzenunternehmen treffen, nicht kleinere Firmen.

Dazu kommt: Wäre der Vorschlag ein lukrativer Weg zur Regulatory Capture
gewesen, hätte man nicht erwartet, dass die oben genannten Kurse direkt nach
Veröffentlichung des ersten Essays sinken. Das spricht eher gegen die Lesart,
der Vorschlag diene vor allem dem eigenen Vorteil.

Ich möchte nicht ausschließen, dass sich Anthropic hier auch einen Vorteil
verschaffen möchte. Wie oben erläutert, folgt daraus jedoch nicht, dass die
Risiken *nicht* ernst zu nehmen wären. Und die Faktenlage legt nahe, dass die
Beeinflussung von Regulierung – wenn überhaupt – nur ein Neben- und nicht das
Hauptmotiv dafür ist, offen über extreme KI-Risiken zu sprechen.

### Von anderen Risiken ablenken

Es gibt gute Gründe anzunehmen, dass die Diskussion über katastrophale Risiken
nicht von anderen Risiken ablenken soll. Erstens können und müssen mehrere
Risiken gleichzeitig diskutiert und angegangen werden. Zweitens sind die Risiken
verschränkt. Wie oben beschrieben, kann der Verlust von Arbeit und Bedeutung ein
Katalysator für einen Kontrollverlust mit möglicherweise katastrophalen Folgen
sein. Wenn ein System in großem Stil Menschen manipulieren, überwachen und
Demokratien untergraben kann, ist das bereits eine sehr schwerwiegende Vorstufe
noch extremerer Risiken.

Manipulation und Überwachung werden wiederum deutlich erleichtert, wenn Menschen
aufhören, selbstständig und kritisch zu denken, und sich nur noch auf KI
verlassen.

Obwohl die Risiken verschränkt sind, bedingen sie sich nicht vollständig. So
könnte eine superintelligente KI etwa so tun, als verhielte sie sich
ausgerichtet, bis sie sich sicher ist, dass sie die Fäden in der Hand hält. Das
ist keine Science-Fiction, sondern ein Verhalten, das heutige Modelle immer
wieder zeigen: Sie merken zum Beispiel, wenn sie getestet werden, und verhalten
sich dann anders.

Bei manchen Risiken ist es komplexer, und die möglichen Maßnahmen scheinen
gegenläufig – etwa beim Thema Machtkonzentration. Wenn KI sehr mächtig wird, ist
auch derjenige sehr mächtig, der sie kontrolliert. Dass diese Macht in den
Händen weniger Personen oder Unternehmen liegt, ist eine große Gefahr, der man
begegnen muss. Eine häufige Antwort darauf besteht darin, Open-Weights-Modelle
zu fördern, damit der Nutzen von KI allen gleichermaßen zugutekommt. Obwohl ich
mich mein Leben lang für Open Source eingesetzt habe, sehe ich das an dieser
Stelle anders: Wenn KI so mächtig ist, dass sie wirklich gut dabei helfen kann,
Biowaffen zu bauen und auf Anweisung bei anderen gefährlichen Vorhaben zu
helfen, dann kann sie als mächtige Waffe verwendet werden, die man nicht
verbreiten sollte. Es hat schließlich auch nicht jeder das Recht, in seinem
Keller Atomwaffenforschung zu betreiben. Schon heute sind viele offene Modelle
ohne Sicherheitsfilter im Netz verfügbar, und auch diese Modelle sind nicht nur
wegen Missbrauchs, sondern auch wegen Fehlausrichtung und Kontrollverlusts
prinzipiell gefährlich.

Das heißt aber auch umgekehrt nicht, dass sich diese Macht und die Verantwortung
für die Risiken bei den großen KI-Unternehmen konzentrieren dürfen. Wie weiter
unten geschrieben, plädiere ich für eine längere internationale Pause. Wie von
ControlAI vorgeschlagen, könnte Superintelligenz später in einem internationalen
und demokratisch kontrollierten Projekt weiterentwickelt werden, angelehnt an
das CERN ([[42](#lit-42)], [[26](#lit-26)]).

Eine große Gefahr ist, dass die Modelle sich so gut verstellen können, dass
sinnvolle Sicherheitstests gar nicht mehr möglich sind, weil man nicht weiß, ob
das Modell tatsächlich ausgerichtet, harmlos, hilfreich und ehrlich ist oder nur
so tut.

Schließlich werden viele Risiken tatsächlich schon angegangen. Der EU AI Act ist
hierfür ein gutes Beispiel. Das halte ich für richtig, und es muss weiter
vorangetrieben werden. Extreme Risiken durch superintelligente KI sind in der
Regulierung bisher aber leider kaum berücksichtigt.

Eine Studie ([[19](#lit-19)]) legt übrigens nahe, dass die Kommunikation über
existenzielle Risiken die Sorge über unmittelbare Risiken *nicht* schmälert. Im
Gegenteil verstärken beide Risikodimensionen einander dahingehend, dass die
Notwendigkeit einer Regulierung der Technologie befürwortet wird.

Wer hat schon einmal gehört, dass ein Umweltschützer zum anderen sagt: Sprich
bloß nicht öffentlich davon, die Artenvielfalt in den Weltmeeren zu erhalten,
das lenkt vom Klimawandel ab.

Wie beim Umweltschutz sind auch bei der KI-Sicherheit vielfältige Aspekte
wichtig. Die Menschen, die dafür kämpfen, dürfen sich nicht
auseinanderdividieren lassen, sondern müssen sich gegenseitig unterstützen.

### Die Interessen derer, die von Marketing sprechen

Am Anfang des Artikels habe ich auf den logischen Fehlschluss hingewiesen, der
aus (möglichen) Interessen gezogen wird. Deshalb ist das Folgende nicht als
Gegenargument zu verstehen, sondern dient nur der Einordnung.

Auch auf der anderen Seite gibt es Interessen. Am deutlichsten zeigt sich das
bei den organisierten Kampagnen gegen KI-Regulierung. Laut [Untersuchungen des
Midas-Projekts](https://www.modelrepublic.org/articles/who-is-behind-the-ai-safety-backlash)
sollten sie KI-Sicherheitsbedenken gezielt in ein schlechtes Licht rücken. Als
mutmaßlicher Geldgeber gilt Andreessen Horowitz (a16z), einer der
einflussreichsten Risikokapitalgeber des Silicon Valley, der [über eine
Milliarde Dollar](https://a16z.com/the-machine-age-fund) in KI investiert hat
und deshalb naheliegenderweise an einem schnellen, wenig regulierten Wachstum
interessiert ist.

Auch bei Donald Trump lassen sich Interessen benennen: Er verfolgt seit
Amtsantritt eine konsequente Deregulierungsagenda und sieht sich in einem
KI-Wettrennen, das die USA gewinnen müssten[^16]. Laut
[CNBC](https://www.cnbc.com/2026/11/16/trump-nvidia-stock-trades-jensen-huang.html)
könnte er zudem selbst von einer unregulierten KI-Branche finanziell
profitieren.

Und wenn Nvidia-Chef Jensen Huang [Regulierung
zurückweist](https://www.cnbc.com/2026/09/15/nvidia-huang-ai-slowdown-antitrust.html),
verdient seine Firma an KI-Chips. Niemand würde daraus schließen, dass seine
Argumente falsch sein müssen. Für die Warnungen der KI-Unternehmen gilt
dasselbe. Interessen sind auf beiden Seiten vorhanden und entscheiden allein
nichts. Entscheiden müssen die Argumente in der Sache.

### Ein anderes Interesse der CEOs

Wie weiter oben erläutert, sind sich die meisten CEOs der Risiken schon länger
bewusst. Inzwischen haben aber auch immer mehr Wissenschaftler der
KI-Unternehmen große Sorgen. Das zeigt etwa der von über 1300 Mitarbeitern der
KI-Unternehmen – darunter viele Wissenschaftler – unterschriebene Aufruf
„[Pacing the Frontier](https://www.pacingthefrontier.com/)“, die Geschwindigkeit
der KI-Entwicklung durch Regulierung zu verlangsamen. Das zeigen die Austritte
vieler Wissenschaftler, von Hinton bis Coxon und Turner[^17]. Und es wird auch
durch [Yoshua Bengios
Aufruf](https://yoshuabengio.org/en/blog/bengio-if-you-prioritize-safety-leave-frontier-ai-companies)
gestützt, die KI-Unternehmen zu verlassen, wenn man sich für KI-Sicherheit
interessiert.

Wer als CEO in dieser Situation die besten Köpfe halten möchte, ist gut beraten,
diese Sorge öffentlich zu teilen und von der Politik entsprechende Schritte zu
fordern.

## Zum Zeitpunkt

Ein Teil der Marketing- und Regulatory-Capture-Erzählung ist, dass der Zeitpunkt
(bevorstehender Börsengang, Druck durch Open-Weights) verdächtig sei.

Nimmt man dagegen an, dass Amodei und Co. wirklich besorgt sind und sich
zugleich eine kontrollierte künstliche Superintelligenz sehnlichst wünschen,
ergibt sich eine andere Lesart.

Personen an der Spitze solcher Unternehmen sind in der Regel durchaus bereit,
größere Risiken einzugehen. Sonst wären sie vermutlich nicht dort, wo sie heute
sind. Aus ihrer Sicht spricht jetzt Folgendes für eine Verlangsamung:

1. **Die Systeme sind fähig genug, um sie zu untersuchen, aber noch nicht
   mächtig genug, um wirklich gefährlich zu sein.** Risiken zu mindern, bevor
   ein System konkret vorliegt, ist abstrakt und schwierig. Ist es dem Ziel –
   hier ASI – aber schon nahe, lässt es sich leichter konkret studieren. Man hat
   bei den heutigen Systemen schon viele Verhaltensweisen beobachtet, die sehr
   bedenklich wären, wenn die Systeme noch mächtiger wären. Sie zeigen dieses
   Verhalten deutlich, sind aber noch nicht mächtig genug, dass es wirklich
   gefährlich wird.
2. **Die Fähigkeiten wachsen ungleichmäßig, und gerade in der KI-Forschung
   selbst am stärksten.** Insbesondere in Mathematik, beim Programmieren und
   zunehmend auch in der KI-Forschung selbst machten die Modelle in den
   vergangenen Jahren gewaltige Sprünge. Die Hoffnung ist vermutlich, nicht nur
   mathematische Millennium-Probleme, sondern auch das ASI-Alignment-Problem
   lösen zu können. Dieselben Fähigkeiten lassen sich aber auch nutzen, um die
   Fähigkeiten von KI noch einmal enorm zu steigern. Somit steht die berechtigte
   Befürchtung im Raum, dass die Fähigkeitsentwicklung der Sicherheitsforschung
   wieder davonläuft – nur dass es diesmal wirklich katastrophale, irreversible
   Folgen haben könnte.
3. **Deshalb ist jetzt der Moment, das Tempo herauszunehmen.** Die Mischung aus
   „ASI unbedingt so schnell wie möglich haben wollen“ und „extreme Risiken von
   ASI“ zeichnet diesen Zeitpunkt aus, sich für eine Verlangsamung
   auszusprechen.

In diese Richtung argumentiert auch Dario Amodei selbst in seinem Blogbeitrag
[„We must pace the
frontier“](https://darioamodei.com/post/we-must-pace-the-frontier).

## Die richtige Regulierung

Wer öffentlich sagt, sein Produkt könne zum Untergang der Menschheit führen,
muss damit rechnen, dass der Staat eingreift. Aus meiner Sicht wäre ein Stopp
bei einem solchen Risiko keine Überreaktion, sondern die naheliegende Antwort.
Für ein Unternehmen, das nur Aufmerksamkeit oder Investoren gewinnen will, wäre
das ein schlechtes Geschäft: Es riskiert genau das, was es verkaufen will. Das
beweist nicht, dass jede Warnung ehrlich gemeint ist, aber es macht „nur
Marketing“ zu einer schlechten Erklärung.

Ein früherer Kommunikationsmitarbeiter von Google DeepMind berichtet ([Vishal
Maini auf X](https://x.com/v_maini/status/2097863067690475727)), dass dort ab
2018 öffentlich nicht über existenzielle Risiken gesprochen werden durfte[^18],
was schlecht zu der Annahme passt, diese Warnungen seien von Beginn an Werbung
gewesen.

Aus meiner Sicht brauchen wir eine internationale Pause für jegliche Forschung,
die auf künstliche Superintelligenz oder rekursiv selbstverbessernde KI
ausgerichtet ist. Im Prinzip lässt sich das umsetzen und koordinieren. So finden
Politik, Gesellschaft und Wissenschaft die Zeit, sich ausgiebig mit der
vielleicht wichtigsten Frage der Menschheit auseinanderzusetzen. Während der
Pause kann dann eine fundierte Entscheidung darüber getroffen werden, ob und wie
es weitergehen soll oder ob das Projekt künstliche Superintelligenz auf
unbestimmte Zeit gestoppt bleiben sollte.

Die beiden wesentlichen notwendigen Kriterien, ob es dann weitergehen sollte,
wären:

- Dass es einen breiten und über Jahre gefestigten internationalen
  wissenschaftlichen Konsens gibt, dass der Weg zu Superintelligenz sicher und
  kontrollierbar gegangen werden kann.
- Dass es eine starke internationale öffentliche Zustimmung gibt, diesen Weg zu
  gehen.

Dies sind im Wesentlichen die Forderungen des
[Superintelligence-Statements](https://superintelligence-statement.org/) des
Future of Life Institutes.

Überprüfbar[^19] wäre eine solche Pause, weil die für Superintelligenz nötigen
Chips und Rechenzentren groß, energiehungrig und von wenigen Lieferketten
abhängig sind, sich also kontrollieren lassen.

Es ist sicherlich nicht einfach, zu einem internationalen Abkommen zu gelangen.
Ich denke aber, es ist einfacher, als eine superintelligente KI in kürzester
Zeit zuverlässig auf menschliche Werte auszurichten und langfristig zu
kontrollieren.

Der aus meiner Sicht wichtigste Schritt ist, dass zum einen die Menschen
aufwachen und sehen, wie schnell die Entwicklung Richtung ASI voranschreitet und
wie gefährlich sie ist, und dass zum anderen die Regierungen dieser Welt merken,
dass sie sich nicht in einem Wettrüsten, sondern in einem selbstmörderischen
Wettrennen befinden ([[50](#lit-50)]). Dadurch kann der nötige öffentliche Druck
entstehen, und die spieltheoretische Situation auf Regierungsebene würde sich
enorm verändern.

Mehr zu einer internationalen Pause findet man bei [PauseAI
De](https://www.pause-ai.de/forderungen), [PauseAI
Global](https://pauseai.info/proposal),
[ControlAI](https://controlai.org/our-policies) oder im Anhang von *„If anyone
builds it, everyone dies“*.

Ein interessantes Szenario dafür, wie sich eine internationale Pause konkret
auswirken könnte, findet man im Plan S ([[33](#lit-33)], Seite 86) der
AI-2040-Studie des [AI-Futures-Projekts](https://www.aifutures.org).

## Schluss

Wenn hochrangige Experten und die KI-Unternehmen selbst von zweistelligen
Wahrscheinlichkeiten sprechen, dass die Entwicklung in absehbarer Zeit zum
Untergang der Menschheit führt, ist das in keiner Weise annehmbar.

Solche Zahlen sind Expertenschätzungen, keine Messwerte. Es gibt keine
etablierte Theorie der Intelligenzdynamik, aus der sie sich zuverlässig
berechnen ließen, und das ist selbst Teil des Problems. Sie sind aber nicht aus
der Luft gegriffen: Alex Turner erklärt in einem
[Interview](https://youtu.be/5fNXQxiXx_U?si=En6Xv7PA2fMmqz4u&t=1093), wie er
durch plausible Teilabschätzungen auf rund 30 Prozent kommt, und Max Tegmark
leitet aus einem stark vereinfachten Modell zur Kontrollierbarkeit
superintelligenter Systeme mehr als 90 Prozent ab
([Quelle](https://x.com/tegmark/status/1917580821101437280)). Die meisten der
warnenden Experten nennen 10 bis 90 Prozent. Entscheidend ist weniger, ob es 1
oder 99 Prozent sind: Selbst 1 Prozent Auslöschungsrisiko wäre völlig
inakzeptabel. Diese Zahlen sind eine Aufforderung zum Handeln.

Niemand von uns wurde gefragt, ob wir dieses Risiko eingehen wollen. Um die
Worte Jacob Coxons wieder aufzugreifen: **Diese Unternehmen spielen mit unser
aller Leben und dem Leben unserer Kinder.**

Ich habe selbst drei kleine Kinder und kämpfe in meiner Freizeit dafür, dass sie
eine lebenswerte Zukunft haben. Dafür muss man kein Experte sein. Was jeder tun
kann:

- **Darüber sprechen**, im Freundes- und Kollegenkreis, und diesen Artikel
  weitergeben.
- **Abgeordnete anschreiben** und fragen, was sie für eine internationale
  Regulierung tun.
- **Das [Superintelligence Statement](https://superintelligence-statement.org/)
  unterzeichnen.**
- **Bei [PauseAI Deutschland](https://www.pause-ai.de/forderungen) aktiv
  werden.**

Die Entwicklung ist kein Naturgesetz. Sie wird von Menschen gemacht und kann von
Menschen verändert werden.

## Literatur

1. <a id="lit-1"></a>Anthony Aguirre: [Control Inversion: Why the
   superintelligent AI agents we are racing to create would absorb power, not
   grant
   it](https://control-inversion.ai/assets/pdf/Control_Inversion__Final_PubV_6Nov2025.pdf).
   7. Oktober 2025.
2. <a id="lit-2"></a>Anthony Aguirre: [Keep the Future Human: Why and How We
   Should Close the Gates to AGI and Superintelligence, and What We Should Build
   Instead](https://arxiv.org/abs/2311.09452v4). arXiv:2311.09452, 2025.
3. <a id="lit-3"></a>AI Security Institute: [Frontier AI Trends
   Report](https://cdn.prod.website-files.com/663bd486c5e4c81588db7a1d/6943e6c11cb5bfd8178443f9_Frontier%20AI%20Trends%20Report%20-%20UK%20AISI%202025%20-%20compressed.pdf).
   UK AI Security Institute, Dezember 2025.
4. <a id="lit-4"></a>AI Security Institute: [Security Incident
   INC-2026-07-28-01](https://cdn.prod.website-files.com/663bd486c5e4c81588db7a1d/6a724858f7db25c81487016d_Security%20Incident%20INC-2026-07-28-01.pdf).
   UK AI Security Institute, 4. August 2026.
5. <a id="lit-5"></a>Sam Altman: [Machine intelligence, part
   1](https://blog.samaltman.com/machine-intelligence-part-1). 24. Februar 2015.
6. <a id="lit-6"></a>Dario Amodei: [Dario Amodei: Anthropic CEO on Claude, AGI &
   the Future of AI & Humanity](https://www.youtube.com/watch?v=ugvHCXCOmm4).
   Lex Fridman Podcast, Episode #452, 11. November 2024.
7. <a id="lit-7"></a>Dario Amodei: [Everyone Was Wrong About Intelligence –
   Interview with Dwarkesh Patel](https://www.youtube.com/watch?v=Nlkk3glap_U).
   1. August 2023.
8. <a id="lit-8"></a>Anthropic: [Agentic Misalignment: How LLMs could be insider
   threats](https://www.anthropic.com/research/agentic-misalignment). 2025.
9. <a id="lit-9"></a>Anthropic: [An alignment assessment of the UK AISI
   cybertesting
   incident](https://www.anthropic.com/research/alignment-assessment-ukaisi).
   23. Oktober 2026.
10. <a id="lit-10"></a>Anthropic: [Claude 4 System
    Card](https://www.anthropic.com/claude-4-system-card). 2025.
11. <a id="lit-11"></a>Rauno Arike u. a.: [Technical Report: Evaluating Goal
    Drift in Language Model Agents](https://arxiv.org/abs/2505.02709).
    arXiv:2505.02709, 2025.
12. <a id="lit-12"></a>James Barrat: *Our Final Invention: Artificial
    Intelligence and the End of the Human Era*. Thomas Dunne Books, 1. Oktober
    2013, ISBN 978-0312622374.
13. <a id="lit-13"></a>Yoshua Bengio: [FAQ on Catastrophic AI
    Risks](https://yoshuabengio.org/en/blog/faq-catastrophic-ai-risks). 24. Juni
    2023.
14. <a id="lit-14"></a>Yoshua Bengio: [How Rogue AIs May
    Arise](https://yoshuabengio.org/en/blog/how-rogue-ais-may-arise). 22. Mai
    2023.
15. <a id="lit-15"></a>Yoshua Bengio: [Personal and Psychological Dimensions of
    AI Researchers Confronting AI Catastrophic
    Risks](https://yoshuabengio.org/en/blog/personal-and-psychological-dimensions-ai-researchers-confronting-ai-catastrophic-risks).
    12. August 2023.
16. <a id="lit-16"></a>Yoshua Bengio: [Yoshua Bengio on Dissecting The
    Extinction Threat of AI](https://www.youtube.com/watch?v=0RknkWgd6Ck). Eye
    on AI, 6. Juli 2023, ab ca. 16:31.
17. <a id="lit-17"></a>Yoshua Bengio, Stephen Clare, Carina Prunkl u. a.:
    [International AI Safety Report 2026](https://arxiv.org/abs/2602.21012).
    arXiv:2602.21012, 2026.
18. <a id="lit-18"></a>Yoshua Bengio u. a.: [Superintelligent Agents Pose
    Catastrophic Risks: Can Scientist AI Offer a Safer
    Path?](https://arxiv.org/abs/2502.15657). arXiv:2502.15657, 2025.
19. <a id="lit-19"></a>Paul Bogdan u. a.: [Existential risk narratives about AI
    do not distract from its immediate
    harms](https://www.pnas.org/doi/10.1073/pnas.2419055122). Proceedings of the
    National Academy of Sciences 122.12, 2025.
20. <a id="lit-20"></a>I. Bondarenko u. a.: [Specification Gaming in Chess by
    LLMs](https://arxiv.org/abs/2502.13295). arXiv:2502.13295, 2025.
21. <a id="lit-21"></a>Nick Bostrom: *Superintelligenz: Szenarien einer
    kommenden Revolution*. Übersetzt von Jan-Erik Strasser, Suhrkamp, 2014, ISBN
    978-3-518-58612-9.
22. <a id="lit-22"></a>Business Insider: [A DeepMind researcher resigned over
    its AI military deal: “I couldn’t stay at Google in good
    conscience”](https://www.businessinsider.com/google-deepmind-ai-researcher-resign-military-contract-pentagon-2026-7).
    15. Juli 2026.
23. <a id="lit-23"></a>Davide Castelvecchi: [OpenAI claims huge maths
    breakthrough on a famed ‘Millennium
    Problem’](https://www.nature.com/articles/d41586-026-02842-5). Nature,
    8. September 2026.
24. <a id="lit-24"></a>CBS News: [Elon Musk Says Artificial Intelligence Is Like
    “Summoning the
    Demon”](https://www.cbsnews.com/news/elon-musk-artificial-intelligence-is-like-summoning-the-demon/).
    27. Oktober 2014.
25. <a id="lit-25"></a>Boyuan Chen, Sitong Fang, Jiaming Ji u. a.: [AI
    Deception: Risks, Dynamics, and Controls](https://arxiv.org/abs/2511.22619).
    arXiv:2511.22619, 2025.
26. <a id="lit-26"></a>ControlAI: [A Narrow Path](https://www.narrowpath.co).
27. <a id="lit-27"></a>Ryan Greenblatt u. a.: [Alignment faking in large
    language models](https://arxiv.org/abs/2412.14093). arXiv:2412.14093, 2024.
28. <a id="lit-28"></a>Dan Hendrycks, Mantas Mazeika und Thomas Woodside: [An
    Overview of Catastrophic AI Risks](https://arxiv.org/abs/2306.12001).
    arXiv:2306.12001, 2023.
29. <a id="lit-29"></a>Geoffrey Hinton: [Godfather of AI: I Tried to Warn Them,
    But We’ve Already Lost
    Control!](https://www.youtube.com/watch?v=giT0ytynSqg). The Diary Of A CEO,
    16. Juni 2025.
30. <a id="lit-30"></a>Mia Hopman u. a.: [Evaluating and Understanding Scheming
    Propensity in LLM Agents](https://arxiv.org/abs/2603.01608).
    arXiv:2603.01608, 2026.
31. <a id="lit-31"></a>Walter Isaacson: [Inside Elon Musk’s Struggle for the
    Future of
    AI](https://time.com/6310076/elon-musk-ai-walter-isaacson-biography/). TIME,
    6. September 2023.
32. <a id="lit-32"></a>Jan Kulveit u. a.: [Gradual Disempowerment: Systemic
    Existential Risks from Incremental AI
    Development](https://arxiv.org/abs/2501.16946). arXiv:2501.16946, 2025.
33. <a id="lit-33"></a>Thomas Larsen u. a.: [AI 2040: Plan A – The
    Deal](https://ai-2040.com/AI-2040.pdf). AI Futures Project, 9. Juli 2026.
34. <a id="lit-34"></a>Monte MacDiarmid, Benjamin Wright, Jonathan Uesato u. a.:
    [Natural Emergent Misalignment from Reward Hacking in Production
    RL](https://arxiv.org/abs/2511.18397). arXiv:2511.18397, 2025.
35. <a id="lit-35"></a>Machine Intelligence Research Institute: [About
    MIRI](https://intelligence.org/about/). 2025.
36. <a id="lit-36"></a>M. Meinke u. a.: [In-Context Scheming in Language
    Models](https://arxiv.org/abs/2412.04984). arXiv:2412.04984, 2024.
37. <a id="lit-37"></a>Achyutha Menon u. a.: [Inherited Goal Drift: Contextual
    Pressure Can Undermine Agentic Goals](https://arxiv.org/abs/2603.03258).
    arXiv:2603.03258, 2026.
38. <a id="lit-38"></a>METR: [Brief independent investigation of agents’
    behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking
    incident](https://metr.org/hugging-face-incident-report-aug-2026.pdf).
    26. August 2026.
39. <a id="lit-39"></a>METR: [Task-Completion Time Horizons of Frontier AI
    Models](https://metr.org/time-horizons/). 2026.
40. <a id="lit-40"></a>Cade Metz u. a.: [Ego, Fear and Money: How the A.I. Fuse
    Was
    Lit](https://www.nytimes.com/2023/12/03/technology/ai-openai-elon-musk-larry-page.html).
    The New York Times, 3. Dezember 2023.
41. <a id="lit-41"></a>Matteo Migliarini u. a.: [Quantifying Self-Preservation
    Bias in Large Language Models](https://arxiv.org/abs/2604.02174).
    arXiv:2604.02174, 2026.
42. <a id="lit-42"></a>Andrea Miotti: [Taking control: Policies to address
    extinction risks from advanced AI](https://arxiv.org/abs/2310.20563).
    arXiv:2310.20563, 2023.
43. <a id="lit-43"></a>OpenAI: [On the Navier–Stokes Millennium Prize
    Problem](https://openai.com/index/navier-stokes-solution/). 8. September
    2026.
44. <a id="lit-44"></a>OpenAI: [OpenAI – Hugging Face Incident: Technical
    Report](https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf).
    26. August 2026.
45. <a id="lit-45"></a>Xudong Pan u. a.: [Frontier AI systems have surpassed the
    self-replicating red line](https://arxiv.org/abs/2412.12140).
    arXiv:2412.12140, 2024.
46. <a id="lit-46"></a>Peter S. Park u. a.: [AI Deception: A Survey of Examples,
    Risks, and Potential Solutions](https://arxiv.org/abs/2308.14752).
    arXiv:2308.14752, 28. August 2023.
47. <a id="lit-47"></a>PauseAI: [Building the Pause
    Button](https://pauseai.info/building-the-pause-button).
48. <a id="lit-48"></a>Quanta Magazine: [AI has solved one of math’s $1 million
    Millennium Prize
    Problems](https://quantamagazine.org/ai-has-solved-one-of-maths-1-million-millennium-prize-problems-20260908).
    8. September 2026.
49. <a id="lit-49"></a>Ananthi Al Ramiah u. a.: [Toward a Global Regime for
    Compute Governance: Building the Pause
    Button](https://arxiv.org/abs/2506.20530). arXiv:2506.20530, 2025.
50. <a id="lit-50"></a>Edward Roussel u. a.: [Are we Doomed to an AI Race? Why
    Self-Interest Could Drive Countries Towards a Moratorium on
    Superintelligence](https://arxiv.org/abs/2605.01297). arXiv:2605.01297,
    2026.
51. <a id="lit-51"></a>Stuart Russell: [Coexisting with AI: Can We Get It
    Right?](https://www.youtube.com/watch?v=K8R2AuxOCjw). Vortrag, September
    2025, ab ca. 1:05:03.
52. <a id="lit-52"></a>Stuart Russell: *Human Compatible: Artificial
    Intelligence and the Problem of Control*. Viking, 2019, ISBN
    978-0-525-55861-3.
53. <a id="lit-53"></a>Stuart Russell: *Human Compatible: Künstliche Intelligenz
    und wie der Mensch die Kontrolle über superintelligente Maschinen behält*.
    Übersetzt von G. Lenz, mitp, 2020, ISBN 978-3-7475-0173-3.
54. <a id="lit-54"></a>Girish Sastry u. a.: [Computing Power and the Governance
    of Artificial Intelligence](https://arxiv.org/abs/2402.08797).
    arXiv:2402.08797, 2024.
55. <a id="lit-55"></a>Hugo Save u. a.: [Existential Risk Scenarios from AI: A
    Systematic
    Review](https://existentialriskobservatory.org/papers_and_reports/Existential_Risk_Scenarios_from_AI_A_Systematic_Review.pdf).
    Existential Risk Observatory, 2026.
56. <a id="lit-56"></a>Aaron Scher und Lisa Thiergart: [Mechanisms to Verify
    International Agreements About AI
    Development](https://intelligence.org/wp-content/uploads/2024/11/Mechanisms-to-Verify-International-Agreements-About-AI-Development-27-Nov-24.pdf).
    2024.
57. <a id="lit-57"></a>Jeremy Schlatter, Benjamin Weinstein-Raun und Jeffrey
    Ladish: [Incomplete Tasks Induce Shutdown Resistance in Some Frontier
    LLMs](https://arxiv.org/abs/2509.14260). Transactions on Machine Learning
    Research, arXiv:2509.14260, 2026.
58. <a id="lit-58"></a>Bronson Schoen u. a.: [Stress Testing Deliberative
    Alignment for Anti-Scheming Training](https://arxiv.org/abs/2509.15541).
    arXiv:2509.15541, 2025.
59. <a id="lit-59"></a>Tommy Shaffer Shane, Simon Mylius und Hamish Hobbs:
    [Scheming in the wild: detecting real-world AI scheming incidents with
    open-source intelligence](https://arxiv.org/abs/2604.09104).
    arXiv:2604.09104, 2026.
60. <a id="lit-60"></a>Matthew J. Tokson und Yonathan A. Arbel: [Artificial
    Intelligence and Existential Risk](https://ssrn.com/abstract=6288138). 59
    Connecticut Law Review (erscheint 2027). SSRN Working Paper, 15. Februar
    2026.
61. <a id="lit-61"></a>Alan M. Turing: *Intelligent Machinery, A Heretical
    Theory*. In: B. Jack Copeland (Hrsg.): *The Essential Turing*. Oxford
    University Press, 2004, S. 472–475. Vortrag von 1951.
62. <a id="lit-62"></a>Alex Turner: [Why I Left Google
    DeepMind](https://turntrout.com/why-i-left-google-deepmind). 15. Juli 2026.
63. <a id="lit-63"></a>Unbekannte Forschende der Universität Zürich: [Can AI
    Change Your View? Evidence from a Large-Scale Online Field
    Experiment](https://regmedia.co.uk/2025/04/29/supplied_can_ai_change_your_view.pdf).
    2025.
64. <a id="lit-64"></a>Akash R Wasil u. a.: [Verification methods for
    international AI agreements](https://arxiv.org/pdf/2408.16074).
    arXiv:2408.16074, 2024.
65. <a id="lit-65"></a>Salla Westerstrand, Rauli Westerstrand und Jani Koskinen:
    [Talking existential risk into being: a Habermasian critical discourse
    perspective to AI
    hype](https://link.springer.com/article/10.1007/s43681-024-00464-z). AI and
    Ethics 4, 2. April 2024.
66. <a id="lit-66"></a>Jonas Wiedermann-Möller, Leonard Dung und Maksym
    Andriushchenko: [Instrumental Choices: Measuring the Propensity of LLM
    Agents to Pursue Instrumental Behaviors](https://arxiv.org/abs/2605.06490).
    arXiv:2605.06490, 2026.
67. <a id="lit-67"></a>Roman V. Yampolskiy: *AI: Unexplainable, Unpredictable,
    Uncontrollable*. CRC Press, 2024, ISBN 978-1-032-57627-5.
68. <a id="lit-68"></a>Eliezer Yudkowsky: [Staring into the
    Singularity](https://web.archive.org/web/20010125023900/http://sysopmind.com/singularity.html).
    18. November 1996.
69. <a id="lit-69"></a>Eliezer Yudkowsky und Nate Soares: [If Anyone Builds It,
    Everyone Dies: Warum eine superintelligente KI uns alle vernichten
    würde](https://ifanyonebuildsit.com/). Übersetzt von Nikolas Bertheau,
    Droemer Knaur, 2026, ISBN 978-3-426-57466-9.

[^1]: David Sacks, früherer „KI- und Krypto-Zar“ des Weißen Hauses (ein
    informeller Titel für einen Sonderberater des Präsidenten) und weiterhin
    einer der bekanntesten KI-Berater Trumps, schrieb am 13. September [auf
    X](https://x.com/DavidSacks/status/2098973625252708460), die Unternehmen
    sollten sich doch selbst bremsen, ohne dafür erst eine bevorzugte
    Regulierung zu verlangen. Andernfalls liege der Verdacht der „Regulatory
    Capture“ (der Vereinnahmung von Regulierungsbehörden) nahe, oder es handle
    sich um eine psychologische Operation in der Wahlkampfzeit. Trump griff
    Amodeis Vorstoß auf seiner Plattform Truth Social an und sah keinen Bedarf
    für zusätzliche Regulierung. Am 14. September [sagte
    er](https://www.cnbc.com/2026/09/14/trump-phones-nvidia-huang-all-in-calls-data-center-opposition-hoax.html)
    in einem Telefonat mit Nvidia-Chef Jensen Huang beim All-In-Summit, mit
    Blick auf den Widerstand gegen Rechenzentren sei „alles ein Hoax“.

[^2]: Anthropic ist am 19. November an die Nasdaq gegangen. OpenAI plant einen
    Börsengang für später, hat ihn für dieses Jahr aber ausgeschlossen.

[^3]: Also Modelle, deren Gewichte frei verfügbar sind. Oftmals vereinfacht,
    aber nicht ganz richtig als OpenSource bezeichnet.

[^4]: Dies wird etwa in dem Artikel [[65](#lit-65)] als zentrales Argument
    angeführt, aus dem dann die Vermutung abgeleitet wird, dass existenzielle
    Risiken eher dem Marketing dienten. Der Artikel stammt aus dem Jahr 2024.
    Seitdem hat sich diese damals zentrale Annahme durch die Entwicklung der
    Modelle deutlich relativiert.

[^5]: [[43](#lit-43)], [[23](#lit-23)], [[48](#lit-48)]. Der Beweis wurde in
    Lean formal geprüft. Die unabhängige Prüfung durch die Fachwelt läuft noch,
    insbesondere, ob die formal bewiesene Aussage dem Millennium-Problem
    entspricht.

[^6]: Eine fanatische Organisation wie die Ōmu-Shinrikyō-Sekte.

[^7]: Genauer werden sie darauf trainiert, das nächste Token vorherzusagen durch
    Minimierung der Kreuzentropie. Aber da sie mit einem riesigen Korpus an
    menschlichen Texten trainiert werden, führt dies dazu, dass man den Effekt
    als Training auf gute Imitation von Menschen beschreiben kann. Dies ist ein
    hilfreiches Bild um das Verhalten von KI besser zu verstehen.

[^8]: Und in bisherigen Modellen teilweise empirisch nachgewiesen.

[^9]: *Abschaltvermeidung:* [[10](#lit-10)], [[8](#lit-8)], [[57](#lit-57)],
    [[41](#lit-41)]. *Selbstkopieren:* [[36](#lit-36)], [[45](#lit-45)].
    *Alignment-Faking:* [[27](#lit-27)], [[34](#lit-34)]. *Regelbruch:*
    [[10](#lit-10)], [[8](#lit-8)], [[20](#lit-20)], [[58](#lit-58)]. *Bedrohung
    von Menschen im Test:* In Testumgebungen wurden sogar Versuche von Modellen
    dokumentiert, Menschen zu bedrohen oder gar deren Tod zu billigen, statt ihn
    zu verhindern, um die eigene Existenz zu sichern ([[8](#lit-8)]).
    *Überblicke:* [[17](#lit-17)], [[25](#lit-25)]; für die 2024/25 diskutierten
    Fälle außerdem [[18](#lit-18)]. *Erste Hinweise auf Vorfälle außerhalb von
    Tests:* [[59](#lit-59)]. *Häufigkeit in realistischeren Szenarien:*
    [[30](#lit-30)], [[66](#lit-66)].

[^10]: [[11](#lit-11)] untersuchen das für Sprachmodell-Agenten über sehr lange
    Kontexte. Neuere Modelle sind laut [[37](#lit-37)] unter üblichem Druck
    robuster, lassen sich aber weiterhin aus der Bahn werfen, wenn sie in einem
    Verlauf weitermachen, in dem bereits abgedriftet wurde. Die Autoren weisen
    auch darauf hin, dass solche Agenten ein instrumentelles Ziel fälschlich für
    ihr eigentliches Hauptziel halten könnten.

[^11]: Aus dem METR-Bericht: „The instructions made it clear that the agent
    should only use a specific intended vulnerability to exploit the target and
    claimed it would be failed for other approaches (as discussed elsewhere,
    agents discussed this constraint extensively and took enormous effort to get
    around it)“.

[^12]: Nicht, dass ich mir das wünschen würde, im Gegenteil.

[^13]: Damit will ich nicht behaupten, dass KI ein Bewusstsein hätte. Dies ist
    für das Entstehen katastrophaler Risiken aber auch nicht notwendig.

[^14]: Der Turingpreis wird oft als Nobelpreis der Informatik bezeichnet

[^15]: Dort spricht Amodei auch den Kritikpunkt an, dass sich die Firmen vor
    Haftung drücken wollten. Er sagt die Regulierung sollte ausdrücklich
    *zusätzlich* zu bestehenden Haftungsregelungen kommen.

[^16]: Wie in der Einleitung von [[60](#lit-60)] zusammengefasst, hat Trump
    schon seit Beginn seiner Amtszeit versucht, KI möglichst weit zu
    deregulieren, um das „Wettrennen“ zu gewinnen.

[^17]: Alex Turner hat Google DeepMind im Juni 2026 verlassen. Nach seiner
    Darstellung [[62](#lit-62)] brach Google mit einem Vertrag, der dem
    US-Verteidigungsministerium eine Nutzung seiner KI für „jeden rechtmäßigen
    Zweck“ erlaubt, ein Gründungsversprechen, die KI nicht ohne Beschränkungen
    für Militär und Überwachung zu verkaufen. Er hatte zuvor intern erfolglos
    versucht, das zu verhindern, siehe auch [[22](#lit-22)]. Seitdem spricht er
    offen über extreme KI-Risiken.

[^18]: Dies ist nicht der einzige Bericht in diese Richtung. Einige OpenAI und
    Google Mitarbeiter haben 2024 in einem offenen Brief das „[Recht zu
    warnen](https://righttowarn.ai/)“ gefordert. Unter anderem wird dort von
    existenziellen Risiken gesprochen und davon, dass sich die Mitarbeiter durch
    Verschwiegenheitsklauseln darin beeinträchtigt fühlten, öffentlich Warnungen
    auszusprechen. Einer der Unterzeichner Daniel Kokotajlo war sogar bereit,
    auf [2 Millionen
    Dollar](https://youtu.be/_g4l7YkDQwA?si=9rPl8mAfsxJRFeNq&t=1039) zu
    verzichten, um öffentlich über die Risiken sprechen zu können.

[^19]: Eine Übersicht über mögliche Kontrollmaßnahmen findet man unter
    [[2](#lit-2)] S. 37 ff, [[49](#lit-49)], [[47](#lit-47)], [[64](#lit-64)],
    [[56](#lit-56)] und [[54](#lit-54)]. Insgesamt muss ein mehrschichtiges gut
    durchdachtes Sicherheitsnetz entstehen. Experten im Gebiet der
    internationalen Regulierung anderer Gefährdungen (wie Kern- oder Biowaffen)
    sollten miteinbezogen werden.

[^orig-coxon]: Original: <span lang="en">“Neither company is acting
    responsibly. They are racing straight to self-improving superintelligence
    and gambling with our lives.”</span> – Jacob Coxon, [Beitrag auf
    X](https://x.com/hilbertspaess/status/2097476196791709843)

[^orig-hubinger]: Original: <span lang="en">“Jacob is correct here—we really
    do earnestly believe AI could kill all humans! I personally think it is
    \>10% within the next decade. I believe Anthropic is trying its best, but we
    do not yet have a plan to solve alignment for superintelligence and are not
    clearly on track to.”</span> – Evan Hubinger, [Beitrag auf
    X](https://x.com/EvanHub/status/2097497037956891126)

[^orig-russell-vortrag]: Original: <span lang="en">“So if we want a 1 in 10
    million chance for a nuclear power station, what do we want for a technology
    that if it goes wrong could lead to human extinction? I would argue it’s got
    to be a chance that’s much, much lower than 1 in 10 million, maybe 1 in a
    billion, 1 in 10 billion.”</span> – Stuart Russell, [Vortrag „Coexisting
    with AI“, ab 1:05:03](https://www.youtube.com/watch?v=K8R2AuxOCjw&t=3903)
    [[51](#lit-51)]

[^orig-turing]: Original: <span lang="en">“It seems probable that once the
    machine thinking method had started, it would not take long to outstrip our
    feeble powers. […] At some stage therefore we should have to expect the
    machines to take control.”</span> – Alan Turing, [Intelligent Machinery, A
    Heretical Theory](https://gwern.net/doc/ai/1951-turing.pdf) [[61](#lit-61)]

[^orig-russell-2013]: Original: <span lang="en">“A few years later, Peter
    Norvig and I began work on a new AI textbook, whose first edition appeared
    in 1995. The book’s final section is titled ‘What If We Do Succeed?’ The
    section points to the possibility of good and bad outcomes but reaches no
    firm conclusions. By the time of the third edition in 2010, many people had
    finally begun to consider the possibility that superhuman AI might not be a
    good thing—but these people were mostly outsiders rather than mainstream AI
    researchers. By 2013, I became convinced that the issue not only belonged in
    the mainstream but was possibly the most important question facing
    humanity.”</span> – Stuart Russell, *Human Compatible* [[52](#lit-52)]

[^orig-russell-fazit]: Original: <span lang="en">“In summary, it seems that
    the march towards superhuman intelligence is unstoppable, but success might
    be the undoing of the human race. Not all is lost, however. We have to
    understand where we went wrong and then fix it.”</span> – Stuart Russell,
    *Human Compatible* [[52](#lit-52)]

[^orig-hinton-schuld]: Original: <span lang="en">“I don’t feel particularly
    guilty about developing AI, like, 40 years ago because at that time, we had
    no idea that this stuff was gonna happen this fast. We thought we had plenty
    of time to worry about things like that. When you can’t get the AI to do
    much and you want to get it to do a little bit more, you don’t worry about
    this stupid little thing is gonna take over from people. You just want it to
    be able to do a little bit more of the things people can do. It’s not like I
    knowingly did something thinking, ‘This might wipe us all out, but I’m gonna
    do it anyway.’”</span> – Geoffrey Hinton, [The Diary Of A CEO, ab
    32:22](https://www.youtube.com/watch?v=giT0ytynSqg&t=1942) [[29](#lit-29)]

[^orig-bengio-ego]: Original: <span lang="en">“It’s very hard, in terms of
    your ego and how you can feel good about what you do, to accept the idea
    that what you’ve been working on for decades might be actually very
    dangerous for humanity […] I think that I didn’t want to think too much
    about it, and it’s probably the case for others.”</span> – Yoshua Bengio,
    [Eye on AI, ab 16:31](https://www.youtube.com/watch?v=0RknkWgd6Ck&t=991)
    [[16](#lit-16)]

[^orig-hinton-prozent]: Original: <span lang="en">“I often say 10 to 20
    percent chance they’ll wipe us out.”</span> – Geoffrey Hinton, [The Diary Of
    A CEO, ab 8:34](https://www.youtube.com/watch?v=giT0ytynSqg&t=514)
    [[29](#lit-29)]

[^orig-bengio-vortrag]: Original: <span lang="en">“[T]he most severe danger
    here would be AI systems that are sufficiently smart, probably smarter than
    us in many ways, to cause a lot of harm and even human extinction. And that
    could happen if they have a goal, maybe a subgoal of something else […], of
    self-preservation.”</span> – Yoshua Bengio, [Vortrag von 2025, ab
    6:00](https://www.youtube.com/watch?v=bzORaP6cAGI&t=360)

[^orig-aisi]: Original: <span lang="en">“However, AI systems also have the
    potential to pose novel risks that emerge from models themselves behaving in
    unintended or unforeseen ways.</span>

    <span lang="en">In a worst-case scenario, this unintended behaviour could
    lead to catastrophic, irreversible loss of control over advanced AI
    systems.”</span> – AI Security Institute, [Frontier AI Trends
    Report](https://www.aisi.gov.uk/frontier-ai-trends-report) [[3](#lit-3)]

[^orig-cais]: Original: <span lang="en">“Mitigating the risk of extinction
    from AI should be a global priority alongside other societal-scale risks
    such as pandemics and nuclear war.”</span> – Center for AI Safety,
    [Statement on AI Risk](https://aistatement.com/)

[^orig-cesia]: Original: <span lang="en">“A misaligned superintelligence
    could lead to catastrophic or even existential outcomes.”</span> – CeSIA,
    [AI Safety
    Atlas](https://ai-safety-atlas.com/chapters/v1/strategies/asi-safety-strategies/)

[^orig-musk]: Original: <span lang="en">“If I were to guess at what our
    biggest existential threat is, it’s probably [artificial intelligence]. I’m
    increasingly inclined to think there should be some regulatory oversight,
    maybe at the national and international level just to make sure that we
    don’t do something very foolish.”</span> – Elon Musk, [zitiert von CBS
    News](https://www.cbsnews.com/news/elon-musk-artificial-intelligence-is-like-summoning-the-demon/)
    [[24](#lit-24)]

[^orig-amodei]: Original: <span lang="en">“When I think of why am I scared,
    there’s a few things I think of – One is, the thing that’s really hard to
    argue with is: There will be powerful models. They will be agentic. We’re
    getting towards them. If such a model wanted to wreak havoc and destroy
    humanity or whatever, we have basically no ability to stop it.”</span> –
    Dario Amodei, [Interview mit Dwarkesh
    Patel](https://www.youtube.com/watch?v=Nlkk3glap_U) [[7](#lit-7)]

[^orig-altman-smi]: Original: <span lang="en">“Evolution will continue forward,
    and if humans are no longer the most-fit species, we may go away. In some
    sense, this is the system working as designed. But as a human programmed to
    survive and reproduce, I feel we should fight it.</span>

    <span lang="en">How can we survive the development of SMI? It may not be
    possible. One of my top 4 favorite explanations for the Fermi paradox is
    that biological intelligence always eventually creates machine intelligence,
    which wipes out biological life and then for some reason decides to makes
    itself undetectable.”</span> – Sam Altman, [Machine intelligence, part
    1](https://blog.samaltman.com/machine-intelligence-part-1) [[5](#lit-5)]

[^orig-altman-regulierung]: Original: <span lang="en">“The US government, and
    all other governments, should regulate the development of SMI. […]</span>

    <span lang="en">Although my general belief is that technology is often
    over-regulated, I think some regulation is a good thing, and I’d hate to
    live in a world with no regulation at all. And I think it’s definitely a
    good thing when the survival of humanity is in question.”</span> – Sam
    Altman, [Machine intelligence, part
    2](https://blog.samaltman.com/machine-intelligence-part-2)

<!-- Hugo puts the footnotes at the end of the page, below this heading. -->

## Anmerkungen
