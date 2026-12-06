import "./style.css";
import {
  getSavedLanguage,
  saveLanguage,
  translate,
  pageTitle,
  pageDescription,
  normalizeLanguage,
} from "./i18n.js";

const htmlEl = document.documentElement;
const titleEl = document.querySelector("title");
const descEl = document.querySelector('meta[name="description"]');
const langButtons = Array.from(document.querySelectorAll("[data-lang]"));
const menuToggle = document.querySelector('[data-testid="menu"]');
const siteNav = document.getElementById("site-nav");

function applyLanguage(nextLang) {
  const lang = normalizeLanguage(nextLang);
  htmlEl.setAttribute("lang", lang);
  document.title = pageTitle(lang);
  descEl.setAttribute("content", pageDescription(lang));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = translate(lang, el.getAttribute("data-i18n"));
    if (typeof value === "string") el.textContent = value;
  });

  langButtons.forEach((btn) => {
    const active = btn.getAttribute("data-lang") === lang;
    btn.setAttribute("aria-pressed", String(active));
    btn.classList.toggle("lang-active", active);
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextLang = btn.getAttribute("data-lang");
    applyLanguage(nextLang);
    saveLanguage(nextLang);
  });
});

applyLanguage(getSavedLanguage());

// Mobile menu
function setMenuOpen(open) {
  document.body.classList.toggle("nav-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!document.body.classList.contains("nav-open"));
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenuOpen(false);
});
