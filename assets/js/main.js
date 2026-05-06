const siteHeader = document.querySelector("[data-site-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navMenu = document.querySelector("[data-nav-menu]");
const sectionLinks = document.querySelectorAll("[data-section-link]");

if (siteHeader) {
  const updateHeader = () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 18);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

if (menuButton && navMenu) {
  const setMenuState = (open) => {
    menuButton.classList.toggle("active", open);
    menuButton.setAttribute("aria-expanded", String(open));
    navMenu.classList.toggle("open", open);
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target) && !menuButton.contains(event.target)) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      setMenuState(false);
    }
  });
}

const scrollToSection = (targetId) => {
  const target = document.querySelector(targetId);
  if (!target) return;

  const headerOffset = siteHeader ? siteHeader.offsetHeight : 0;
  const top =
    target.getBoundingClientRect().top + window.scrollY - headerOffset + 1;
  window.scrollTo({ top, behavior: "smooth" });
};

sectionLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) return;
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    scrollToSection(targetId);
    if (menuButton && navMenu) {
      menuButton.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("open");
    }
  });
});

const sectionIds = [
  "#home",
  "#about",
  "#services",
  "#projects",
  "#team",
  "#partners",
  "#contact",
];
const navAnchors = [
  ...document.querySelectorAll(".nav-menu a[data-section-link]"),
];

if ("IntersectionObserver" in window && navAnchors.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navAnchors.forEach((anchor) => {
          anchor.classList.toggle(
            "is-active",
            anchor.getAttribute("href") === activeId,
          );
        });
      });
    },
    {
      threshold: 0.45,
      rootMargin: "-15% 0px -40% 0px",
    },
  );

  sectionIds.forEach((id) => {
    const section = document.querySelector(id);
    if (section) {
      sectionObserver.observe(section);
    }
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealItems.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll("[data-mailto-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = form.querySelector("[data-form-status]");
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(
      `Website enquiry from ${name || "AIE website visitor"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Service interest: ${service}`,
        "",
        "Project details:",
        message,
      ].join("\n"),
    );

    if (status) {
      status.textContent =
        "Opening your email app so you can send this enquiry to AIE.";
    }

    window.location.href = `mailto:info@aie.ng?subject=${subject}&body=${body}`;
  });
});

document.querySelectorAll("[data-current-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});
