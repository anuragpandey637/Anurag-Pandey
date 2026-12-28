/**
 * Anurag Pandey — V4 Obsidian Atelier Client Script
 * Lean, zero-bloat vanilla ES module:
 * Theme toggle, adaptive navbar, scroll progress, 3D portrait card, scroll reveal,
 * project briefs, resume modal, verified stats (donut ring), and email draft form.
 */

const PROJECTS = {
  "llm-gateway": {
    eyebrow: "01 / LLM Infrastructure",
    title: "LLM Inference Gateway & Prompt Router (QChat)",
    summary:
      "Built an LLM Inference Gateway and Prompt Router with FastAPI for request routing, caching, and monitoring using Python and Hugging Face Transformers, deployed on Vercel.",
    pipeline: [
      "Incoming Prompt",
      "Complexity Router",
      "Request Cache",
      "Model Dispatch",
      "Gateway Monitoring"
    ],
    problem:
      "Sending every prompt blindly to a heavy model wastes inference compute and makes monitoring across heterogeneous backends harder to manage.",
    tradeoff:
      "Centralized FastAPI routing logic, request caching, and monitoring controls in one proxy layer paired with an interactive Playground UI.",
    highlights: [
      "Developed with Python, FastAPI, and Hugging Face Transformers.",
      "Live QChat 3.1 interface (qchat-eta.vercel.app) with Auto-Route smart routing, SSE streaming, automatic failover, and Developer Workbench.",
      "Supports Google Gemini, Groq, OpenRouter, Hugging Face, and local models with Guest/Demo mode."
    ],
    repoUrl: "https://github.com/Anurag637/QChat",
    cloneUrl: "https://github.com/Anurag637/QChat.git",
    demoUrl: "https://qchat-eta.vercel.app/"
  },
  "solver-standalone": {
    eyebrow: "02 / Microservice API",
    title: "Solver-Standalone — Vision & OCR API",
    summary:
      "Cloud-hosted asynchronous visual screen solver microservice built with FastAPI and Python, separating screen capture preprocessing and OCR extraction from upstream multimodal reasoning.",
    pipeline: [
      "Screen Capture Input",
      "FastAPI Async Router",
      "OCR Preprocessing",
      "Multimodal Reasoning",
      "JSON Response"
    ],
    problem:
      "Coupling image preprocessing, OCR text parsing, and model inference inside one blocking handler makes debugging and worker scaling brittle.",
    tradeoff:
      "Separated non-blocking FastAPI preprocessing from upstream model calls under Uvicorn ASGI behind typed OpenAPI contracts and CORS rules.",
    highlights: [
      "Deployed live on Render Cloud via Uvicorn ASGI.",
      "Interactive OpenAPI / Swagger endpoints with CORS support.",
      "Cleanly isolates preprocessing stages from upstream inference."
    ],
    repoUrl: "https://github.com/Anurag637/Solver-Standalone",
    cloneUrl: "https://github.com/Anurag637/Solver-Standalone.git",
    demoUrl: "https://screensolver-api.onrender.com/"
  },
  "deepfake-detection": {
    eyebrow: "03 / Computer Vision",
    title: "Deepfake Detection System (DFDC & FaceForensics++)",
    summary:
      "CNN-based deepfake detection system built using Python, Deep Learning, OpenCV, TensorFlow, FastAPI, and Streamlit across the DFDC and FaceForensics++ datasets.",
    pipeline: [
      "DFDC / FF++ Datasets",
      "OpenCV Face Alignment",
      "TensorFlow CNN",
      "FastAPI Endpoint",
      "Streamlit Inspector"
    ],
    problem:
      "Unaligned video frames and background compression noise obscure facial manipulation artifacts when classifying raw full frames.",
    tradeoff:
      "Paired OpenCV frame extraction and face-region preprocessing with a TensorFlow CNN classifier, served through both FastAPI and Streamlit.",
    highlights: [
      "Developed and evaluated on DFDC and FaceForensics++ datasets.",
      "Uses OpenCV preprocessing with a TensorFlow CNN architecture.",
      "Exposed via both a FastAPI route and interactive Streamlit app."
    ],
    repoUrl: "https://github.com/Anurag637/Deepfake-Detection",
    cloneUrl: "https://github.com/Anurag637/Deepfake-Detection.git",
    demoUrl: null
  },
  "resume-ranking": {
    eyebrow: "04 / Microsoft & SAP TechSaksham",
    title: "Resume Screening & Ranking System",
    summary:
      "NLP-based Resume Screening and Ranking System developed during the Edunet Foundation TechSaksham internship (in collaboration with Microsoft & SAP) using Python, NLP, and Scikit-learn.",
    pipeline: [
      "Resume Input",
      "Text Preprocessing",
      "NLP Vectorization",
      "Scikit-learn Ranking",
      "Evaluation"
    ],
    problem:
      "Manual screening across large resume batches is slow and inconsistent when matching candidate profiles to job descriptions.",
    tradeoff:
      "Implemented structured preprocessing, feature extraction, and Scikit-learn ranking with evaluation workflows and deployment.",
    highlights: [
      "Built during the Edunet Foundation AI Internship (Microsoft & SAP TechSaksham).",
      "Covered data preprocessing, model evaluation, and deployment.",
      "Engineered using Python, NLP, and Scikit-learn."
    ],
    repoUrl: "https://github.com/Anurag637/Resume-Ranking",
    cloneUrl: "https://github.com/Anurag637/Resume-Ranking.git",
    demoUrl: null
  },
  "spam-classification": {
    eyebrow: "05 / C-DAC Data Science Internship",
    title: "Spam Email Classification System",
    summary:
      "End-to-end NLP classification pipeline built during C-DAC Noida internship using tokenization and TF-IDF vectorization, evaluating Logistic Regression and SVM models in a live Streamlit web app.",
    pipeline: [
      "Email Text",
      "Tokenization",
      "TF-IDF Vectorizer",
      "LogReg / SVM Evaluation",
      "Streamlit App"
    ],
    problem:
      "Raw message text needs normalized numerical representation and comparative classifier evaluation to separate spam cleanly from legitimate email.",
    tradeoff:
      "Combined NLP tokenization with TF-IDF features and compared Logistic Regression against Support Vector Machines before deploying via Streamlit.",
    comparison: [
      { variant: "Logistic Regression", features: "Tokenization + TF-IDF", role: "Evaluated probabilistic baseline" },
      { variant: "Support Vector Machine (SVM)", features: "Tokenization + TF-IDF", role: "Evaluated margin classifier" }
    ],
    highlights: [
      "Built during Data Science Internship at C-DAC Noida (June–July 2024).",
      "Compared Logistic Regression and SVM over TF-IDF text features.",
      "Shipped as an interactive live Streamlit web application."
    ],
    repoUrl: "https://github.com/Anurag637",
    cloneUrl: null,
    demoUrl: null
  }
};

