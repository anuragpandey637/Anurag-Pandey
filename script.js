/**
 * Anurag Pandey V3 — Interactive 3D Manifold, Forensic Lens, QChat Curve & Precision UI
 */

const PROJECTS = {
  "solver-standalone": {
    eyebrow: "01 / FLAGSHIP MICROSERVICE",
    title: "Solver-Standalone — Dual-Engine Vision & OCR API",
    summary:
      "Cloud-hosted asynchronous visual screen solver microservice built with FastAPI and Python, separating screen capture preprocessing and OCR extraction from upstream multimodal reasoning.",
    pipeline: ["Screen Buffer", "FastAPI Async Router", "OCR Preprocess", "Vision Inference", "Typed JSON Payload"],
    problem:
      "Coupling image preprocessing, OCR text parsing, and multimodal inference into a single synchronous request path makes debugging and worker scaling brittle.",
    tradeoff:
      "Decoupled non-blocking FastAPI preprocessing from model dispatch under Uvicorn ASGI so image capture and OCR prep stay isolated behind OpenAPI schema contracts.",
    highlights: [
      "Deployed live on Render Cloud via Uvicorn ASGI worker pipeline.",
      "Exposes interactive OpenAPI / Swagger endpoints with CORS support.",
      "Separates visual bounding preprocessing from asynchronous model calls."
    ],
    repoUrl: "https://github.com/Anurag637/Solver-Standalone",
    demoUrl: "https://screensolver-api.onrender.com/"
  },
  "llm-gateway": {
    eyebrow: "02 / LLM GATEWAY SYSTEM",
    title: "LLM Inference Gateway & Prompt Router (QChat)",
    summary:
      "Built an LLM Inference Gateway and Prompt Router with FastAPI for request routing, caching, and monitoring using Python and Hugging Face Transformers, deployed on Vercel.",
    pipeline: ["Incoming Prompt", "Complexity Router", "Request Cache", "Hugging Face / LLM Dispatch", "Gateway Telemetry"],
    problem:
      "Routing every prompt blindly to a heavy model wastes inference compute and makes request monitoring across heterogeneous LLM backends harder to govern.",
    tradeoff:
      "Centralized FastAPI routing rules with prompt caching and gateway monitoring inside a single proxy interface.",
    highlights: [
      "Built with Python, FastAPI, and Hugging Face Transformers.",
      "Live Playground, Metrics, and Model Registry interface deployed on Vercel.",
      "Implements complexity-aware prompt routing, caching, and monitoring."
    ],
    repoUrl: "https://github.com/Anurag637/QChat",
    demoUrl: "https://qchat-gateway.vercel.app/"
  },
  "deepfake-detection": {
    eyebrow: "03 / COMPUTER VISION FORENSICS",
    title: "Deepfake Detection System (DFDC & FaceForensics++)",
    summary:
      "CNN-based deepfake detection system built using Python, Deep Learning, OpenCV, TensorFlow, FastAPI, and Streamlit across the DFDC and FaceForensics++ datasets.",
    pipeline: ["Video / Media Input", "OpenCV Frame Align", "TensorFlow CNN", "FastAPI Endpoint", "Streamlit Inspector"],
    problem:
      "Unaligned video frames and background compression noise obscure facial manipulation artifacts when classifying raw full frames.",
    tradeoff:
      "Paired OpenCV frame extraction and face-region preprocessing with TensorFlow CNN classification, exposed through both a FastAPI route and Streamlit UI.",
    highlights: [
      "Developed and evaluated on DFDC and FaceForensics++ datasets.",
      "Uses OpenCV for preprocessing paired with a TensorFlow CNN classifier.",
      "Exposes both a FastAPI backend API and interactive Streamlit front end."
    ],
    repoUrl: "https://github.com/Anurag637/Deepfake-Detection",
    demoUrl: null
  },
  "resume-ranking": {
    eyebrow: "04 / MICROSOFT & SAP TECHSAKSHAM",
    title: "Resume Screening & Ranking System",
    summary:
      "NLP-based Resume Screening and Ranking System developed during the Edunet Foundation TechSaksham internship (in collaboration with Microsoft & SAP) using Python, NLP, and Scikit-learn.",
    pipeline: ["Resume Ingestion", "Text Preprocessing", "NLP Vectorization", "Scikit-learn Ranking", "Candidate Shortlist"],
    problem:
      "Manual screening across large resume batches is slow and inconsistent when matching candidate skill profiles against role descriptions.",
    tradeoff:
      "Built structured text preprocessing, feature extraction, and Scikit-learn ranking with model evaluation and web deployment.",
    highlights: [
      "Developed during Edunet Foundation AI Internship (Microsoft & SAP TechSaksham).",
      "Implemented end-to-end data preprocessing, model evaluation, and deployment.",
      "Built with Python, NLP, and Scikit-learn."
    ],
    repoUrl: "https://github.com/Anurag637/Resume-Ranking",
    demoUrl: null
  },
  "spam-classification": {
    eyebrow: "05 / C-DAC DATA SCIENCE INTERNSHIP",
    title: "Spam Email Classification System",
    summary:
      "End-to-end NLP classification pipeline built during C-DAC Noida internship using tokenization and TF-IDF feature weighting, evaluating Logistic Regression and SVM models in a live Streamlit app.",
    pipeline: ["Email Text", "NLP Tokenization", "TF-IDF Vectorizer", "LogReg vs SVM", "Streamlit Web App"],
    problem:
      "Raw text messages require normalized feature representation and comparative classifier selection to distinguish spam reliably from ham.",
    tradeoff:
      "Combined NLP tokenization with TF-IDF vectorization and compared Logistic Regression against Support Vector Machines (SVM) before deploying via Streamlit.",
    ablation: [
      { variant: "Logistic Regression + TF-IDF", latency: "Evaluated", metric: "Linear Probabilistic", decision: "Benchmarked baseline" },
      { variant: "SVM + TF-IDF", latency: "Evaluated", metric: "Margin Classifier", decision: "Benchmarked & deployed" }
    ],
    highlights: [
      "Built during Data Science Internship at C-DAC Noida (June–July 2024).",
      "Evaluated Logistic Regression and SVM classifiers over TF-IDF text features.",
      "Deployed as an interactive live Streamlit web application."
    ],
    repoUrl: "https://github.com/Anurag637",
    demoUrl: null
  }
};

