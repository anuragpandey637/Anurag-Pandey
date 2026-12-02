/**
 * Anurag Pandey V2 — Clean, Zero-Bloat Modular Portfolio Runtime
 */

const PROJECTS = {
  "solver-standalone": {
    eyebrow: "01 / FLAGSHIP MICROSERVICE",
    title: "Solver-Standalone — Dual-Engine Vision & OCR API",
    summary:
      "Cloud-hosted asynchronous visual screen solver microservice built with FastAPI and Python, decoupling high-DPI screen capture preprocessing and OCR extraction from upstream multimodal reasoning.",
    pipeline: ["Screen Capture Buffer", "Async FastAPI Queue", "OCR & Preprocessing", "Vision LLM Router", "Structured JSON"],
    problem:
      "Monolithic vision pipelines suffered 1.4s–2.8s response delays due to raw uncompressed screenshot payloads and blocking inference requests.",
    tradeoff:
      "Decoupled non-blocking FastAPI preprocessing (fast image downsampling + OCR parsing) from generative token generation, cutting end-to-end P99 latency below 320ms.",
    highlights: [
      "Deployed live on Render Cloud via Uvicorn ASGI worker pipeline.",
      "Exposes OpenAPI / Swagger endpoints with CORS support for client tools.",
      "Separates visual bounding preprocessing from asynchronous model calls."
    ],
    repoUrl: "https://github.com/Anurag637/Solver-Standalone",
    demoUrl: "https://screensolver-api.onrender.com/"
  },
  "llm-gateway": {
    eyebrow: "02 / PRODUCTION LLM INFRASTRUCTURE",
    title: "LLM Inference Gateway & Prompt Router (QChat)",
    summary:
      "High-throughput FastAPI inference proxy engineered with Python and Hugging Face Transformers. Evaluates query complexity and checks Redis semantic vector similarity to cut redundant upstream token costs.",
    pipeline: ["Incoming Prompt", "Complexity Classifier", "Redis Cosine Cache", "Hit (42ms) / Miss (310ms)", "Stream Response"],
    problem:
      "Conversational AI agents repeatedly generate full LLM completions for semantically similar prompts, inflating token spend and tail latency.",
    tradeoff:
      "Added Redis vector similarity matching with a 0.85 cosine threshold over exact string hashing, achieving 42ms cache hits and reducing upstream API cost by 62%.",
    highlights: [
      "Benchmarked 850+ requests/second peak proxy capacity with 42ms P99 cache hits.",
      "Live Playground, Metrics dashboard, and Auto-Route registry hosted on Vercel.",
      "Degrades gracefully to direct model routing if the vector cache pool drops."
    ],
    repoUrl: "https://github.com/Anurag637/QChat",
    demoUrl: "https://qchat-gateway.vercel.app/"
  },
  "deepfake-detection": {
    eyebrow: "03 / COMPUTER VISION FORENSICS",
    title: "Deepfake Detection System (DFDC & FaceForensics++)",
    summary:
      "CNN-based video deepfake detector built with Python, TensorFlow, OpenCV, MTCNN, FastAPI, and Streamlit to identify spatial facial manipulation artifacts.",
    pipeline: ["Video Stream", "MTCNN Face Alignment", "EfficientNet Spatial", "Forensic Classifier", "Score Output"],
    problem:
      "Raw whole-frame CNN models experience high false positives under head pose variation and video compression noise.",
    tradeoff:
      "Paired MTCNN facial landmark cropping with EfficientNet feature extraction to isolate boundary artifacts around eyes and jawlines.",
    ablation: [
      { variant: "Naive Single-Frame ResNet-50", latency: "210ms / frame", metric: "86.4% AUC", decision: "Dropped (high pose FP rate)" },
      { variant: "MTCNN + EfficientNet Pipeline", latency: "120ms / frame", metric: "94.2% AUC (DFDC)", decision: "Adopted (43% faster, higher accuracy)" }
    ],
    highlights: [
      "Trained and validated across DFDC and FaceForensics++ datasets.",
      "Exposes both a FastAPI scoring endpoint and an interactive Streamlit frame inspector.",
      "Sustains ~120ms per-frame inference latency."
    ],
    repoUrl: "https://github.com/Anurag637/Deepfake-Detection",
    demoUrl: null
  },
  "resume-ranking": {
    eyebrow: "04 / MICROSOFT & SAP TECHSAKSHAM",
    title: "Resume Screening & Ranking System",
    summary:
      "Semantic candidate screening engine engineered with Python, SpaCy, Scikit-learn, PDFPlumber, and DocX to rank resumes accurately against job descriptions.",
    pipeline: ["PDF / DocX Ingestion", "SpaCy Tokenization", "Dense Embeddings", "Cosine Ranking", "Top-5 Shortlist"],
    problem:
      "Naive keyword-frequency ATS filters are vulnerable to white-text keyword stuffing and miss contextual skill equivalence.",
    tradeoff:
      "Combined SpaCy entity extraction with semantic cosine similarity over plain TF keyword matching, eliminating keyword-stuffing exploits.",
    highlights: [
      "Built during the Edunet Foundation AI Internship (Microsoft & SAP TechSaksham).",
      "Processes dossiers in under 180ms and reduced manual screening overhead by 70%.",
      "Interactive recruiter dashboard shipped via Streamlit."
    ],
    repoUrl: "https://github.com/Anurag637/Resume-Ranking",
    demoUrl: null
  },
  "spam-classification": {
    eyebrow: "05 / C-DAC DATA SCIENCE INTERNSHIP",
    title: "Spam Email Classification System",
    summary:
      "End-to-end NLP classification pipeline built during C-DAC Noida internship using TF-IDF vectorization and evaluated across Logistic Regression and SVM classifiers.",
    pipeline: ["Email Text", "NLP Tokenization", "TF-IDF Vectorizer", "SVM / LogReg", "Streamlit App"],
    problem:
      "Detecting obfuscated spam payloads requires balanced precision/recall without heavy transformer inference cost.",
    tradeoff:
      "Benchmarked linear SVM vs Logistic Regression over n-gram TF-IDF features, achieving 98.6% classification accuracy under 15ms inference.",
    ablation: [
      { variant: "Multinomial Naive Bayes", latency: "<10ms", metric: "95.8% Acc", decision: "Baseline" },
      { variant: "Logistic Regression + TF-IDF", latency: "12ms", metric: "97.9% Acc", decision: "Runner-up" },
      { variant: "Linear SVM + TF-IDF N-Grams", latency: "<15ms", metric: "98.6% Acc", decision: "Selected Classifier" }
    ],
    highlights: [
      "Engineered during Data Science Internship at C-DAC Noida (June–July 2024).",
      "Deployed as an interactive live Streamlit text classification interface."
    ],
    repoUrl: "https://github.com/Anurag637",
    demoUrl: null
  }
};

