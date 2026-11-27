/* ============================================================
   Data Science Portfolio — script.js
   Smooth scroll, nav toggle, project/skill rendering,
   stat counters, contact form validation
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Data ---------- */
  const projects = [
    {
      title: "Customer Churn Prediction",
      description:
        "Built a gradient boosting model to predict customer churn for a telecom dataset, achieving 0.87 AUC with feature importance analysis.",
      link: "https://github.com/",
      tags: ["Python", "scikit-learn", "XGBoost"],
      icon: "📊",
    },
    {
      title: "House Price Regression",
      description:
        "Explored and modeled the Ames housing dataset using regularized linear regression and random forests, with full EDA and feature engineering.",
      link: "https://github.com/",
      tags: ["Pandas", "Matplotlib", "Regression"],
      icon: "🏠",
    },
    {
      title: "Sentiment Analysis of Tweets",
      description:
        "Classified Twitter sentiment using TF-IDF and logistic regression, comparing performance against a fine-tuned transformer baseline.",
      link: "https://github.com/",
      tags: ["NLP", "NLTK", "Transformers"],
      icon: "💬",
    },
    {
      title: "Interactive Data Dashboard",
      description:
        "Designed a responsive dashboard visualizing sales KPIs with interactive charts, filters, and drill-downs for business stakeholders.",
      link: "https://github.com/",
      tags: ["JavaScript", "D3.js", "SQL"],
      icon: "📈",
    },
    {
      title: "Image Classification with CNNs",
      description:
        "Trained a convolutional neural network on the CIFAR-10 dataset, applying data augmentation and transfer learning to improve accuracy.",
      link: "https://github.com/",
      tags: ["TensorFlow", "Keras", "CNN"],
      icon: "🖼️",
    },
    {
      title: "A/B Testing Analysis",
      description:
        "Designed and analyzed an A/B experiment for a web feature, using hypothesis testing and confidence intervals to guide a product decision.",
      link: "https://github.com/",
      tags: ["Statistics", "SciPy", "Hypothesis Testing"],
      icon: "🧪",
    },
  ];

  const skills = [
    { name: "Python", level: 90, icon: "🐍" },
    { name: "SQL", level: 80, icon: "🗄️" },
    { name: "Pandas / NumPy", level: 85, icon: "📐" },
    { name: "Machine Learning", level: 82, icon: "🤖" },
    { name: "Data Visualization", level: 78, icon: "📊" },
    { name: "Statistics", level: 75, icon: "📈" },
    { name: "Deep Learning", level: 70, icon: "🧠" },
    { name: "R", level: 65, icon: "📉" },
  ];

  /* ---------- Render projects ---------- */
  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    grid.innerHTML = projects
      .map(
        (p) => `
        <article class="project-card">
          <div class="project-icon" aria-hidden="true">${p.icon}</div>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="project-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <a class="project-link" href="${p.link}" target="_blank" rel="noopener">
            View Project →
          </a>
        </article>`
      )
      .join("");
  }

  /* ---------- Render skills ---------- */
  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    grid.innerHTML = skills
      .map(
        (s) => `
        <div class="skill-card">
          <div class="skill-icon" aria-hidden="true">${s.icon}</div>
          <h3>${s.name}</h3>
          <div class="skill-bar" role="progressbar" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${s.name} proficiency">
            <div class="skill-bar-fill" data-level="${s.level}"></div>
          </div>
        </div>`
      )
      .join("");

    // Animate skill bars when scrolled into view
    const bars = document.querySelectorAll(".skill-bar-fill");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.level + "%";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    bars.forEach((bar) => observer.observe(bar));
  }

  /* ---------- Animated stat counters ---------- */
  function animateCounters() {
    const counters = document.querySelectorAll(".stat-value[data-count]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const duration = 1200;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = Math.floor(progress * target);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target;
          }
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => observer.observe(c));
  }

  /* ---------- Mobile nav toggle ---------- */
  function initNav() {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a link is clicked
    links.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  function initActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navAnchors = document.querySelectorAll(".nav-links a");
    if (!sections.length || !navAnchors.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navAnchors.forEach((a) => {
              a.classList.toggle(
                "active",
                a.getAttribute("href") === "#" + entry.target.id
              );
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- Contact form validation ---------- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const status = document.getElementById("formStatus");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(field, message) {
      const input = form.elements[field];
      const errorEl = form.querySelector(`[data-error-for="${field}"]`);
      if (input) input.classList.toggle("invalid", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
    }

    function validateField(field) {
      const input = form.elements[field];
      if (!input) return true;
      const value = input.value.trim();

      if (!value) {
        setError(field, "This field is required.");
        return false;
      }
      if (field === "email" && !emailRe.test(value)) {
        setError(field, "Please enter a valid email address.");
        return false;
      }
      setError(field, "");
      return true;
    }

    // Live validation on blur
    ["name", "email", "message"].forEach((field) => {
      const input = form.elements[field];
      if (input) input.addEventListener("blur", () => validateField(field));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const valid = ["name", "email", "message"].map(validateField);
      const allValid = valid.every(Boolean);

      if (!allValid) {
        status.textContent = "Please fix the errors above.";
        status.className = "form-status error";
        return;
      }

      // Simulate submission
      status.textContent = "Thanks! Your message has been sent.";
      status.className = "form-status success";
      form.reset();
      ["name", "email", "message"].forEach((f) => setError(f, ""));

      setTimeout(() => {
        status.textContent = "";
        status.className = "form-status";
      }, 5000);
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    renderSkills();
    animateCounters();
    initNav();
    initActiveNav();
    initContactForm();
    initYear();
  });
})();