function showToast(text) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const pill = document.createElement("div");
  pill.className = "toast-pill";
  pill.textContent = text;
  region.appendChild(pill);
  setTimeout(() => pill.remove(), 2400);
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle-btn");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!btn || !meta) return;

  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const getRendered = () =>
    meta.content === "dark" || meta.content === "light"
      ? meta.content
      : mq.matches
        ? "dark"
        : "light";

  btn.addEventListener("click", () => {
    const target = getRendered() === "dark" ? "light" : "dark";
    const matchesSystem = (target === "dark") === mq.matches;
    try {
      if (matchesSystem) {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", target);
        meta.content = target;
      }
    } catch {
      meta.content = target;
    }
    showToast(`${target === "dark" ? "Dark" : "Light"} theme`);
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      meta.content = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
    }
  });
}

function initAdaptiveNavbar() {
  const header = document.getElementById("site-header");
  const inner = document.getElementById("header-inner");
  const menu = document.getElementById("site-menu");
  if (!header || !inner || !menu) return;

  let lastCollapsedW = 0;

  function measure() {
    const wasOpen = !header.classList.contains("is-wide") && menu.matches(":popover-open");
    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");
    const fits = inner.scrollWidth <= inner.clientWidth + 1;

    if (fits) {
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
      lastCollapsedW = 0;
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      lastCollapsedW = inner.clientWidth;
      if (wasOpen && typeof menu.showPopover === "function") {
        try { menu.showPopover(); } catch {}
      }
    }
    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  }

  if ("ResizeObserver" in window) {
    new ResizeObserver(() => {
      if (!header.classList.contains("is-wide") && inner.clientWidth <= lastCollapsedW) return;
      measure();
    }).observe(header);
  }
  measure();

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (!header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
        try { menu.hidePopover(); } catch {}
      }
    });
  });
}