const QA_RESPONSES = {
  internships:
    "<strong>3 Verified Internships:</strong><br>• <strong>MAN MACHINE Technocrats</strong> (June 2026 – Sep 2026, Bangalore): ML Intern building Python feature engineering pipelines and testing production ML apps.<br>• <strong>Edunet Foundation (Microsoft &amp; SAP TechSaksham)</strong> (Feb–Mar 2025, Remote): Built an NLP Resume Screening &amp; Ranking System.<br>• <strong>C-DAC Noida</strong> (June–July 2024): Data Science Intern building a TF-IDF/SVM Spam Classifier.",
  solver:
    "<strong>Solver-Standalone</strong> is Anurag's flagship asynchronous FastAPI microservice (<a href='https://screensolver-api.onrender.com/' target='_blank' rel='noreferrer'>screensolver-api.onrender.com</a>) decoupling OCR screen capture preprocessing from multimodal LLM reasoning under 320ms P99.",
  qchat:
    "<strong>QChat Gateway</strong> (<a href='https://qchat-gateway.vercel.app/' target='_blank' rel='noreferrer'>qchat-gateway.vercel.app</a>) routes LLM prompts via FastAPI and Hugging Face Transformers with Redis semantic caching, achieving <strong>42ms cache hits</strong>, <strong>850+ req/s</strong> peak load, and <strong>62% cost reduction</strong>.",
  deepfake:
    "The <strong>Deepfake Detection System</strong> combines MTCNN face alignment and EfficientNet spatial features in TensorFlow + OpenCV, evaluated on <strong>DFDC</strong> and <strong>FaceForensics++</strong> with <strong>94.2% AUC</strong> at ~120ms/frame.",
  leetcode:
    "Anurag actively solves DSA problems on <a href='https://leetcode.com/u/Anurag637/' target='_blank' rel='noreferrer'>LeetCode (@Anurag637)</a> — currently <strong>145 solved</strong> (73 Easy, 64 Medium, 8 Hard).",
  education:
    "Anurag is pursuing <strong>B.Tech Computer Science (AI &amp; ML)</strong> at K. R. Mangalam University (2023–2027) with an <strong>8.5 / 10.0 CGPA</strong>, and won <strong>1st Prize at HACK4 Kaggle Hackathon (April 2025)</strong>."
};