const SKILL_CONNECTIONS = {
  Python: ["Solver-Standalone", "QChat Gateway", "Deepfake Detection", "Resume Screener", "Spam Classifier", "All 3 Internships"],
  FastAPI: ["Solver-Standalone (Render)", "QChat Gateway (Vercel)", "Deepfake Detection API"],
  LLMs: ["Solver-Standalone Reasoning", "QChat Prompt Router"],
  RAG: ["QChat Request Context & Retrieval Patterns"],
  TensorFlow: ["Deepfake Detection CNN (DFDC & FaceForensics++)"],
  "Scikit-learn": ["Resume Screening & Ranking", "Spam Classifier (LogReg & SVM)"],
  NLP: ["Resume Screening System", "Spam Email Classification (C-DAC)"],
  OpenCV: ["Deepfake Frame Preprocessing & Facial ROI Extraction"],
  Streamlit: ["Deepfake Inspector UI", "Spam Email Classification App"],
  Vercel: ["QChat AI Gateway (Live)"],
  Render: ["Solver-Standalone API (Live)"],
  "Deep Learning": ["Deepfake Detection System (DFDC & FaceForensics++)"],
  DSA: ["LeetCode (@Anurag637) — 145 Problems Solved"],
  Docker: ["Containerized Python / FastAPI Deployment Workflows"],
  Railway: ["Cloud Application Hosting Workflows"],
  Git: ["GitHub (@Anurag637) — 36 Public Repositories"]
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

/* 0. Theme-aware Canvas color resolver (Canvas 2D cannot parse CSS light-dark()) */
function resolveCanvasTheme() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const mqDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark =
    meta?.content === "dark" ||
    (meta?.content !== "light" && mqDark);
  return isDark
    ? {
        isDark: true,
        accent: "#10b981",
        accent2: "#38bdf8",
        accent3: "#a78bfa",
        muted: "#94a3b8",
        gridLine: "rgba(148, 163, 184, 0.22)",
        areaStart: "rgba(16, 185, 129, 0.24)",
        areaEnd: "rgba(56, 189, 248, 0.02)",
      }
    : {
        isDark: false,
        accent: "#059669",
        accent2: "#2563eb",
        accent3: "#7c3aed",
        muted: "#52525b",
        gridLine: "rgba(82, 82, 91, 0.22)",
        areaStart: "rgba(5, 150, 105, 0.18)",
        areaEnd: "rgba(37, 99, 235, 0.02)",
      };
}

