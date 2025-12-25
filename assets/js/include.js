function setActiveNavLinks() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a, .mobile-nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
    else a.classList.remove("active");
  });
}

function initMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  const closeBtn = document.querySelector(".mobile-close");

  if (!toggle || !drawer || !closeBtn) return;

  const openMenu = () => {
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add("open"));
    document.body.classList.add("no-scroll");
    toggle.setAttribute("aria-expanded", "true");
  };

  const closeMenu = () => {
    drawer.classList.remove("open");
    document.body.classList.remove("no-scroll");
    toggle.setAttribute("aria-expanded", "false");
    setTimeout(() => (drawer.hidden = true), 220);
  };

  toggle.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", closeMenu);

  // click ra ngoài panel để đóng
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeMenu();
  });

  // ESC để đóng
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) closeMenu();
  });

  // bấm link là đóng
  drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
}

function loadHTML(id, file) {
  return fetch(file)
    .then(res => res.text())
    .then(html => {
      document.getElementById(id).innerHTML = html;

      // Sau khi header được load -> gắn event menu + active link
      if (id === "header") {
        initMobileMenu();
        setActiveNavLinks();
      }
    });
}

loadHTML("header", "./partials/header.html");
loadHTML("footer", "./partials/footer.html");



/*
function loadHTML(id, file) {
  fetch(file)
    .then(res => res.text())
    .then(html => {
      document.getElementById(id).innerHTML = html;
    });
}

loadHTML("header", "./partials/header.html");
loadHTML("footer", "./partials/footer.html");

*/

/*
fetch("partials/header.html")
  .then(res => res.text())
  .then(data => document.getElementById("header").innerHTML = data);

fetch("partials/footer.html")
  .then(res => res.text())
  .then(data => document.getElementById("footer").innerHTML = data);
*/