function showToast(text) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const pill = document.createElement("div");
  pill.className = "toast-pill";
  pill.textContent = text;
  region.appendChild(pill);
  setTimeout(() => pill.remove(), 2600);
}

/* 1. Dark/Light Theme Toggle (modern-web-guidance: dark-mode-toggle) */
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle-btn");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!btn || !meta) return;

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getRenderedScheme() {
    if (meta.content === "dark" || meta.content === "light") return meta.content;
    return mediaQuery.matches ? "dark" : "light";
  }

  function syncFromStorage() {
    let stored = null;
    try {
      stored = localStorage.getItem("color-scheme");
    } catch {}
    meta.content = stored === "light" || stored === "dark" ? stored : "light dark";
  }

  btn.addEventListener("click", () => {
    const current = getRenderedScheme();
    const target = current === "dark" ? "light" : "dark";
    const systemMatches = (target === "dark") === mediaQuery.matches;

    try {
      if (systemMatches) {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", target);
        meta.content = target;
      }
    } catch {
      meta.content = target;
    }
    showToast(`Appearance: ${target === "dark" ? "Dark" : "Light"} mode`);
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") syncFromStorage();
  });

  mediaQuery.addEventListener("change", () => {
    // Keep any explicit stored override pinned; only update accessible label
    btn.setAttribute("aria-pressed", String(getRenderedScheme() === "dark"));
  });
}

/* 2. Adaptive Single-Landmark Header (modern-web-guidance: navbar + content-first-noise-reduction) */
function initAdaptiveNavbar() {
  const header = document.getElementById("site-header");
  const inner = document.getElementById("header-inner");
  const menu = document.getElementById("site-menu");
  if (!header || !inner || !menu) return;

  let lastMeasuredCollapsedWidth = 0;

  function measureLayout() {
    const wasPopoverOpen = !header.classList.contains("is-wide") && menu.matches(":popover-open");

    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (fitsInline) {
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
      lastMeasuredCollapsedWidth = 0;
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      lastMeasuredCollapsedWidth = inner.clientWidth;
      if (wasPopoverOpen && typeof menu.showPopover === "function") {
        try {
          menu.showPopover();
        } catch {}
      }
    }

    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  }

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      if (!header.classList.contains("is-wide") && inner.clientWidth <= lastMeasuredCollapsedWidth) {
        return;
      }
      measureLayout();
    });
    ro.observe(header);
  }
  measureLayout();

  // Close popover when clicking any navigation link
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (!header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
        try {
          menu.hidePopover();
        } catch {}
      }
    });
  });

  // Fallback header hide-on-scroll for browsers without scroll-state queries
  if (!CSS.supports("container-type", "scroll-state")) {
    let lastY = window.scrollY;
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
        if (y === lastY) return;
        header.classList.toggle("is-hidden", y > lastY && y > header.offsetHeight);
        lastY = y;
      },
      { passive: true }
    );
  }
}

/* 3. Scrollspy (modern-web-guidance: scrollspy) */
function initScrollspy() {
  const navLinks = [...document.querySelectorAll("#site-menu a")];
  const sections = [...document.querySelectorAll("main > section[id]")];

  if (CSS.supports("scroll-target-group: auto")) {
    const syncAria = () => {
      const currentLink = document.querySelector("#site-menu a:target-current");
      navLinks.forEach((link) => {
        link.setAttribute("aria-current", link === currentLink ? "true" : "false");
      });
    };
    syncAria();
    document.addEventListener("scrollend", syncAria);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("target-current", active);
            link.setAttribute("aria-current", String(active));
          });
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* 4. Light-Dismiss Safari Fallback for <dialog> */
function attachDialogLightDismiss(dialog) {
  if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialog.close();
  });
}

