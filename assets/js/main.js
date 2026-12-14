let currentLang = localStorage.getItem("lang") || "en";

function setLanguage(lang) {
  document.querySelectorAll("[data-pt]").forEach(el => {
    if (el.tagName.toLowerCase() === "input" || el.tagName.toLowerCase() === "textarea") {
      if (!el.dataset.en) el.dataset.en = el.placeholder;
      el.placeholder = lang === "pt" ? el.dataset.pt : el.dataset.en;
    } else {
      if (!el.dataset.en) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "pt" ? el.dataset.pt : el.dataset.en;
    }
    el.style.visibility = "visible";
  });

  document.querySelectorAll("[data-pt-href]").forEach(el => {
    el.href = lang === "pt" ? el.dataset.ptHref : el.dataset.enHref;
  });

  document.querySelectorAll(".lang-btn").forEach(button => {
    button.textContent = lang === "en" ? "PT" : "EN";
    button.dataset.lang = lang;
  });

  document.documentElement.lang = lang;
  currentLang = lang;
  localStorage.setItem("lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);

  document.querySelectorAll(".lang-btn").forEach(button => {
    button.addEventListener("click", () => {
      const newLang = currentLang === "en" ? "pt" : "en";
      setLanguage(newLang);
    });
  });
});
