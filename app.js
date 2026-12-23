(function () {
  const pages = document.querySelectorAll(".page");
  const triggers = document.querySelectorAll("[data-page]");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const topnav = document.querySelector(".topnav");
  let current = "home";
  let animating = false;

  function showPage(id) {
    if (id === current || animating) return;
    animating = true;

    const oldPage = document.getElementById("page-" + current);
    const newPage = document.getElementById("page-" + id);
    if (!newPage) { animating = false; return; }

    // Update nav
    document.querySelectorAll(".pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.page === id);
    });

    // Leave animation
    if (oldPage) {
      oldPage.classList.add("leaving");
      oldPage.classList.remove("active");
    }

    // After leave, enter new page
    setTimeout(() => {
      if (oldPage) {
        oldPage.classList.remove("leaving");
        oldPage.style.display = "none";
      }

      newPage.style.display = "block";
      // force reflow
      void newPage.offsetWidth;
      newPage.classList.add("active");

      window.scrollTo({ top: 0, behavior: "smooth" });
      current = id;
      animating = false;
      mobileMenu.classList.remove("open");
    }, 280);
  }

  triggers.forEach((el) => {
    el.addEventListener("click", (e) => {
      const page = el.dataset.page;
      if (page) {
        e.preventDefault();
        showPage(page);
        history.replaceState(null, "", "#/" + page);
      }
    });
  });

  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (
      mobileMenu.classList.contains("open") &&
      !mobileMenu.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      mobileMenu.classList.remove("open");
    }
  });

  // Sticky nav shadow
  window.addEventListener("scroll", () => {
    topnav.classList.toggle("scrolled", window.scrollY > 10);
  });

  // Initial
  const hash = (window.location.hash || "").replace("#/", "") || "home";
  const valid = ["home", "projects", "summary", "thanks"];
  const start = valid.includes(hash) ? hash : "home";
  current = start;
  pages.forEach((p) => {
    p.classList.remove("active");
    p.style.display = "none";
  });
  const first = document.getElementById("page-" + start);
  if (first) {
    first.style.display = "block";
    void first.offsetWidth;
    first.classList.add("active");
  }
  document.querySelectorAll(".pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.page === start);
  });
})();