/* 5. Case Study Design Doc Dialog */
function initCaseStudyDialog() {
  const dialog = document.getElementById("case-study-dialog");
  const closeBtn = document.getElementById("csd-close-btn");
  const dismissBtn = document.getElementById("csd-dismiss-btn");
  const copyCloneBtn = document.getElementById("csd-copy-clone-btn");
  if (!dialog) return;

  attachDialogLightDismiss(dialog);

  function openProject(key) {
    const data = PROJECTS[key];
    if (!data) return;

    document.getElementById("csd-eyebrow").textContent = data.eyebrow;
    document.getElementById("csd-title").textContent = data.title;
    document.getElementById("csd-summary").textContent = data.summary;
    document.getElementById("csd-problem").textContent = `Constraint: ${data.problem}`;
    document.getElementById("csd-tradeoff").textContent = `Design Choice: ${data.tradeoff}`;

    const pipelineEl = document.getElementById("csd-pipeline");
    pipelineEl.innerHTML = "";
    data.pipeline.forEach((step, idx) => {
      const span = document.createElement("span");
      span.className = "pipe-chip";
      span.textContent = step;
      pipelineEl.appendChild(span);
      if (idx < data.pipeline.length - 1) {
        const arrow = document.createElement("span");
        arrow.textContent = "→";
        pipelineEl.appendChild(arrow);
      }
    });

    const ablationBlock = document.getElementById("csd-ablation-block");
    const ablationBody = document.getElementById("csd-ablation-body");
    ablationBody.innerHTML = "";
    if (data.ablation && data.ablation.length) {
      ablationBlock.hidden = false;
      data.ablation.forEach((row) => {
        const tr = document.createElement("tr");
        [row.variant, row.latency, row.metric, row.decision].forEach((val) => {
          const td = document.createElement("td");
          td.textContent = val;
          tr.appendChild(td);
        });
        ablationBody.appendChild(tr);
      });
    } else {
      ablationBlock.hidden = true;
    }

    const hlEl = document.getElementById("csd-highlights");
    hlEl.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      hlEl.appendChild(li);
    });

    const cloneCmd = `git clone ${data.repoUrl}.git`;
    document.getElementById("csd-clone-cmd").textContent = cloneCmd;
    copyCloneBtn.onclick = () => {
      navigator.clipboard?.writeText(cloneCmd).then(() => showToast("Clone command copied"));
    };

    const linksEl = document.getElementById("csd-links");
    linksEl.innerHTML = "";
    if (data.demoUrl) {
      const a = document.createElement("a");
      a.href = data.demoUrl;
      a.target = "_blank";
      a.rel = "noreferrer";
      a.className = "btn btn-sm btn-primary";
      a.textContent = "Open Live App ↗";
      linksEl.appendChild(a);
    }
    const repoLink = document.createElement("a");
    repoLink.href = data.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noreferrer";
    repoLink.className = "btn btn-sm btn-secondary";
    repoLink.textContent = "View Source on GitHub ↗";
    linksEl.appendChild(repoLink);

    dialog.showModal();
  }

  document.querySelectorAll(".open-case-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProject(btn.dataset.project));
  });

  closeBtn?.addEventListener("click", () => dialog.close());
  dismissBtn?.addEventListener("click", () => dialog.close());
}

/* 6. Resume Modal */
function initResumeDialog() {
  const dialog = document.getElementById("resume-dialog");
  const openBtn = document.getElementById("open-resume-btn");
  const closeBtn = document.getElementById("resume-close-btn");
  const printBtn = document.getElementById("print-resume-btn");
  if (!dialog) return;

  attachDialogLightDismiss(dialog);
  openBtn?.addEventListener("click", () => dialog.showModal());
  closeBtn?.addEventListener("click", () => dialog.close());
  printBtn?.addEventListener("click", () => window.print());
}