/* 1. Interactive 3D Neural Manifold (Sphere / Torus Knot / Double Helix) */
function init3DManifold() {
  const canvas = document.getElementById("manifold-canvas");
  const viewport = document.getElementById("manifold-viewport");
  const telemetryEl = document.getElementById("manifold-telemetry");
  const morphBtns = document.querySelectorAll(".morph-btn");
  if (!canvas || !viewport) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 460;
  const H = 340;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  const N = 110;
  const pts = [];

  function generateShape(kind) {
    const targets = [];
    for (let i = 0; i < N; i++) {
      let x = 0, y = 0, z = 0;
      if (kind === "sphere") {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        x = Math.sin(phi) * Math.cos(theta);
        y = Math.sin(phi) * Math.sin(theta);
        z = Math.cos(phi);
      } else if (kind === "torus") {
        const t = (i / N) * Math.PI * 2;
        const p = 2, q = 3;
        const r = 0.7 + 0.32 * Math.cos(q * t);
        x = r * Math.cos(p * t) * 0.9;
        y = r * Math.sin(p * t) * 0.9;
        z = 0.42 * Math.sin(q * t);
      } else {
        const strand = i % 2 === 0 ? 1 : -1;
        const t = ((i / N) * 4 - 2) * Math.PI;
        x = 0.58 * Math.cos(t) * strand;
        z = 0.58 * Math.sin(t) * strand;
        y = (i / N - 0.5) * 1.9;
      }
      targets.push({ tx: x, ty: y, tz: z });
    }
    return targets;
  }

  let targets = generateShape("sphere");
  for (let i = 0; i < N; i++) {
    pts.push({ x: targets[i].tx, y: targets[i].ty, z: targets[i].tz, ...targets[i] });
  }

  let rotX = 0.38;
  let rotY = 0.45;
  let dragging = false;
  let lastX = 0, lastY = 0;
  let pointerX = -999, pointerY = -999;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  morphBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      morphBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      targets = generateShape(btn.dataset.shape || "sphere");
      for (let i = 0; i < N; i++) {
        pts[i].tx = targets[i].tx;
        pts[i].ty = targets[i].ty;
        pts[i].tz = targets[i].tz;
      }
    });
  });

  viewport.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener("pointerup", () => { dragging = false; });
  viewport.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    pointerX = ((e.clientX - r.left) / r.width) * W;
    pointerY = ((e.clientY - r.top) / r.height) * H;
    if (dragging) {
      rotY += (e.clientX - lastX) * 0.008;
      rotX += (e.clientY - lastY) * 0.008;
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });
  viewport.addEventListener("pointerleave", () => { pointerX = -999; pointerY = -999; });

  function renderFrame() {
    ctx.clearRect(0, 0, W, H);
    const { accent, accent2, accent3 } = resolveCanvasTheme();

    if (!dragging && !reducedMotion) {
      rotY += 0.0045;
      rotX += 0.0012;
    }

    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    const projected = [];
    for (let i = 0; i < N; i++) {
      const p = pts[i];
      p.x += (p.tx - p.x) * 0.09;
      p.y += (p.ty - p.y) * 0.09;
      p.z += (p.tz - p.z) * 0.09;

      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const depth = 3.1 / (3.1 - z2);
      let sx = W / 2 + x1 * 118 * depth;
      let sy = H / 2 + y2 * 118 * depth;

      const dx = sx - pointerX;
      const dy = sy - pointerY;
      const dist = Math.hypot(dx, dy);
      if (dist < 65 && dist > 1) {
        const push = ((65 - dist) / 65) * 14;
        sx += (dx / dist) * push;
        sy += (dy / dist) * push;
      }

      projected.push({ sx, sy, z: z2, depth });
    }

    // Draw latent edges between spatially close points
    ctx.lineWidth = 0.85;
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const a = projected[i], b = projected[j];
        const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < 46) {
          const alpha = (1 - d / 46) * 0.45;
          ctx.strokeStyle = a.z > 0.15 ? accent2 : a.z < -0.25 ? accent3 : accent;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
    }

    // Depth-sorted nodes with subtle luminance core
    projected.sort((a, b) => a.z - b.z);
    for (const p of projected) {
      const nodeColor = p.z > 0.25 ? accent : p.z < -0.2 ? accent3 : accent2;
      if (p.z > 0.35) {
        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(3.6, 5.2 * p.depth), 0, Math.PI * 2);
        ctx.globalAlpha = 0.16;
        ctx.fill();
      }
      ctx.globalAlpha = Math.max(0.38, Math.min(1, 0.65 + p.z * 0.38));
      ctx.fillStyle = nodeColor;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, Math.max(1.7, 2.5 * p.depth), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (telemetryEl) {
      const degY = (((rotY * 180) / Math.PI) % 360 + 360) % 360;
      const degX = (((rotX * 180) / Math.PI) % 360 + 360) % 360;
      telemetryEl.textContent = `θ:${degX.toFixed(0)}° φ:${degY.toFixed(0)}° · ${N} nodes`;
    }

    if (!reducedMotion) {
      requestAnimationFrame(renderFrame);
    }
  }

  renderFrame();
}

