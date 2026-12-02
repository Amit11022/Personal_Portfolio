/**
 * Renders portfolio content from PORTFOLIO_DATA and handles interactions.
 */
(function () {
  const data = window.PORTFOLIO_DATA || PORTFOLIO_DATA;
  let activeCategory = "All";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderProfile() {
    document.title = data.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", data.meta.description);

    const { profile } = data;
    document.getElementById("nav-monogram").textContent = profile.monogram;
    document.getElementById("nav-name").textContent = profile.fullName;
    document.getElementById("hero-availability").textContent = profile.availability;
    document.getElementById("hero-name").textContent = profile.fullName;
    document.getElementById("hero-role").textContent = profile.role;
    document.getElementById("hero-tagline").textContent = profile.tagline;
    document.getElementById("footer-year").textContent = new Date().getFullYear();
    document.getElementById("footer-copy").innerHTML =
      `© <span id="footer-year">${new Date().getFullYear()}</span> ${escapeHtml(profile.fullName)}. Crafted with care.`;

    const resumeLink = document.getElementById("resume-link");
    if (!profile.resumeUrl || profile.resumeUrl === "#") {
      resumeLink.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Resume link can be added once you share your CV.");
      });
    } else {
      resumeLink.href = profile.resumeUrl;
    }

    const avatarFrame = document.getElementById("avatar-frame");
    if (profile.avatarUrl) {
      avatarFrame.innerHTML = `<img src="${escapeHtml(profile.avatarUrl)}" alt="${escapeHtml(profile.fullName)}" />`;
    } else {
      document.getElementById("hero-monogram").textContent = profile.monogram;
    }

    const highlightsEl = document.getElementById("hero-highlights");
    highlightsEl.innerHTML = profile.highlights
      .map(
        (item) => `
          <div class="meta-row">
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </div>
        `
      )
      .join("");

    const aboutCopyEl = document.getElementById("about-copy");
    aboutCopyEl.innerHTML = profile.about
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join("");

    const snapshotEl = document.getElementById("about-snapshot");
    snapshotEl.innerHTML = [
      { label: "Location", value: profile.location },
      { label: "Status", value: profile.availability },
      { label: "Primary Role", value: profile.role }
    ]
      .map(
        (item) => `
          <li>
            <span class="mono-label">${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
          </li>
        `
      )
      .join("");
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    grid.innerHTML = data.skills
      .map(
        (group) => `
          <article class="skill-card">
            <h3>${escapeHtml(group.category)}</h3>
            <div class="tag-list">
              ${group.items.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderProjectFilters() {
    const filterBar = document.getElementById("project-filters");
    const categories = ["All", ...new Set(data.projects.map((p) => p.category))];

    filterBar.innerHTML = categories
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-btn ${cat === activeCategory ? "active" : ""}"
            data-category="${escapeHtml(cat)}"
            role="tab"
            aria-selected="${cat === activeCategory}"
          >
            ${escapeHtml(cat)}
          </button>
        `
      )
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const filtered =
      activeCategory === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    grid.innerHTML = filtered
      .map(
        (project) => `
          <article class="project-card">
            <div class="project-banner" data-accent="${escapeHtml(project.accent || "indigo")}">
              <span class="tag">${escapeHtml(project.category)}</span>
              <span class="mono-label">${escapeHtml(project.year)}</span>
            </div>
            <div class="project-body">
              <h3>${escapeHtml(project.title)}</h3>
              <p>${escapeHtml(project.description)}</p>
              <div class="tag-list">
                ${project.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="project-links">
                ${
                  project.liveUrl && project.liveUrl !== "#"
                    ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
                    : ""
                }
                ${
                  project.repoUrl && project.repoUrl !== "#"
                    ? `<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderExperience() {
    const timeline = document.getElementById("experience-timeline");
    timeline.innerHTML = data.experience
      .map(
        (item) => `
          <article class="timeline-item">
            <div class="timeline-top">
              <h3>${escapeHtml(item.role)}</h3>
              <span class="mono-label">${escapeHtml(item.period)}</span>
            </div>
            <p class="timeline-org">${escapeHtml(item.organization)}</p>
            <p class="timeline-summary">${escapeHtml(item.summary)}</p>
            <ul class="timeline-bullets">
              ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </article>
        `
      )
      .join("");
  }

  function renderContact() {
    const { contact } = data;
    document.getElementById("contact-heading").textContent = contact.heading;
    document.getElementById("contact-subtext").textContent = contact.subtext;
    document.getElementById("contact-email-display").textContent = contact.email;

    const socialsEl = document.getElementById("social-links");
    socialsEl.innerHTML = contact.socials
      .map(
        (s) => `
          <a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(s.label)} ↗
          </a>
        `
      )
      .join("");

    document.getElementById("copy-email-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(contact.email);
        showToast("Email copied to clipboard.");
      } catch {
        showToast(`Email: ${contact.email}`);
      }
    });

    document.getElementById("contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
    });
  }

  function setupTheme() {
    const root = document.documentElement;
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      showToast(`Switched to ${next} mode.`);
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const links = document.getElementById("nav-links");

    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupRevealAnimations() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  renderProfile();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderExperience();
  renderContact();
  setupTheme();
  setupMobileMenu();
  setupRevealAnimations();
})();