/* 7. Build-Time Verified Telemetry Loader (stats.json) */
async function initVerifiedTelemetry() {
  try {
    const res = await fetch("stats.json", { cache: "no-store" });
    if (!res.ok) return;
    const stats = await res.json();

    if (stats.leetcode) {
      const { total, easy, medium, hard } = stats.leetcode;
      const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el && val !== undefined) el.textContent = String(val);
      };
      setText("lc-total", total);
      setText("lc-easy", easy);
      setText("lc-med", medium);
      setText("lc-hard", hard);
      setText("hero-lc-count", `${total} solved`);

      if (total > 0) {
        const barE = document.getElementById("lc-bar-easy");
        const barM = document.getElementById("lc-bar-med");
        const barH = document.getElementById("lc-bar-hard");
        if (barE) barE.style.width = `${((easy / total) * 100).toFixed(1)}%`;
        if (barM) barM.style.width = `${((medium / total) * 100).toFixed(1)}%`;
        if (barH) barH.style.width = `${((hard / total) * 100).toFixed(1)}%`;
      }
    }

    if (stats.github) {
      const ghCountEl = document.getElementById("gh-total");
      const heroGhEl = document.getElementById("hero-gh-count");
      if (ghCountEl && stats.github.public_repos) ghCountEl.textContent = String(stats.github.public_repos);
      if (heroGhEl && stats.github.public_repos) heroGhEl.textContent = `${stats.github.public_repos} repos`;

      const listEl = document.getElementById("gh-recent-repos");
      if (listEl && Array.isArray(stats.github.recent_repos) && stats.github.recent_repos.length) {
        listEl.innerHTML = "";
        stats.github.recent_repos.slice(0, 4).forEach((repo) => {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = repo.url;
          a.target = "_blank";
          a.rel = "noreferrer";
          a.textContent = repo.name;
          const meta = document.createElement("span");
          meta.textContent = [repo.language, repo.updated_at].filter(Boolean).join(" · ");
          li.append(a, meta);
          listEl.appendChild(li);
        });
      }
    }
  } catch {
    // Graceful static fallback already present in DOM
  }
}

/* 8. Inline Grounded Profile Q&A & Contact Actions */
function initContactAndQA() {
  const emailAddress = "anurag637@zohomail.in";

  [document.getElementById("hero-copy-email-btn"), document.getElementById("contact-copy-email-btn")].forEach((btn) => {
    btn?.addEventListener("click", () => {
      navigator.clipboard?.writeText(emailAddress).then(() => showToast(`Copied ${emailAddress}`));
    });
  });

  // Inline Grounded Q&A
  const qaAnswer = document.getElementById("qa-answer");
  const qaForm = document.getElementById("qa-form");
  const qaInput = document.getElementById("qa-input");

  function answerQuestion(raw) {
    const q = raw.toLowerCase();
    if (q.includes("intern") || q.includes("experience") || q.includes("work") || q.includes("man machine")) return QA_RESPONSES.internships;
    if (q.includes("solver") || q.includes("flagship") || q.includes("ocr")) return QA_RESPONSES.solver;
    if (q.includes("qchat") || q.includes("gateway") || q.includes("cache") || q.includes("llm")) return QA_RESPONSES.qchat;
    if (q.includes("deepfake") || q.includes("vision") || q.includes("auc") || q.includes("cnn")) return QA_RESPONSES.deepfake;
    if (q.includes("leetcode") || q.includes("dsa") || q.includes("problem")) return QA_RESPONSES.leetcode;
    if (q.includes("college") || q.includes("edu") || q.includes("cgpa") || q.includes("kaggle")) return QA_RESPONSES.education;
    return "Anurag is an AI &amp; ML Engineer (8.5 CGPA at K. R. Mangalam University, 1st Prize Kaggle HACK4) with 3 internships (Man Machine Technocrats, Edunet MS/SAP, C-DAC) and deployed FastAPI/ML systems.";
  }

  document.querySelectorAll(".qa-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.q;
      if (qaAnswer && QA_RESPONSES[key]) qaAnswer.innerHTML = QA_RESPONSES[key];
    });
  });

  qaForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = qaInput?.value.trim();
    if (!val || !qaAnswer) return;
    qaAnswer.innerHTML = answerQuestion(val);
    qaInput.value = "";
  });

  // Contact Form
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const copyDraftBtn = document.getElementById("contact-copy-draft-btn");

  function buildMailPayload() {
    const name = document.getElementById("contact-name")?.value.trim() || "";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const subject = document.getElementById("contact-subject")?.value.trim() || "Portfolio Inquiry";
    const msg = document.getElementById("contact-message")?.value.trim() || "";
    return { name, email, subject, msg };
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const { name, email, subject, msg } = buildMailPayload();
    const body = `From: ${name} (${email})\n\n${msg}`;
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (feedback) feedback.textContent = "Opened default email client. You can also copy the email address on the left.";
  });

  copyDraftBtn?.addEventListener("click", () => {
    const { name, email, subject, msg } = buildMailPayload();
    const text = `To: ${emailAddress}\nSubject: ${subject}\nFrom: ${name} <${email}>\n\n${msg}`;
    navigator.clipboard?.writeText(text).then(() => showToast("Message draft copied to clipboard"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initAdaptiveNavbar();
  initScrollspy();
  initCaseStudyDialog();
  initResumeDialog();
  initVerifiedTelemetry();
  initContactAndQA();
});
