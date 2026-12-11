document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('[id^="myDIV"]').forEach((panel) => {
    panel.classList.add("answer-panel");
    panel.style.display = "block";
    panel.style.maxHeight = "0px";
  });

  document.querySelectorAll("button[onclick^='myFunction']").forEach((button) => {
    const match = button.getAttribute("onclick").match(/myFunction(\d*)/);
    if (!match) return;
    const panel = document.getElementById(`myDIV${match[1]}`);
    if (!panel) return;
    button.removeAttribute("onclick");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", panel.id);
    button.addEventListener("click", () => {
      const willOpen = !panel.classList.contains("is-open");

      if (willOpen) {
        document.querySelectorAll(".answer-panel.is-open").forEach((openPanel) => {
          if (openPanel === panel) return;
          openPanel.classList.remove("is-open");
          openPanel.style.maxHeight = "0px";
          document
            .querySelector(`[aria-controls="${openPanel.id}"]`)
            ?.setAttribute("aria-expanded", "false");
        });
      }

      panel.classList.toggle("is-open", willOpen);

      if (willOpen) {
        /*
         * The panel's vertical padding is animated from zero. Measuring only
         * scrollHeight at the start of that animation can therefore leave the
         * finished panel too short and clip its final lines. The small buffer
         * gives the padding and border room while the element still settles
         * at its natural content height.
         */
        panel.style.maxHeight = `${panel.scrollHeight + 64}px`;
      } else {
        panel.style.maxHeight = "0px";
      }

      button.setAttribute("aria-expanded", String(willOpen));
    });
  });

  window.addEventListener("resize", () => {
    document.querySelectorAll(".answer-panel.is-open").forEach((panel) => {
      panel.style.maxHeight = `${panel.scrollHeight + 64}px`;
    });
  });

  document.querySelectorAll(".dropdown-arrow").forEach((trigger) => {
    trigger.setAttribute("aria-expanded", "false");
    trigger.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 1024px)").matches) {
        event.preventDefault();
        const parent = trigger.parentElement;
        const willOpen = !parent.classList.contains("submenu-open");
        parent.closest("ul").querySelectorAll(".submenu-open").forEach((item) => {
          item.classList.remove("submenu-open");
          item.querySelector(":scope > .dropdown-arrow")?.setAttribute("aria-expanded", "false");
        });
        parent.classList.toggle("submenu-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".submenu-open").forEach((item) => item.classList.remove("submenu-open"));
    document.querySelectorAll(".dropdown-arrow").forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
  });

  // Mobile uses the supplied WOW and Animate.css pair; desktop stays unchanged.
  if (typeof window.WOW === "function" && window.matchMedia("(max-width: 760px) and (prefers-reduced-motion: no-preference)").matches) {
    const headings = document.querySelectorAll(".faq-item.wow > h3");
    if (headings.length) {
      headings.forEach((heading) => {
        heading.parentElement.classList.remove("wow", "fadeInLeftBig");
        heading.classList.add("faq-wow", "fadeInLeftBig");
      });
      new window.WOW({
        boxClass: "faq-wow",
        animateClass: "animated",
        offset: 16,
        mobile: true,
        live: false
      }).init();
    }
  }

  const animated = document.querySelectorAll(".wow");
  animated.forEach((element) => element.classList.add("reveal-ready"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  animated.forEach((element) => observer.observe(element));

  const scrollUp = document.getElementById("scrollup");
  const donateCta = document.querySelector(".floating-donate-cta");
  const donateCtaScrollTrigger = 3400;
  const updateFloatingActions = () => {
    scrollUp.classList.toggle("is-visible", window.scrollY > 100);
    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    const showDonate = window.matchMedia("(max-width: 860px)").matches && scrollPosition > donateCtaScrollTrigger;
    if (donateCta) {
      donateCta.classList.toggle("is-visible", showDonate);
      donateCta.setAttribute("aria-hidden", String(!showDonate));
      donateCta.tabIndex = showDonate ? 0 : -1;
    }
  };
  window.addEventListener("scroll", updateFloatingActions, { passive: true });
  window.addEventListener("resize", updateFloatingActions);
  updateFloatingActions();
  scrollUp.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

function updatemenu() {}
