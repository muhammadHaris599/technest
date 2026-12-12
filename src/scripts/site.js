const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const header = document.querySelector("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
if (toggle && nav) {
  const closeNav = () => {
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      const first = nav.querySelector("a");
      if (first) first.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));
}

document.querySelectorAll("[data-next]").forEach((field) => {
  field.value = `${location.origin}/thank-you`;
});

if (!reduce) {
  const nodes = [...document.querySelectorAll("[data-count]")];
  nodes.forEach((el) => {
    const to = Number(el.dataset.count);
    if (!Number.isFinite(to)) return;
    const finalText = el.textContent;
    const start = () => {
      const t0 = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - t0) / 900);
        const eased = 1 - (1 - progress) ** 3;
        el.textContent = Math.round(to * eased).toLocaleString("en-US");
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = finalText;
      };
      el.textContent = "0";
      requestAnimationFrame(tick);
    };
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.92) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          start();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
  });
}

document.querySelectorAll("[data-calendly]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const slot = document.querySelector("[data-calendly-slot]");
    if (!slot) return;
    event.preventDefault();
    slot.hidden = false;
    if (slot.dataset.loaded === "1") {
      slot.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      return;
    }
    slot.dataset.loaded = "1";
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => {
      if (window.Calendly) {
        window.Calendly.initInlineWidget({ url: link.href, parentElement: slot });
      }
      slot.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    document.body.appendChild(script);
  });
});

const dialog = document.querySelector("[data-lightbox]");
document.querySelectorAll("[data-open-shot]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!dialog) return;
    const desktop = dialog.querySelector("[data-shot-desktop]");
    const mobile = dialog.querySelector("[data-shot-mobile]");
    const title = dialog.querySelector("[data-shot-title]");
    if (desktop) {
      desktop.src = button.dataset.desktop || "";
      desktop.alt = button.dataset.altDesktop || "";
    }
    if (mobile) {
      mobile.src = button.dataset.mobile || "";
      mobile.alt = button.dataset.altMobile || "";
    }
    if (title) title.textContent = button.dataset.title || "";
    dialog.showModal();
    document.body.classList.add("dialog-open");
  });
});

if (dialog) {
  dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  const close = dialog.querySelector("[data-close-shot]");
  if (close) close.addEventListener("click", () => dialog.close());
}
