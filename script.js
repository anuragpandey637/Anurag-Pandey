/**
 * Anurag Pandey V3 — Interactive 3D Manifold, Forensic Lens, QChat Curve & Precision UI
 */

const PROJECTS = {
  "solver-standalone": {
    eyebrow: "01 / FLAGSHIP MICROSERVICE",
    title: "Solver-Standalone — Dual-Engine Vision & OCR API",
    summary:
      "Cloud-hosted asynchronous visual screen solver microservice built with FastAPI and Python, decoupling high-DPI screen capture preprocessing and OCR extraction from upstream multimodal reasoning.",
    pipeline: ["Screen Buffer (~12ms)", "FastAPI Async Queue (~8ms)", "OCR Preprocess (~38ms)", "Vision Router (~215ms)", "JSON Payload (<320ms P99)"],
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
      "CNN-based video deepfake forensic detector built with Python, TensorFlow, OpenCV, MTCNN, FastAPI, and Streamlit to identify spatial facial manipulation artifacts.",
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

const SKILL_CONNECTIONS = {
  Python: ["Solver-Standalone", "QChat Gateway", "Deepfake Detection", "Resume Screener", "Spam Classifier", "All 3 Internships"],
  FastAPI: ["Solver-Standalone (Render)", "QChat Gateway (Vercel)", "Deepfake Detection API"],
  LLMs: ["Solver-Standalone Reasoning", "QChat Prompt Router"],
  RAG: ["QChat Semantic Vector Cache", "Resume Dense Embeddings"],
  TensorFlow: ["Deepfake Detection (CNN)", "MTCNN + EfficientNet Pipeline"],
  "Scikit-learn": ["Resume Screening Engine", "Spam Classifier (SVM / LogReg)"],
  NLP: ["Resume Screening System", "Spam Email Classification (C-DAC)"],
  OpenCV: ["Deepfake Frame Alignment & Heatmap Inspection"],
  Streamlit: ["Deepfake Inspector UI", "Resume Screening App", "Spam Classifier App"],
  Vercel: ["QChat AI Gateway (Live)", "Portfolio Platform"],
  Render: ["Solver-Standalone Cloud API (Live)"],
  "Deep Learning": ["Deepfake Detection (DFDC & FaceForensics++)"],
  Java: ["Object-Oriented Systems & DSA"],
  DSA: ["LeetCode (@Anurag637) — 145 Problems Solved"],
  SQL: ["Relational Querying & Data Engineering Pipelines"],
  AWS: ["Cloud Fundamentals & Inference Hosting Concepts"],
  Matplotlib: ["Model Evaluation & Error Analysis Curves"],
  Docker: ["Reproducible Microservice Container Packaging"],
  Railway: ["Cloud Service Deployment Workflows"],
  "Power BI": ["Analytical Metrics & KPI Dashboards"],
  Git: ["GitHub (@Anurag637) — 36 Public Repositories"],
  IDEs: ["VS Code, Jupyter Notebook, PyCharm, Apache NetBeans"]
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
    "Anurag solves DSA problems on <a href='https://leetcode.com/u/Anurag637/' target='_blank' rel='noreferrer'>LeetCode (@Anurag637)</a> — currently <strong>145 solved</strong> (73 Easy, 64 Medium, 8 Hard).",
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

/* 3. Interactive Solver Pipeline SVG Stage Readout */
function initSolverPipelineStages() {
  const readout = document.getElementById("solver-stage-readout");
  if (!readout) return;
  document.querySelectorAll("#solver-arch-svg .svg-stage").forEach((stage) => {
    stage.addEventListener("pointerenter", () => {
      readout.textContent = stage.dataset.stage || "";
    });
  });
}

/* 4. QChat Interactive Cosine Similarity & Savings Curve (slider + Canvas) */
function initQChatCurve() {
  const slider = document.getElementById("qchat-tau-slider");
  const tauValEl = document.getElementById("qchat-tau-val");
  const badgeEl = document.getElementById("qchat-eval-badge");
  const canvas = document.getElementById("qchat-curve-canvas");
  if (!slider || !canvas) return;

  const ctx = canvas.getContext("2d");
  const W = 440, H = 110;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);

  function computeMetrics(tau) {
    const savings = Math.max(14, Math.min(84, Math.round((1.01 - tau) * 388)));
    const blendedMs = Math.round(42 * (savings / 100) + 310 * (1 - savings / 100));
    return { savings, blendedMs };
  }

  function draw() {
    const tau = parseFloat(slider.value);
    slider.style.setProperty("--attr-min", slider.min);
    slider.style.setProperty("--attr-max", slider.max);
    slider.style.setProperty("--control-value", slider.value);
    if (tauValEl) tauValEl.textContent = tau.toFixed(2);

    const { savings, blendedMs } = computeMetrics(tau);
    if (badgeEl) badgeEl.textContent = `${savings}% Cost Cut · ~${blendedMs}ms Blended`;

    const { accent, accent2, muted, gridLine, areaStart, areaEnd } = resolveCanvasTheme();

    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = gridLine;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(12, H - 18);
    ctx.lineTo(W - 12, H - 18);
    ctx.stroke();

    // Area fill under savings curve across tau [0.70 .. 0.98]
    const areaGrad = ctx.createLinearGradient(0, 14, 0, H - 18);
    areaGrad.addColorStop(0, areaStart);
    areaGrad.addColorStop(1, areaEnd);
    ctx.fillStyle = areaGrad;
    ctx.beginPath();
    for (let i = 0; i <= 28; i++) {
      const t = 0.7 + i * 0.01;
      const m = computeMetrics(t);
      const px = 14 + (i / 28) * (W - 28);
      const py = H - 22 - (m.savings / 100) * (H - 36);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.lineTo(W - 14, H - 18);
    ctx.lineTo(14, H - 18);
    ctx.closePath();
    ctx.fill();

    // Curve stroke with horizontal accent gradient
    const strokeGrad = ctx.createLinearGradient(14, 0, W - 14, 0);
    strokeGrad.addColorStop(0, accent);
    strokeGrad.addColorStop(1, accent2);
    ctx.strokeStyle = strokeGrad;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 28; i++) {
      const t = 0.7 + i * 0.01;
      const m = computeMetrics(t);
      const px = 14 + (i / 28) * (W - 28);
      const py = H - 22 - (m.savings / 100) * (H - 36);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Active Marker with glowing halo
    const norm = (tau - 0.7) / 0.28;
    const ax = 14 + norm * (W - 28);
    const ay = H - 22 - (savings / 100) * (H - 36);
    ctx.fillStyle = accent2;
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.arc(ax, ay, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(ax, ay, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent2;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = muted;
    ctx.font = "10px monospace";
    ctx.fillText("τ=0.70 (High Recall)", 14, H - 5);
    ctx.fillText("τ=0.98 (Strict Exact)", W - 126, H - 5);
  }

  slider.addEventListener("input", draw);
  const themeMeta = document.querySelector('meta[name="color-scheme"]');
  if (themeMeta) {
    new MutationObserver(draw).observe(themeMeta, { attributes: true, attributeFilter: ["content"] });
  }
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
  draw();
}

/* 5. Deepfake Forensic Before/After Split-Lens Canvas */
function initDeepfakeForensicLens() {
  const slider = document.getElementById("forensic-split-slider");
  const overlay = document.getElementById("forensic-overlay");
  const divider = document.getElementById("forensic-divider");
  const pctEl = document.getElementById("forensic-pct");
  const rgbCanvas = document.getElementById("forensic-rgb-canvas");
  const camCanvas = document.getElementById("forensic-cam-canvas");
  if (!slider || !rgbCanvas || !camCanvas) return;

  function drawForensicPair() {
    const W = 440, H = 220;
    const rCtx = rgbCanvas.getContext("2d");
    const cCtx = camCanvas.getContext("2d");

    // 1. Procedural Raw RGB Frame (Camera Viewfinder Grid + Crisp Wireframe Facial Mesh)
    rCtx.fillStyle = "#0b101b";
    rCtx.fillRect(0, 0, W, H);
    const grad = rCtx.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, 145);
    grad.addColorStop(0, "#243249");
    grad.addColorStop(1, "#090d16");
    rCtx.fillStyle = grad;
    rCtx.fillRect(0, 0, W, H);

    // Subtle calibration grid so right side feels technical & intentional
    rCtx.strokeStyle = "rgba(148, 163, 184, 0.09)";
    rCtx.lineWidth = 1;
    for (let gx = 28; gx < W; gx += 28) {
      rCtx.beginPath();
      rCtx.moveTo(gx, 0);
      rCtx.lineTo(gx, H);
      rCtx.stroke();
    }
    for (let gy = 28; gy < H; gy += 28) {
      rCtx.beginPath();
      rCtx.moveTo(0, gy);
      rCtx.lineTo(W, gy);
      rCtx.stroke();
    }

    // Crisp face wireframe contour + facial proportion guides
    rCtx.strokeStyle = "rgba(226, 232, 240, 0.62)";
    rCtx.lineWidth = 1.6;
    rCtx.beginPath();
    rCtx.ellipse(W / 2, H / 2, 54, 70, 0, 0, Math.PI * 2);
    rCtx.stroke();
    rCtx.strokeStyle = "rgba(148, 163, 184, 0.45)";
    rCtx.lineWidth = 1.1;
    rCtx.beginPath();
    rCtx.ellipse(W / 2 - 21, H / 2 - 14, 9, 4.5, 0, 0, Math.PI * 2);
    rCtx.ellipse(W / 2 + 21, H / 2 - 14, 9, 4.5, 0, 0, Math.PI * 2);
    rCtx.moveTo(W / 2, H / 2 - 12);
    rCtx.lineTo(W / 2, H / 2 + 12);
    rCtx.moveTo(W / 2 - 16, H / 2 + 32);
    rCtx.quadraticCurveTo(W / 2, H / 2 + 37, W / 2 + 16, H / 2 + 32);
    rCtx.stroke();

    rCtx.fillStyle = "#cbd5e1";
    rCtx.font = "10px monospace";
    rCtx.fillText("INPUT_FRAME // RAW RGB", 12, 20);
    rCtx.fillText("CAM_01 · 30FPS", W - 98, 20);

    // 2. Forensic Layer (MTCNN Landmarks + Spatial Frequency Boundary Heatmap)
    cCtx.fillStyle = "#060911";
    cCtx.fillRect(0, 0, W, H);

    // Simulated Grad-CAM boundary anomalies near ocular & jawline contours
    const eye1 = cCtx.createRadialGradient(W / 2 - 21, H / 2 - 14, 2, W / 2 - 21, H / 2 - 14, 34);
    eye1.addColorStop(0, "rgba(239, 68, 68, 0.78)");
    eye1.addColorStop(0.5, "rgba(245, 158, 11, 0.35)");
    eye1.addColorStop(1, "transparent");
    cCtx.fillStyle = eye1;
    cCtx.fillRect(0, 0, W, H);

    const jaw = cCtx.createRadialGradient(W / 2 + 18, H / 2 + 32, 4, W / 2 + 18, H / 2 + 32, 42);
    jaw.addColorStop(0, "rgba(239, 68, 68, 0.65)");
    jaw.addColorStop(0.6, "rgba(16, 185, 129, 0.25)");
    jaw.addColorStop(1, "transparent");
    cCtx.fillStyle = jaw;
    cCtx.fillRect(0, 0, W, H);

    // MTCNN Bounding Box & Landmark Nodes
    cCtx.strokeStyle = "#38bdf8";
    cCtx.setLineDash([4, 4]);
    cCtx.strokeRect(W / 2 - 64, H / 2 - 78, 128, 156);
    cCtx.setLineDash([]);

    const pts = [
      [-21, -14], [21, -14], [0, 8], [-16, 32], [16, 32],
      [-40, 0], [40, 0], [0, -48], [0, 58]
    ];
    cCtx.strokeStyle = "rgba(56, 189, 248, 0.55)";
    cCtx.beginPath();
    cCtx.moveTo(W / 2 - 21, H / 2 - 14);
    cCtx.lineTo(W / 2 + 21, H / 2 - 14);
    cCtx.lineTo(W / 2, H / 2 + 8);
    cCtx.closePath();
    cCtx.stroke();

    cCtx.fillStyle = "#10b981";
    for (const [dx, dy] of pts) {
      cCtx.beginPath();
      cCtx.arc(W / 2 + dx, H / 2 + dy, 2.6, 0, Math.PI * 2);
      cCtx.fill();
    }
    cCtx.fillStyle = "#38bdf8";
    cCtx.font = "10px monospace";
    cCtx.fillText("MTCNN + GRAD-CAM // AUC 94.2%", 12, 20);
  }

  function updateSplit() {
    const val = `${slider.value}%`;
    slider.style.setProperty("--attr-min", slider.min);
    slider.style.setProperty("--attr-max", slider.max);
    slider.style.setProperty("--control-value", slider.value);
    if (overlay) overlay.style.setProperty("--split", val);
    if (divider) divider.style.setProperty("--split", val);
    if (pctEl) pctEl.textContent = val;
  }

  drawForensicPair();
  updateSplit();
  slider.addEventListener("input", updateSplit);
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
        if (readout) readout.textContent = "Click any skill pill to trace matching systems";
        if (matchesBox) matchesBox.hidden = true;
        projectCards.forEach((card) => card.classList.remove("is-highlighted", "is-dimmed"));
        return;
      }

      chip.classList.add("active");
      const skill = chip.dataset.skill;
      const connected = SKILL_CONNECTIONS[skill] || [];
      if (readout) readout.textContent = `${skill} → ${connected.length} verified applications`;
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
    { label: "Open Case Study: Deepfake Ablation", hint: "brief", run: () => openProject("deepfake-detection") },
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

/* 10. Marquee Toggle, Telemetry Loader & Inline Q&A / Contact */
function initMarqueeControl() {
  const btn = document.getElementById("marquee-toggle-btn");
  const track = document.getElementById("marquee-track");
  if (!btn || !track) return;
  btn.addEventListener("click", () => {
    const paused = track.classList.toggle("is-paused");
    btn.textContent = paused ? "Play" : "Pause";
    btn.setAttribute("aria-label", paused ? "Play scrolling stack strip" : "Pause scrolling stack strip");
  });
}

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
  } catch {}
}

function initContactAndQA() {
  const email = "anurag637@zohomail.in";
  [document.getElementById("hero-copy-email-btn"), document.getElementById("contact-copy-email-btn")].forEach((b) => {
    b?.addEventListener("click", () => navigator.clipboard?.writeText(email).then(() => showToast(`Copied ${email}`)));
  });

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
    return "Anurag is an AI &amp; ML Engineer (8.5 CGPA at K. R. Mangalam University, 1st Prize Kaggle HACK4) with 3 internships and deployed FastAPI/ML systems.";
  }

  document.querySelectorAll(".qa-chip").forEach((c) => {
    c.addEventListener("click", () => {
      if (qaAnswer && QA_RESPONSES[c.dataset.q]) qaAnswer.innerHTML = QA_RESPONSES[c.dataset.q];
    });
  });

  qaForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = qaInput?.value.trim();
    if (!val || !qaAnswer) return;
    qaAnswer.innerHTML = answerQuestion(val);
    qaInput.value = "";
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
  initSolverPipelineStages();
  initQChatCurve();
  initDeepfakeForensicLens();
  initSkillSynapse();
  initThemeToggle();
  initAdaptiveNavbar();
  initScrollspy();
  initDialogsAndCmdk();
  initMarqueeControl();
  initVerifiedTelemetry();
  initContactAndQA();
});