/* 2. Proximity Specular Surface Lighting across Cards */
function initProximitySpotlight() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cards = [...document.querySelectorAll(".spotlight-card")];
  if (!cards.length) return;

  window.addEventListener(
    "pointermove",
    (e) => {
      for (const card of cards) {
        const r = card.getBoundingClientRect();
        if (e.clientY >= r.top - 120 && e.clientY <= r.bottom + 120) {
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
      }
    },
    { passive: true }
  );
}

/* 3. Interactive Pipeline SVG Stage Readout (Solver & Deepfake) */
function initPipelineStages() {
  const bindSvg = (svgId, readoutId) => {
    const readout = document.getElementById(readoutId);
    if (!readout) return;
    document.querySelectorAll(`#${svgId} .svg-stage`).forEach((stage) => {
      stage.addEventListener("pointerenter", () => {
        readout.textContent = stage.dataset.stage || "";
      });
    });
  };
  bindSvg("solver-arch-svg", "solver-stage-readout");
  bindSvg("deepfake-arch-svg", "deepfake-stage-readout");
}

/* 6. Interactive Skill-to-Project Synapse Explorer */
function initSkillSynapse() {
  const chips = [...document.querySelectorAll(".skill-chip")];
  const readout = document.getElementById("synapse-readout");
  const matchesBox = document.getElementById("synapse-matches");
  const projectCards = [...document.querySelectorAll("#spotlight-grid .bento-card")];

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const wasActive = chip.classList.contains("active");
      chips.forEach((c) => c.classList.remove("active"));

      if (wasActive) {
        if (readout) readout.textContent = "Click any core technology pill to highlight matching systems";
        if (matchesBox) matchesBox.hidden = true;
        projectCards.forEach((card) => card.classList.remove("is-highlighted", "is-dimmed"));
        return;
      }

      chip.classList.add("active");
      const skill = chip.dataset.skill;
      const connected = SKILL_CONNECTIONS[skill] || [];
      if (readout) readout.textContent = `${skill} → ${connected.length} grounded references`;
      if (matchesBox) {
        matchesBox.hidden = false;
        matchesBox.innerHTML = "";
        connected.forEach((item) => {
          const span = document.createElement("span");
          span.className = "match-pill mono";
          span.textContent = item;
          matchesBox.appendChild(span);
        });
      }

      let matchedCardCount = 0;
      projectCards.forEach((card) => {
        const list = (card.dataset.skills || "").toLowerCase();
        const hit = list.includes(skill.toLowerCase());
        card.classList.toggle("is-highlighted", hit);
        if (hit) matchedCardCount++;
      });
      projectCards.forEach((card) => {
        card.classList.toggle("is-dimmed", matchedCardCount > 0 && !card.classList.contains("is-highlighted"));
      });
    });
  });
}

/* 7. Dark/Light Theme Toggle */
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle-btn");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!btn || !meta) return;

  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const getRendered = () => (meta.content === "dark" || meta.content === "light" ? meta.content : mq.matches ? "dark" : "light");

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
    showToast(`Appearance: ${target === "dark" ? "Dark" : "Light"} mode`);
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      const val = e.newValue;
      meta.content = val === "light" || val === "dark" ? val : "light dark";
    }
  });
}

/* 8. Adaptive Navbar & Scrollspy */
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

