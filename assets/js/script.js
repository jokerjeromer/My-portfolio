function applyTheme(v) {
  const root = document.documentElement;
  if (v === "light") root.classList.add("light");
  else root.classList.remove("light");
}
function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(saved ? saved : prefersLight ? "light" : "dark");
  const toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.addEventListener("click", e => {
    e.preventDefault();
    const next = document.documentElement.classList.contains("light") ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });
}
function initDownload() {
  const dl = document.getElementById("download-cv");
  if (dl) dl.addEventListener("click", e => {
    e.preventDefault();
    window.print();
  });
}
function initCompactPrint() {
  const cp = document.getElementById("compact-print");
  const params = new URLSearchParams(location.search);
  const auto = params.get("print");
  if (cp) cp.addEventListener("click", e => {
    e.preventDefault();
    document.body.classList.toggle("compact");
    window.print();
  });
  if (auto === "1") {
    document.body.classList.add("compact");
    setTimeout(() => window.print(), 100);
  }
}
function initContactForm() {
  const f = document.getElementById("contact-form");
  if (!f) return;
  f.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const msg = document.getElementById("cf-message").value.trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    const mailto = `mailto:olalshemochieng@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailto;
  });
}
function initAnalytics() {
  try {
    const s = document.createElement("script");
    s.setAttribute("defer", "");
    s.setAttribute("data-domain", location.hostname);
    s.src = "https://plausible.io/js/script.js";
    document.head.appendChild(s);
  } catch {}
}
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      const el = id && document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.pushState(null, "", id);
      }
    });
  });
}
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initDownload();
  initSmoothScroll();
  initCompactPrint();
  initContactForm();
  initAnalytics();
});
