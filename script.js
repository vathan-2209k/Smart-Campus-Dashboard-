const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");

/* ---------- Theme toggle ---------- */
function applyTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(isDark));
  // The label stays "Dark mode"; aria-pressed tells screen readers whether it is on
  themeButton.querySelector(".toggle-icon").textContent = isDark ? "☀️" : "🌙";
  themeButton.title = isDark ? "Switch to light mode" : "Switch to dark mode";
}

applyTheme(root.dataset.theme);

themeButton.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("campus-theme", next); } catch (e) { /* storage blocked */ }
});

/* ---------- Cards: one delegated listener for all buttons ---------- */
const dashboard = document.querySelector(".dashboard");

dashboard.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  // Register for events / join clubs
  if (button.hasAttribute("data-toggle")) {
    const on = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(on));
    button.textContent = on ? "✓ " + button.dataset.on : button.dataset.off;
    document.getElementById("club-count").textContent =
      document.querySelectorAll('[data-club][aria-pressed="true"]').length;
  }

  // Mark announcements as read or unread
  if (button.hasAttribute("data-read")) {
    const read = button.closest(".item").classList.toggle("is-read");
    button.textContent = read ? "Mark unread" : "Mark read";
    document.getElementById("unread-count").textContent =
      document.querySelectorAll("#announcements .item:not(.is-read)").length;
  }

  // Show service details
  if (button.hasAttribute("data-service")) {
    document.querySelectorAll("[data-service]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b === button)));
    document.getElementById("service-info").textContent = button.dataset.service;
  }
});