function initScrollspy() {
  const links = [...document.querySelectorAll("#site-menu a")];
  const sections = [...document.querySelectorAll("main > section[id]")];

  if (CSS.supports("scroll-target-group: auto")) {
    const sync = () => {
      const current = document.querySelector("#site-menu a:target-current");
      links.forEach((l) => l.setAttribute("aria-current", l === current ? "true" : "false"));
    };
    sync();
    document.addEventListener("scrollend", sync);
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          links.forEach((l) => {
            const active = l.getAttribute("href") === `#${id}`;
            l.classList.toggle("target-current", active);
            l.setAttribute("aria-current", String(active));
          });
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );
  sections.forEach((s) => obs.observe(s));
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

/* 9. Case Study Dialog, Resume Dialog & Command Palette */
function initDialogsAndCmdk() {
  const csd = document.getElementById("case-study-dialog");
  const resumeDialog = document.getElementById("resume-dialog");
  const cmdkDialog = document.getElementById("cmdk-dialog");
  attachDialogLightDismiss(csd);
  attachDialogLightDismiss(resumeDialog);
  attachDialogLightDismiss(cmdkDialog);

  function openProject(key) {
    const d = PROJECTS[key];
    if (!d || !csd) return;
    document.getElementById("csd-eyebrow").textContent = d.eyebrow;
    document.getElementById("csd-title").textContent = d.title;
    document.getElementById("csd-summary").textContent = d.summary;
    document.getElementById("csd-problem").textContent = `Constraint: ${d.problem}`;
    document.getElementById("csd-tradeoff").textContent = `Design Choice: ${d.tradeoff}`;

    const pipeEl = document.getElementById("csd-pipeline");
    pipeEl.innerHTML = "";
    d.pipeline.forEach((step, idx) => {
      const chip = document.createElement("span");
      chip.className = "pipe-chip";
      chip.textContent = step;
      pipeEl.appendChild(chip);
      if (idx < d.pipeline.length - 1) {
        const arr = document.createElement("span");
        arr.textContent = "→";
        pipeEl.appendChild(arr);
      }
    });

    const abBlock = document.getElementById("csd-ablation-block");
    const abBody = document.getElementById("csd-ablation-body");
    abBody.innerHTML = "";
    if (d.ablation?.length) {
      abBlock.hidden = false;
      d.ablation.forEach((row) => {
        const tr = document.createElement("tr");
        [row.variant, row.latency, row.metric, row.decision].forEach((val) => {
          const td = document.createElement("td");
          td.textContent = val;
          tr.appendChild(td);
        });
        abBody.appendChild(tr);
      });
    } else {
      abBlock.hidden = true;
    }

    const hlEl = document.getElementById("csd-highlights");
    hlEl.innerHTML = "";
    d.highlights.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      hlEl.appendChild(li);
    });

    const cmd = `git clone ${d.repoUrl}.git`;
    document.getElementById("csd-clone-cmd").textContent = cmd;
    document.getElementById("csd-copy-clone-btn").onclick = () => {
      navigator.clipboard?.writeText(cmd).then(() => showToast("Clone command copied"));
    };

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
    repoA.textContent = "View Source on GitHub ↗";
    linksEl.appendChild(repoA);

    csd.showModal();
  }

  document.querySelectorAll(".open-case-btn").forEach((b) => {
    b.addEventListener("click", () => openProject(b.dataset.project));
  });
  document.getElementById("csd-close-btn")?.addEventListener("click", () => csd?.close());
  document.getElementById("csd-dismiss-btn")?.addEventListener("click", () => csd?.close());

  document.getElementById("open-resume-btn")?.addEventListener("click", () => resumeDialog?.showModal());
  document.getElementById("resume-close-btn")?.addEventListener("click", () => resumeDialog?.close());
  document.getElementById("print-resume-btn")?.addEventListener("click", () => window.print());

  // Command Palette
  const COMMANDS = [
    { label: "Jump to Selected Work", hint: "#work", run: () => document.getElementById("work")?.scrollIntoView() },
    { label: "Jump to Work Experience", hint: "#experience", run: () => document.getElementById("experience")?.scrollIntoView() },
    { label: "Jump to Telemetry & Stack", hint: "#credentials", run: () => document.getElementById("credentials")?.scrollIntoView() },
    { label: "Open Case Study: Solver-Standalone", hint: "brief", run: () => openProject("solver-standalone") },
    { label: "Open Case Study: QChat Gateway", hint: "brief", run: () => openProject("llm-gateway") },
    { label: "Open Case Study: Deepfake Detection", hint: "brief", run: () => openProject("deepfake-detection") },
    { label: "View Interactive Resume", hint: "CV", run: () => resumeDialog?.showModal() },
    { label: "Toggle Light / Dark Theme", hint: "theme", run: () => document.getElementById("theme-toggle-btn")?.click() },
    { label: "Copy Email (anurag637@zohomail.in)", hint: "copy", run: () => navigator.clipboard?.writeText("anurag637@zohomail.in").then(() => showToast("Email copied")) }
  ];

  const cmdList = document.getElementById("cmdk-list");
  const cmdSearch = document.getElementById("cmdk-search");

  function renderCmds(filter = "") {
    if (!cmdList) return;
    cmdList.innerHTML = "";
    const q = filter.toLowerCase();
    COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)).forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmdk-item";
      const span = document.createElement("span");
      span.textContent = c.label;
      const small = document.createElement("small");
      small.textContent = c.hint;
      btn.append(span, small);
      btn.addEventListener("click", () => {
        cmdkDialog?.close();
        c.run();
      });
      cmdList.appendChild(btn);
    });
  }

  document.getElementById("open-cmdk-btn")?.addEventListener("click", () => {
    renderCmds("");
    if (cmdSearch) cmdSearch.value = "";
    cmdkDialog?.showModal();
    cmdSearch?.focus();
  });
  document.getElementById("cmdk-close-btn")?.addEventListener("click", () => cmdkDialog?.close());
  cmdSearch?.addEventListener("input", () => renderCmds(cmdSearch.value));

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdkDialog?.open) cmdkDialog.close();
      else {
        renderCmds("");
        if (cmdSearch) cmdSearch.value = "";
        cmdkDialog?.showModal();
        cmdSearch?.focus();
      }
    }
  });
}