function initScrollEffects() {
  const bar = document.getElementById("scroll-progress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    if (bar) bar.style.setProperty("--scroll-pct", pct.toFixed(1));
  };
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  // Active nav link scrollspy
  const links = [...document.querySelectorAll("#site-menu a")];
  const sections = [...document.querySelectorAll("main > section[id]")];
  if (links.length && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((l) => l.setAttribute("aria-current", l.getAttribute("href") === `#${id}` ? "true" : "false"));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // Progressive gentle scroll reveal (never leaves sections stuck invisible on fast scroll/anchor jump)
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = [...document.querySelectorAll(".reveal")];
  if (!reduce && targets.length && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-motion");
    const revealPassed = () => {
      const limit = window.innerHeight + 120;
      targets.forEach((el) => {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= limit) {
          el.classList.add("is-visible");
        }
      });
    };
    const rev = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            rev.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0.01 }
    );
    targets.forEach((el) => rev.observe(el));
    revealPassed();
    window.addEventListener("scroll", revealPassed, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealPassed, 80));
  } else {
    targets.forEach((el) => el.classList.add("is-visible"));
  }
}

function initPortrait3DCard() {
  const scene = document.getElementById("portrait-scene");
  const flip = document.getElementById("portrait-flip");
  const front = document.getElementById("portrait-front");
  const back = document.getElementById("portrait-back");
  const toBackBtn = document.getElementById("portrait-flip-to-back");
  const toFrontBtn = document.getElementById("portrait-flip-to-front");
  if (!scene || !flip || !front || !back) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const maxTilt = 11.5;

  let curX = 0;
  let curY = 0;
  let tgtX = 0;
  let tgtY = 0;
  let rafId = null;

  function setFlipped(next) {
    flip.dataset.flipped = String(next);
    front.setAttribute("aria-hidden", String(next));
    back.setAttribute("aria-hidden", String(!next));
    if (next) {
      front.setAttribute("inert", "");
      back.removeAttribute("inert");
    } else {
      back.setAttribute("inert", "");
      front.removeAttribute("inert");
    }
    toBackBtn?.setAttribute("aria-pressed", String(next));
    toFrontBtn?.setAttribute("aria-pressed", String(!next));
  }

  scene.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    if (e.target.closest("#portrait-flip-to-back")) {
      setFlipped(true);
      return;
    }
    if (e.target.closest("#portrait-flip-to-front")) {
      setFlipped(false);
      return;
    }
    setFlipped(flip.dataset.flipped !== "true");
  });

  if (reduce) return;

  function step() {
    curX += (tgtX - curX) * 0.14;
    curY += (tgtY - curY) * 0.14;
    scene.style.setProperty("--rx", `${curX.toFixed(2)}deg`);
    scene.style.setProperty("--ry", `${curY.toFixed(2)}deg`);
    scene.style.setProperty("--sx", `${(-curY * 1.15).toFixed(1)}px`);
    scene.style.setProperty("--sy", `${(14 + curX * 0.85).toFixed(1)}px`);
    if (Math.abs(tgtX - curX) > 0.03 || Math.abs(tgtY - curY) > 0.03) {
      rafId = requestAnimationFrame(step);
    } else {
      curX = tgtX;
      curY = tgtY;
      scene.style.setProperty("--rx", `${curX.toFixed(2)}deg`);
      scene.style.setProperty("--ry", `${curY.toFixed(2)}deg`);
      rafId = null;
    }
  }

  function kick() {
    if (rafId === null) rafId = requestAnimationFrame(step);
  }

  scene.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = scene.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    tgtY = (px - 0.5) * 2 * maxTilt;
    tgtX = (0.5 - py) * 2 * maxTilt;
    scene.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    scene.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    kick();
  });

  scene.addEventListener("pointerleave", () => {
    tgtX = 0;
    tgtY = 0;
    scene.style.setProperty("--gx", "50%");
    scene.style.setProperty("--gy", "32%");
    kick();
  });
}

