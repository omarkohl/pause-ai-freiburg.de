// Calendar menus (see layouts/_partials/calendar_menu.html). They work
// without JavaScript; this closes them on a click outside or on Escape, and
// moves a menu to the left if it would leave the screen on the right. It also
// shows the "Copy" buttons of the menus, if the browser can copy.
(() => {
  // The script is on the page once per menu: set up the listeners only once.
  if (window.calendarMenuReady) return;
  window.calendarMenuReady = true;

  const openMenus = () => document.querySelectorAll("details.calendar-menu[open]");

  document.addEventListener("click", (event) => {
    for (const menu of openMenus()) {
      if (!menu.contains(event.target)) menu.open = false;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    for (const menu of openMenus()) {
      const hadFocus = menu.contains(document.activeElement);
      menu.open = false;
      if (hadFocus) menu.querySelector("summary").focus();
    }
  });

  // "toggle" does not bubble, so listen in the capture phase.
  document.addEventListener(
    "toggle",
    (event) => {
      const menu = event.target;
      if (!menu.matches?.("details.calendar-menu") || !menu.open) return;
      const panel = menu.querySelector(".calendar-menu-panel");
      panel.style.left = "";
      const margin = 8;
      const { left, right } = panel.getBoundingClientRect();
      const overflow = right - (document.documentElement.clientWidth - margin);
      if (overflow > 0) panel.style.left = `${Math.max(-overflow, margin - left)}px`;
    },
    true,
  );

  // The script is deferred, so the page is complete here.
  if (navigator.clipboard) {
    for (const button of document.querySelectorAll(".calendar-menu .copy-button[hidden]")) {
      const label = button.querySelector("span");
      const text = label.textContent;
      let timer;
      button.hidden = false;
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy);
        } catch {
          return; // Clipboard access denied: do nothing.
        }
        label.textContent = button.dataset.copied;
        button.classList.add("copied"); // shows the check mark
        clearTimeout(timer);
        timer = setTimeout(() => {
          label.textContent = text;
          button.classList.remove("copied");
        }, 2000);
      });
    }
  }
})();
