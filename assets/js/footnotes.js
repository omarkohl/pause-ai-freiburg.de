// Show a footnote, or an entry of the bibliography (id="lit-1" etc.), in a popup
// when the mouse is over its number, or when the number has keyboard focus. Clicks and touch still jump to the footnote, and
// so does everything when JavaScript is disabled.
(() => {
  const OPEN_DELAY = 100; // ms; no flicker when the mouse only passes by
  const CLOSE_DELAY = 250; // ms; time to move the mouse into the popup
  const GAP = 8; // px between number and popup, and to the window edge

  const CITATION = 'a[href^="#lit-"]';
  const LABELS = {
    de: { note: "Anmerkung", citation: "Literatur" },
    en: { note: "Note", citation: "Reference" },
  };
  const labels = LABELS[document.documentElement.lang.slice(0, 2)] ?? LABELS.en;

  const popup = document.createElement("div");
  popup.id = "footnote-popup";
  popup.className = "content footnote-popup";
  popup.setAttribute("role", "tooltip");
  popup.hidden = true;
  document.body.append(popup);

  let current = null;
  let timer;

  const fill = (ref) => {
    // The id of a bibliography entry is on an empty anchor in the list item.
    const note = document
      .getElementById(decodeURIComponent(ref.hash.slice(1)))
      ?.closest("li");
    if (!note) return false;
    const isCitation = ref.matches(CITATION);
    const number = ref.textContent.trim();
    const label = document.createElement("div");
    label.className = "footnote-popup-label";
    label.textContent = isCitation
      ? `${labels.citation} [${number}]`
      : `${labels.note} ${number}`;
    const copy = note.cloneNode(true);
    copy.querySelectorAll(".footnote-backref").forEach((el) => el.remove());
    copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    popup.replaceChildren(label, ...copy.childNodes);
    popup.scrollTop = 0;
    return true;
  };

  const place = (ref) => {
    // A number has one rectangle, even when its text wraps around it.
    const rect = ref.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const nav = document.querySelector(".hextra-nav-container");
    const top = Math.max(nav ? nav.getBoundingClientRect().bottom : 0, 0) + GAP;
    const above = rect.top - GAP - top;
    const below = window.innerHeight - rect.bottom - 2 * GAP;

    popup.style.maxHeight = "";
    const onTop = popup.offsetHeight <= above || above > below;
    popup.style.maxHeight = `${Math.max(onTop ? above : below, 0)}px`;

    const left = rect.left + rect.width / 2 - popup.offsetWidth / 2;
    const maxLeft = width - popup.offsetWidth - GAP;
    popup.style.left = `${Math.max(GAP, Math.min(left, maxLeft))}px`;
    popup.style.top = `${onTop ? rect.top - GAP - popup.offsetHeight : rect.bottom + GAP}px`;
  };

  const hide = () => {
    clearTimeout(timer);
    current?.removeAttribute("aria-describedby");
    current = null;
    popup.hidden = true;
  };

  const show = (ref) => {
    clearTimeout(timer);
    if (ref === current) return;
    hide();
    if (!fill(ref)) return;
    current = ref;
    popup.hidden = false;
    place(ref);
    ref.setAttribute("aria-describedby", popup.id);
  };

  const later = (action, delay) => {
    clearTimeout(timer);
    timer = setTimeout(action, delay);
  };

  document.querySelectorAll(`a.footnote-ref, ${CITATION}`).forEach((ref) => {
    ref.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") later(() => show(ref), OPEN_DELAY);
    });
    ref.addEventListener("pointerleave", () => later(hide, CLOSE_DELAY));
    ref.addEventListener("focus", () => {
      if (ref.matches(":focus-visible")) show(ref);
    });
    ref.addEventListener("blur", () => later(hide, CLOSE_DELAY));
    ref.addEventListener("click", hide);
  });

  popup.addEventListener("pointerenter", () => clearTimeout(timer));
  popup.addEventListener("pointerleave", () => later(hide, CLOSE_DELAY));
  popup.addEventListener("click", (event) => {
    if (event.target.closest("a")) hide();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
  });
  // The popup has a fixed position, so it must not stay when the page moves.
  window.addEventListener("scroll", hide, { passive: true });
  window.addEventListener("resize", hide);
})();
