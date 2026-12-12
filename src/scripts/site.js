import "lenis/dist/lenis.css";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.documentElement.classList.add("has-lenis");

  gsap.utils.toArray("main section").forEach((section) => {
    if (section.classList.contains("stage")) return;
    const box = section.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.8) return;
    gsap.from(section, {
      y: 48,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 90%" },
    });
  });

  document.querySelectorAll(".btn-solid").forEach((btn) => {
    btn.addEventListener("mousemove", (event) => {
      const rect = btn.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

if (!reduce && fine) {
  document.body.classList.add("has-cursor");
  const cursor = document.querySelector("[data-cursor]");
  if (cursor) {
    window.addEventListener("pointermove", (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const hot = event.target.closest("a, button");
      document.body.classList.toggle("is-hot", Boolean(hot));
    }, { passive: true });
  }
}

function initSlider(root) {
  const viewport = root.querySelector(".slider-viewport");
  const track = root.querySelector(".slider-track");
  const slides = [...track.children];
  if (!viewport || slides.length < 2) return;
  let index = 0;
  let timer = 0;
  const autoplay = root.dataset.autoplay === "1" && !reduce;

  const step = () => {
    if (slides.length < 2) return slides[0].getBoundingClientRect().width;
    return slides[1].offsetLeft - slides[0].offsetLeft;
  };
  const go = (next) => {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translate3d(${-index * step()}px,0,0)`;
  };
  root.querySelector("[data-next]")?.addEventListener("click", () => go(index + 1));
  root.querySelector("[data-prev]")?.addEventListener("click", () => go(index - 1));

  let startX = 0;
  let startIndex = 0;
  let dragging = false;
  let moved = false;
  viewport.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    dragging = true;
    moved = false;
    startX = event.clientX;
    startIndex = index;
    viewport.classList.add("is-dragging");
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const dx = event.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    track.style.transition = "none";
    track.style.transform = `translate3d(${-startIndex * step() + dx}px,0,0)`;
  });
  const end = (event) => {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove("is-dragging");
    track.style.transition = "";
    const dx = event.clientX - startX;
    if (dx < -40) go(startIndex + 1);
    else if (dx > 40) go(startIndex - 1);
    else go(startIndex);
  };
  viewport.addEventListener("pointerup", end);
  viewport.addEventListener("pointercancel", end);
  viewport.addEventListener("click", (event) => {
    if (moved) {
      event.preventDefault();
      event.stopPropagation();
      moved = false;
    }
  }, true);
  window.addEventListener("resize", () => go(index));

  const tick = () => go(index + 1);
  const start = () => {
    if (!autoplay) return;
    stop();
    timer = window.setInterval(tick, 4200);
  };
  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = 0;
  };
  root.addEventListener("pointerenter", stop);
  root.addEventListener("pointerleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);
  const io = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) start();
    else stop();
  }, { threshold: 0.35 });
  io.observe(root);
}

document.querySelectorAll("[data-slider]").forEach(initSlider);

function drawDash() {
  const canvas = document.querySelector("[data-dash]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const series = [
    { label: "Revenue £k", from: 30, to: 450, color: "#d6ff4a" },
    { label: "Consults / mo", from: 22, to: 41, color: "#ff4d1c" },
    { label: "CTR %", from: 20, to: 34, color: "#ffb020" },
  ];
  const paint = (k) => {
    const width = canvas.clientWidth || 640;
    const height = 280;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.font = "12px Familjen Grotesk, sans-serif";
    series.forEach((row, i) => {
      const y = 28 + i * 82;
      const value = row.from + (row.to - row.from) * k;
      const max = row.to;
      const w = ((row.from + (row.to - row.from) * k) / max) * (width - 36);
      ctx.fillStyle = "rgba(244,239,230,0.7)";
      ctx.fillText(row.label, 8, y);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(8, y + 12, width - 36, 16);
      ctx.fillStyle = row.color;
      ctx.fillRect(8, y + 12, Math.max(8, w), 16);
      ctx.fillStyle = "#f4efe6";
      ctx.fillText(Math.round(value).toLocaleString("en-US"), 8, y + 46);
    });
  };
  if (reduce) {
    paint(1);
    return;
  }
  const started = performance.now();
  const loop = (now) => {
    const t = ((now - started) % 3600) / 3600;
    const k = t < 0.72 ? 1 - Math.pow(1 - t / 0.72, 3) : 1;
    paint(k);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
drawDash();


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