function attachDialogLightDismiss(dialog) {
  if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const inside = r.top <= e.clientY && e.clientY <= r.bottom && r.left <= e.clientX && e.clientX <= r.right;
    if (!inside) dialog.close();
  });
}

function initDialogs() {
  const csd = document.getElementById("case-study-dialog");
  const resumeDialog = document.getElementById("resume-dialog");
  attachDialogLightDismiss(csd);
  attachDialogLightDismiss(resumeDialog);

  function openProject(key) {
    const d = PROJECTS[key];
    if (!d || !csd) return;
    document.getElementById("csd-eyebrow").textContent = d.eyebrow;
    document.getElementById("csd-title").textContent = d.title;
    document.getElementById("csd-summary").textContent = d.summary;
    document.getElementById("csd-problem").textContent = `Problem: ${d.problem}`;
    document.getElementById("csd-tradeoff").textContent = `Approach: ${d.tradeoff}`;

    const pipeEl = document.getElementById("csd-pipeline");
    pipeEl.innerHTML = "";
    d.pipeline.forEach((step, idx) => {
      const li = document.createElement("li");
      const num = document.createElement("span");
      num.className = "pipe-idx";
      num.textContent = `0${idx + 1}`;
      const label = document.createElement("span");
      label.textContent = step;
      li.append(num, label);
      pipeEl.appendChild(li);
    });

    const cmpBlock = document.getElementById("csd-comparison-block");
    const cmpBody = document.getElementById("csd-comparison-body");
    cmpBody.innerHTML = "";
    if (d.comparison?.length) {
      cmpBlock.hidden = false;
      d.comparison.forEach((row) => {
        const tr = document.createElement("tr");
        [row.variant, row.features, row.role].forEach((val) => {
          const td = document.createElement("td");
          td.textContent = val;
          tr.appendChild(td);
        });
        cmpBody.appendChild(tr);
      });
    } else {
      cmpBlock.hidden = true;
    }

    const hlEl = document.getElementById("csd-highlights");
    hlEl.innerHTML = "";
    d.highlights.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      hlEl.appendChild(li);
    });

    const cloneBlock = document.getElementById("csd-clone-block");
    if (d.cloneUrl) {
      const cmd = `git clone ${d.cloneUrl}`;
      cloneBlock.hidden = false;
      document.getElementById("csd-clone-cmd").textContent = cmd;
      document.getElementById("csd-copy-clone-btn").onclick = () => {
        navigator.clipboard?.writeText(cmd).then(() => showToast("Clone command copied"));
      };
    } else {
      cloneBlock.hidden = true;
    }

    const linksEl = document.getElementById("csd-links");
    linksEl.innerHTML = "";
    if (d.demoUrl) {
      const a = document.createElement("a");
      a.href = d.demoUrl;
      a.target = "_blank";
      a.rel = "noreferrer";
      a.className = "btn btn-sm btn-primary";
      a.textContent = "Open Live App ↗";
      linksEl.appendChild(a);
    }
    const repoA = document.createElement("a");
    repoA.href = d.repoUrl;
    repoA.target = "_blank";
    repoA.rel = "noreferrer";
    repoA.className = "btn btn-sm btn-secondary";
    repoA.textContent = d.cloneUrl ? "View Repository ↗" : "GitHub Profile ↗";
    linksEl.appendChild(repoA);

    csd.showModal();
  }

  document.querySelectorAll(".open-case-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProject(btn.dataset.project));
  });
  document.getElementById("csd-close-btn")?.addEventListener("click", () => csd?.close());
  document.getElementById("csd-dismiss-btn")?.addEventListener("click", () => csd?.close());

  document.getElementById("open-resume-btn")?.addEventListener("click", () => resumeDialog?.showModal());
  document.getElementById("resume-close-btn")?.addEventListener("click", () => resumeDialog?.close());
  document.getElementById("print-resume-btn")?.addEventListener("click", () => window.print());
}