/* 10. Telemetry Loader & Direct Contact */
async function initVerifiedTelemetry() {
  try {
    const res = await fetch("stats.json", { cache: "no-store" });
    if (!res.ok) return;
    const stats = await res.json();

    if (stats.leetcode) {
      const { total, easy, medium, hard } = stats.leetcode;
      const set = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined) el.textContent = String(v); };
      set("lc-total", total);
      set("lc-easy", easy);
      set("lc-med", medium);
      set("lc-hard", hard);
      set("hero-lc-count", String(total));

      if (total > 0) {
        const be = document.getElementById("lc-bar-easy");
        const bm = document.getElementById("lc-bar-med");
        const bh = document.getElementById("lc-bar-hard");
        if (be) be.style.width = `${((easy / total) * 100).toFixed(1)}%`;
        if (bm) bm.style.width = `${((medium / total) * 100).toFixed(1)}%`;
        if (bh) bh.style.width = `${((hard / total) * 100).toFixed(1)}%`;
      }
    }

    if (stats.github) {
      const ghEl = document.getElementById("gh-total");
      const heroGh = document.getElementById("hero-gh-count");
      if (ghEl && stats.github.public_repos) ghEl.textContent = String(stats.github.public_repos);
      if (heroGh && stats.github.public_repos) heroGh.textContent = String(stats.github.public_repos);

      const listEl = document.getElementById("gh-recent-repos");
      const IGNORED_REPOS = new Set(["Quick-Bite", "devops-demo"]);
      if (listEl && Array.isArray(stats.github.recent_repos)) {
        const focused = stats.github.recent_repos.filter((r) => !IGNORED_REPOS.has(r.name));
        if (focused.length) {
          listEl.innerHTML = "";
          focused.slice(0, 4).forEach((repo) => {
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
    }
  } catch {}
}

function initContactForm() {
  const email = "anurag637@zohomail.in";
  [document.getElementById("hero-copy-email-btn"), document.getElementById("contact-copy-email-btn")].forEach((b) => {
    b?.addEventListener("click", () => navigator.clipboard?.writeText(email).then(() => showToast(`Copied ${email}`)));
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
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const { name, emailAddr, subject, msg } = buildPayload();
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${emailAddr})\n\n${msg}`)}`;
    if (feedback) feedback.textContent = "Opened default email client.";
  });

  document.getElementById("contact-copy-draft-btn")?.addEventListener("click", () => {
    const { name, emailAddr, subject, msg } = buildPayload();
    navigator.clipboard?.writeText(`To: ${email}\nSubject: ${subject}\nFrom: ${name} <${emailAddr}>\n\n${msg}`).then(() => showToast("Message draft copied"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  init3DManifold();
  initProximitySpotlight();
  initPipelineStages();
  initSkillSynapse();
  initThemeToggle();
  initAdaptiveNavbar();
  initScrollspy();
  initDialogsAndCmdk();
  initVerifiedTelemetry();
  initContactForm();
});
