document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("themeToggle");
  const html = document.documentElement;

  const saved = localStorage.getItem("theme") || "light";
  html.setAttribute("data-theme", saved);
  toggle.textContent = saved === "dark" ? "☀️" : "🌙";

  toggle.onclick = () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    toggle.textContent = next === "dark" ? "☀️" : "🌙";
  };

  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", e => {
      e.preventDefault();
      alert("Cảm ơn bạn! CTW sẽ liên hệ sớm.");
      form.reset();
    });
  }
});




/*
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("themeToggle");
  const html = document.documentElement;

  if (!toggle) return;

  // 1. Load theme đã lưu hoặc theo hệ điều hành
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  html.setAttribute("data-theme", initialTheme);
  toggle.textContent = initialTheme === "dark" ? "☀️" : "🌙";

  // 2. Toggle theme
  toggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";

    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    toggle.textContent = next === "dark" ? "☀️" : "🌙";
  });
});

*/

/*
(() => {
    const $ = (s, p = document) => p.querySelector(s);
    const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  
    // ===== Active nav =====
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    $$(".nav a, .drawer a").forEach(a => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (href.endsWith(path)) a.classList.add("is-active");
    });
    //// placeholder cho animation / menu sau
    //console.log("CTW loaded");

  
    // ===== Mobile drawer =====
    const body = document.body;
    const btnMenu = $("#btnMenu");
    const btnClose = $("#btnCloseMenu");
    const drawer = $("#mobileDrawer");
    const backdrop = $("#drawerBackdrop");
  
    const openDrawer = () => {
      body.classList.add("is-locked");
      drawer?.classList.add("is-open");
      backdrop?.classList.add("is-show");
      btnMenu?.setAttribute("aria-expanded", "true");
    };
    const closeDrawer = () => {
      body.classList.remove("is-locked");
      drawer?.classList.remove("is-open");
      backdrop?.classList.remove("is-show");
      btnMenu?.setAttribute("aria-expanded", "false");
    };
  
    btnMenu?.addEventListener("click", openDrawer);
    btnClose?.addEventListener("click", closeDrawer);
    backdrop?.addEventListener("click", closeDrawer);
  
    // Mobile accordion
    $$(".m-acc-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".m-acc-item");
        if (!item) return;
        const open = item.classList.contains("is-open");
        $$(".m-acc-item").forEach(x => x.classList.remove("is-open"));
        if (!open) item.classList.add("is-open");
      });
    });
  
    // ===== Desktop mega =====
    const mega = $("#megaPanel");
    const megaBackdrop = $("#megaBackdrop");
    const triggers = $$(".mega-trigger");
  
    const megaClose = () => {
      mega?.classList.remove("is-open");
      megaBackdrop?.classList.remove("is-show");
      triggers.forEach(t => t.setAttribute("aria-expanded", "false"));
    };
    const megaOpen = (type, t) => {
      if (!mega) return;
      mega.setAttribute("data-mega", type);
      mega.classList.add("is-open");
      megaBackdrop?.classList.add("is-show");
      triggers.forEach(x => x.setAttribute("aria-expanded", "false"));
      t?.setAttribute("aria-expanded", "true");
    };
  
    triggers.forEach(t => {
      const type = t.getAttribute("data-mega");
      t.addEventListener("mouseenter", () => megaOpen(type, t));
      t.addEventListener("focus", () => megaOpen(type, t));
      t.addEventListener("click", (e) => {
        e.preventDefault();
        const isSame = mega?.classList.contains("is-open") && mega?.getAttribute("data-mega") === type;
        if (isSame) megaClose();
        else megaOpen(type, t);
      });
    });
  
    megaBackdrop?.addEventListener("click", megaClose);
    $("#headerRoot")?.addEventListener("mouseleave", () => {
      if (window.matchMedia("(min-width: 1024px)").matches) megaClose();
    });
  
    // ===== Search toggle (mobile) =====
    $("#btnSearch")?.addEventListener("click", () => {
      $("#searchWrap")?.classList.toggle("is-open");
      if ($("#searchWrap")?.classList.contains("is-open")) $("#searchInput")?.focus();
    });
  
    // ===== Projects strip buttons =====
    const strip = $("#projectStrip");
    const scrollStrip = (dir) => {
      if (!strip) return;
      strip.scrollBy({ left: Math.min(strip.clientWidth * 0.9, 900) * dir, behavior: "smooth" });
    };
    $("#projPrev")?.addEventListener("click", () => scrollStrip(-1));
    $("#projNext")?.addEventListener("click", () => scrollStrip(1));
  
    // ===== Scroll reveal =====
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add("is-in");
      });
    }, { threshold: 0.12 });
  
    $$(".reveal").forEach(el => io.observe(el));
  
    // ===== ESC =====
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        megaClose();
      }
    });
  })();
  */