async function initVerifiedTelemetry() {
  try {
    const res = await fetch("stats.json", { cache: "no-store" });
    if (!res.ok) return;
    const stats = await res.json();

    if (stats.leetcode) {
      const { total, easy, medium, hard } = stats.leetcode;
      const set = (id, v) => {
        const el = document.getElementById(id);
        if (el && v !== undefined) el.textContent = String(v);
      };
      set("lc-total", total);
      set("lc-easy", easy);
      set("lc-med", medium);
      set("lc-hard", hard);
      set("hero-lc-count", String(total));
      set("pass-lc-count", String(total));

      if (total > 0) {
        const C = 2 * Math.PI * 46;
        const lEasy = (easy / total) * C;
        const lMed = (medium / total) * C;
        const lHard = (hard / total) * C;
        const dE = document.getElementById("donut-easy");
        const dM = document.getElementById("donut-med");
        const dH = document.getElementById("donut-hard");
        if (dE) {
          dE.setAttribute("stroke-dasharray", `${lEasy.toFixed(1)} ${C.toFixed(1)}`);
          dE.setAttribute("stroke-dashoffset", "0");
        }
        if (dM) {
          dM.setAttribute("stroke-dasharray", `${lMed.toFixed(1)} ${C.toFixed(1)}`);
          dM.setAttribute("stroke-dashoffset", `-${lEasy.toFixed(1)}`);
        }
        if (dH) {
          dH.setAttribute("stroke-dasharray", `${lHard.toFixed(1)} ${C.toFixed(1)}`);
          dH.setAttribute("stroke-dashoffset", `-${(lEasy + lMed).toFixed(1)}`);
        }
      }
    }

    if (stats.github?.public_repos) {
      const count = String(stats.github.public_repos);
      const ghEl = document.getElementById("gh-total");
      const heroGh = document.getElementById("hero-gh-count");
      const passGh = document.getElementById("pass-gh-count");
      if (ghEl) ghEl.textContent = count;
      if (heroGh) heroGh.textContent = count;
      if (passGh) passGh.textContent = count;
    }
  } catch {}
}

function initContactForm() {
  const email = "anurag637@zohomail.in";
  [
    document.getElementById("hero-copy-email-btn"),
    document.getElementById("contact-copy-email-btn")
  ].forEach((btn) => {
    btn?.addEventListener("click", () => {
      navigator.clipboard?.writeText(email).then(() => showToast(`Copied ${email}`));
    });
  });

  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const buildPayload = () => ({
    name: document.getElementById("contact-name")?.value.trim() || "",
    emailAddr: document.getElementById("contact-email")?.value.trim() || "",
    subject: document.getElementById("contact-subject")?.value.trim() || "Portfolio Inquiry",
    msg: document.getElementById("contact-message")?.value.trim() || ""
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const { name, emailAddr, subject, msg } = buildPayload();
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${emailAddr})\n\n${msg}`)}`;
    if (feedback) feedback.textContent = "Opened your default email client with this draft.";
  });

  document.getElementById("contact-copy-draft-btn")?.addEventListener("click", () => {
    const { name, emailAddr, subject, msg } = buildPayload();
    const draft = `To: ${email}\nSubject: ${subject}\nFrom: ${name} <${emailAddr}>\n\n${msg}`;
    navigator.clipboard?.writeText(draft).then(() => showToast("Message draft copied"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initAdaptiveNavbar();
  initScrollEffects();
  initPortrait3DCard();
  initDialogs();
  initVerifiedTelemetry();
  initContactForm();
});
