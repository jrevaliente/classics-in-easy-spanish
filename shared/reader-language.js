/* Shared reader-companion UI localization. Study content is opt-in only. */
(() => {
  "use strict";
  const data = window.ReaderLanguageData || {};
  const root = document.documentElement;
  const picker = document.getElementById("reader-language");
  const base = "en-US";
  const key = "reader-companion-language-v1";
  const has = (locale) => Object.hasOwn(data, locale);
  const supported = Object.keys(data);
  let locale = base;

  function fromBrowser(languages) {
    for (const language of languages) {
      const tag = String(language).toLowerCase();
      const exact = supported.find((item) => item.toLowerCase() === tag);
      if (exact) return exact;
      const stem = tag.split("-")[0];
      if (stem === "no" || stem === "nn") {
        if (has("nb")) return "nb";
      } else if (stem === "pt" && has("pt-PT")) {
        return "pt-PT";
      } else {
        const match = supported.find((item) => item.toLowerCase().split("-")[0] === stem);
        if (match) return match;
      }
    }
    return base;
  }

  function t(id, params = {}) {
    return (data[locale]?.[id] ?? data[base]?.[id] ?? id)
      .replace(/\{(\w+)\}/g, (token, name) => params[name] ?? token);
  }

  function apply(preference, notify) {
    locale = has(preference) ? preference
      : fromBrowser(navigator.languages?.length ? navigator.languages : [navigator.language]);
    picker.value = has(preference) ? preference : "";
    root.lang = locale;
    for (const node of document.querySelectorAll("[data-ui]")) {
      node.textContent = t(node.dataset.ui, {n: node.dataset.n, format: node.dataset.format});
    }
    for (const [attribute, marker] of [["placeholder", "data-ui-placeholder"], ["aria-label", "data-ui-label"]]) {
      for (const node of document.querySelectorAll("[" + marker + "]")) {
        node.setAttribute(attribute, t(node.getAttribute(marker)));
      }
    }
    const automatic = picker.querySelector('option[value=""]');
    const active = [...picker.options].find((option) => option.value === locale);
    if (automatic && active) automatic.textContent = t("auto") + " · " + active.textContent;
    picker.hidden = false;
    if (notify) document.dispatchEvent(new Event("reader-language-change"));
  }

  window.ReaderLanguage = {t};
  if (!picker || !has(base)) return;
  let preference = "";
  try { preference = localStorage.getItem(key) || ""; } catch {}
  apply(preference, false);
  picker.addEventListener("change", () => {
    const next = picker.value;
    try {
      if (next) localStorage.setItem(key, next);
      else localStorage.removeItem(key);
    } catch {}
    apply(next, true);
  });
  window.addEventListener("languagechange", () => {
    if (!picker.value) apply("", true);
  });
})();
