/**
 * Anurag Pandey — Real-Time WebGL 3D Depth-Map Portrait Engine
 * Uses Depth Anything V2 Small (packed normal + depth texture) + RGBA cutout
 * Zero external dependencies. 3 interactive real-3D modes:
 *   1. "sculpt"    — Displaced 3D relief bust with normal-mapped studio relighting + 3D orbital rings
 *   2. "particles" — ~20k volumetric RGB 3D depth point-cloud with hover wave ripple
 *   3. "lidar"     — Neural topographic contour scan & depth wireframe over real 3D geometry
 */

export function initPortrait3DEngine() {
  const stage = document.getElementById("portrait3d-stage");
  const canvas = document.getElementById("portrait3d-canvas");
  const fallbackImg = document.getElementById("portrait3d-fallback");
  const modeBtns = [...document.querySelectorAll(".p3d-mode-btn")];
  if (!stage || !canvas) return;

  const gl =
    canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false }) ||
    canvas.getContext("experimental-webgl", { alpha: true, antialias: true, premultipliedAlpha: false });

  if (!gl) {
    stage.classList.add("is-fallback");
    return;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mqDark = window.matchMedia("(prefers-color-scheme: dark)");
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const isDarkTheme = () => {
    if (metaScheme?.content === "dark") return true;
    if (metaScheme?.content === "light") return false;
    return mqDark.matches;
  };

  // --- Shader Helpers ---
  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error("WebGL shader error:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function link(vsSrc, fsSrc) {
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("WebGL link error:", gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  // --- Minimal 4x4 Matrix Math (Column-Major for WebGL) ---
  function perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad * 0.5);
    const nf = 1.0 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }

  function mulMat4(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        o[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return o;
  }

  function modelViewMat(yaw, pitch, dist, yOffset = -0.02) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    // T(0, yOffset, -dist) * Rx(pitch) * Ry(yaw)
    const ry = new Float32Array([
      cy, 0, -sy, 0,
      0, 1, 0, 0,
      sy, 0, cy, 0,
      0, 0, 0, 1
    ]);
    const rx = new Float32Array([
      1, 0, 0, 0,
      0, cp, sp, 0,
      0, -sp, cp, 0,
      0, 0, 0, 1
    ]);
    const tr = new Float32Array([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, yOffset, -dist, 1
    ]);
    return mulMat4(tr, mulMat4(rx, ry));
  }

  // --- Program 1: Sculpt & LiDAR Displaced 3D Bust Mesh ---
  const bustVS = `
    attribute vec2 aUv;
    uniform sampler2D uData;
    uniform mat4 uProj;
    uniform mat4 uView;
    uniform float uAspect;
    uniform float uDepthScale;
    varying vec2 vUv;
    varying float vDepth;
    varying vec3 vWorldPos;

    void main() {
      vUv = aUv;
      vec3 data = texture2D(uData, aUv).rgb;
      float d = data.b;
      vDepth = d;
      float x = (aUv.x - 0.5) * 1.44 * uAspect;
      float y = (aUv.y - 0.5) * 1.44;
      float z = (d - 0.68) * uDepthScale;
      vec4 wp = vec4(x, y, z, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = uProj * uView * wp;
    }
  `;

  const bustFS = `
    precision mediump float;
    uniform sampler2D uColor;
    uniform sampler2D uData;
    uniform vec3 uLightDir;
    uniform vec2 uPointer;
    uniform float uTime;
    uniform float uMode; // 0.0 = sculpt, 1.0 = lidar
    uniform float uDark;
    uniform float uYaw;
    varying vec2 vUv;
    varying float vDepth;
    varying vec3 vWorldPos;

    void main() {
      vec4 col = texture2D(uColor, vUv);
      float bottomFade = smoothstep(0.0, 0.145, vUv.y);
      float alpha = col.a * bottomFade;
      if (alpha < 0.04) discard;

      vec3 data = texture2D(uData, vUv).rgb;
      float nx = (data.r * 2.0 - 1.0) * 1.35;
      float ny = (data.g * 2.0 - 1.0) * 1.35;
      float nz = sqrt(max(0.08, 1.0 - min(0.92, nx * nx + ny * ny)));
      vec3 n = normalize(vec3(nx, ny, nz));

      // Approximate view dir accounting for rotation
      vec3 v = normalize(vec3(-sin(uYaw) * 0.85, 0.04, cos(uYaw)));
      vec3 lKey = normalize(uLightDir);
      vec3 lRim = normalize(vec3(-uPointer.x * 1.4 - 0.6, uPointer.y * 0.7 + 0.5, 0.45));

      float diff = max(dot(n, lKey), 0.0);
      vec3 halfKey = normalize(lKey + v);
      float spec = pow(max(dot(n, halfKey), 0.0), 26.0);
      float fres = pow(1.0 - max(dot(n, v), 0.0), 2.35);
      float rim = max(dot(n, lRim), 0.0) * fres;

      vec3 emerald = uDark > 0.5 ? vec3(0.08, 0.82, 0.56) : vec3(0.02, 0.55, 0.38);
      vec3 sky = uDark > 0.5 ? vec3(0.24, 0.74, 0.98) : vec3(0.04, 0.46, 0.72);

      if (uMode < 0.5) {
        // Sculpted real-color 3D bust with restrained studio lighting + rim sheen
        float shade = mix(0.80, 1.08, diff);
        float ao = mix(0.85, 1.02, smoothstep(0.05, 0.68, vDepth));
        vec3 base = col.rgb * shade * ao;
        // Very subtle soft specular (never greasy on skin) + crisp emerald/sky 3D edge rim
        base += spec * mix(0.02, 0.05, uDark) * vec3(0.95, 0.98, 1.0);
        base += rim * mix(0.32, 0.64, uDark) * mix(emerald, sky, 0.45 + 0.55 * vUv.x);
        float keySweep = smoothstep(0.45, 1.0, dot(n, lKey)) * 0.055;
        base += keySweep * mix(sky, emerald, 0.5) * uDark;
        gl_FragColor = vec4(clamp(base, 0.0, 1.0), alpha);
      } else {
        // LiDAR / Neural Topographic Mesh Scan (rich dark sculpture in BOTH Dark & Light themes!)
        float lum = dot(col.rgb, vec3(0.299, 0.587, 0.114));
        vec3 shell = uDark > 0.5
          ? mix(vec3(0.025, 0.04, 0.065), vec3(0.075, 0.135, 0.19), diff * 0.72 + lum * 0.28)
          : mix(vec3(0.07, 0.095, 0.13), vec3(0.16, 0.22, 0.27), diff * 0.65 + lum * 0.35);

        // Crisp topographic depth elevation contours
        float zLines = abs(fract(vDepth * 24.0 - uTime * 0.18) - 0.5);
        float contour = 1.0 - smoothstep(0.0, 0.058, zLines);

        // Sleek narrow laser scan ring (never blows out hair/shirt!)
        float scanY = fract(uTime * 0.22);
        float scanBand = exp(-pow((vUv.y - scanY) * 24.0, 2.0));

        // Architectural 3D facial mesh grid lines
        float gx = 1.0 - smoothstep(0.0, 0.048, abs(fract(vUv.x * 44.0) - 0.5));
        float gy = 1.0 - smoothstep(0.0, 0.048, abs(fract(vUv.y * 46.0) - 0.5));
        float wire = max(gx, gy) * 0.2;

        vec3 lineEmerald = vec3(0.09, 0.85, 0.58);
        vec3 lineSky = vec3(0.22, 0.76, 0.99);
        vec3 photoHint = col.rgb * (uDark > 0.5 ? 0.18 : 0.22);
        vec3 c = shell + photoHint;
        c += wire * mix(lineSky, lineEmerald, 0.5);
        c += contour * mix(lineEmerald, lineSky, vUv.y) * 0.72;
        c += scanBand * (lineEmerald * 0.58 + vec3(0.14));
        c += fres * mix(lineEmerald, lineSky, 0.35) * 0.68;
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), alpha);
      }
    }
  `;

  // --- Program 2: Volumetric 3D Depth Particle Cloud (~20k points) ---
  const ptsVS = `
    precision mediump float;
    attribute vec3 aPos;
    attribute vec3 aCol;
    attribute float aAlpha;
    attribute float aSeed;
    uniform highp mat4 uProj;
    uniform highp mat4 uView;
    uniform float uTime;
    uniform vec2 uPointer;
    uniform float uDpr;
    uniform float uDark;
    varying vec3 vCol;
    varying float vAlpha;

    void main() {
      vec3 p = aPos;
      // Subtle living volumetric breath
      p.z += sin(uTime * 1.4 + aSeed * 12.0 + p.y * 3.0) * 0.012;
      // Interactive cursor magnetic wave ripple in true 3D depth
      vec2 delta = p.xy - vec2(uPointer.x * 0.75, uPointer.y * 0.75);
      float dist = length(delta);
      float wave = exp(-dist * dist * 7.5);
      p.z += wave * 0.095;
      p.xy += normalize(delta + vec2(0.0001)) * wave * 0.032;

      vec4 mv = uView * vec4(p, 1.0);
      gl_Position = uProj * mv;
      float size = (uDark > 0.5 ? 4.3 : 4.5) * uDpr * (3.55 / max(2.2, -mv.z));
      gl_PointSize = clamp(size, 1.8, 8.2);
      vCol = aCol;
      vAlpha = aAlpha;
    }
  `;

  const ptsFS = `
    precision mediump float;
    uniform float uDark;
    varying vec3 vCol;
    varying float vAlpha;

    void main() {
      vec2 c = gl_PointCoord - 0.5;
      float r = dot(c, c);
      if (r > 0.25) discard;
      float soft = smoothstep(0.25, 0.02, r);
      vec3 col = uDark > 0.5 ? vCol * 1.08 + vec3(0.02, 0.05, 0.04) : vCol * 0.92;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), soft * vAlpha * 0.95);
    }
  `;

  // --- Program 3: True 3D Orbital Depth Rings (depth-tested around the bust!) ---
  const ringVS = `
    attribute vec3 aPos;
    attribute float aPhase;
    uniform mat4 uProj;
    uniform mat4 uView;
    varying float vPhase;
    void main() {
      vPhase = aPhase;
      gl_Position = uProj * uView * vec4(aPos, 1.0);
    }
  `;

  const ringFS = `
    precision mediump float;
    uniform vec3 uColor;
    uniform float uAlpha;
    uniform float uTime;
    uniform float uDash;
    varying float vPhase;
    void main() {
      float pulse = 0.55 + 0.45 * sin(vPhase * 6.28318 - uTime * 1.25);
      float dash = uDash > 0.5 ? step(0.32, fract(vPhase * 28.0)) : 1.0;
      gl_FragColor = vec4(uColor, uAlpha * pulse * dash);
    }
  `;

  const progBust = link(bustVS, bustFS);
  const progPts = link(ptsVS, ptsFS);
  const progRing = link(ringVS, ringFS);
  if (!progBust || !progPts || !progRing) {
    stage.classList.add("is-fallback");
    return;
  }

  // --- Build Bust Grid Geometry (160 x 164 = 52k tris!) ---
  const SEG_X = 160;
  const SEG_Y = 164;
  const verts = new Float32Array((SEG_X + 1) * (SEG_Y + 1) * 2);
  let vi = 0;
  for (let iy = 0; iy <= SEG_Y; iy++) {
    const v = iy / SEG_Y;
    for (let ix = 0; ix <= SEG_X; ix++) {
      verts[vi++] = ix / SEG_X;
      verts[vi++] = v;
    }
  }
  const indices = new Uint16Array(SEG_X * SEG_Y * 6);
  let ii = 0;
  for (let iy = 0; iy < SEG_Y; iy++) {
    for (let ix = 0; ix < SEG_X; ix++) {
      const a = iy * (SEG_X + 1) + ix;
      const b = a + 1;
      const c = a + (SEG_X + 1);
      const d = c + 1;
      indices[ii++] = a; indices[ii++] = b; indices[ii++] = c;
      indices[ii++] = b; indices[ii++] = d; indices[ii++] = c;
    }
  }
  const bustVbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bustVbo);
  gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
  const bustIbo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bustIbo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

  // --- Build 3D Orbital Ribbon Rings Geometry (True thick quads, NOT 1px lines!) ---
  function createRingBuffer(radius, halfWidth, yPos, tiltX, tiltZ, segs = 128) {
    const data = new Float32Array((segs + 1) * 2 * 4);
    const cx = Math.cos(tiltX), sx = Math.sin(tiltX);
    const cz = Math.cos(tiltZ), sz = Math.sin(tiltZ);
    const rot = (r, t) => {
      const x = Math.cos(t) * r;
      const z = Math.sin(t) * r;
      const y1 = -z * sx;
      const z1 = z * cx;
      const x2 = x * cz - y1 * sz;
      const y2 = x * sz + y1 * cz;
      return [x2, y2 + yPos, z1];
    };
    let o = 0;
    for (let i = 0; i <= segs; i++) {
      const phase = i / segs;
      const t = phase * Math.PI * 2;
      const inner = rot(radius - halfWidth, t);
      const outer = rot(radius + halfWidth, t);
      data[o++] = inner[0]; data[o++] = inner[1]; data[o++] = inner[2]; data[o++] = phase;
      data[o++] = outer[0]; data[o++] = outer[1]; data[o++] = outer[2]; data[o++] = phase;
    }
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { buf, count: (segs + 1) * 2 };
  }

  // Concentric floating 3D pedestal rings framing the bust cleanly without crossing his face/shirt
  const ringPedestal = createRingBuffer(0.76, 0.0085, -0.57, 0.0, 0.0, 128);
  const ringPedestalInner = createRingBuffer(0.58, 0.0045, -0.57, 0.0, 0.0, 128);
  const ringHalo = createRingBuffer(0.92, 0.0055, -0.55, 0.12, -0.09, 128);

  // --- Load Color + Packed Normal/Depth Textures ---
  function loadImage(src) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => res(img);
      img.onerror = rej;
      img.src = src;
    });
  }

  function makeTexture(img, unit) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    return tex;
  }

  // --- Interaction & State ---
  let mode = "sculpt"; // "sculpt" | "particles" | "lidar"
  let texColor = null;
  let texData = null;
  let ptsVbo = null;
  let ptsCount = 0;
  let imgAspect = 937 / 960;

  let curYaw = 0, curPitch = 0;
  let targetYaw = 0, targetPitch = 0;
  let dragYaw = 0, dragPitch = 0;
  let isDragging = false;
  let dragStartX = 0, dragStartY = 0;
  let ptrX = 0, ptrY = 0;
  let curPtrX = 0, curPtrY = 0;
  let startTime = performance.now();
  let ready = false;
  let rafId = null;
  let isInView = true;

  function setMode(next) {
    mode = next;
    modeBtns.forEach((b) => {
      const active = b.dataset.mode === next;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    stage.dataset.mode = next;
    if (reduceMotion) renderFrame(0);
  }

  modeBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const target = modeBtns[(idx + dir + modeBtns.length) % modeBtns.length];
        target.focus();
        setMode(target.dataset.mode);
      }
    });
  });

  // Expose tiny debug hook for verification screenshots (read/set angle & mode cleanly)
  window.__PORTRAIT3D__ = {
    setMode,
    setView(yawRad, pitchRad = 0) {
      dragYaw = yawRad;
      dragPitch = pitchRad;
      targetYaw = yawRad;
      targetPitch = pitchRad;
      curYaw = yawRad;
      curPitch = pitchRad;
      renderFrame((performance.now() - startTime) * 0.001);
    },
    getState() {
      return { mode, ready, ptsCount, curYaw: +curYaw.toFixed(3), curPitch: +curPitch.toFixed(3) };
    }
  };

  function buildPointCloud(colorImg, dataImg) {
    const W = 172;
    const H = 176;
    const cCan = document.createElement("canvas");
    cCan.width = W; cCan.height = H;
    const cCtx = cCan.getContext("2d", { willReadFrequently: true });
    cCtx.drawImage(colorImg, 0, 0, W, H);
    const cData = cCtx.getImageData(0, 0, W, H).data;

    const dCan = document.createElement("canvas");
    dCan.width = W; dCan.height = H;
    const dCtx = dCan.getContext("2d", { willReadFrequently: true });
    dCtx.drawImage(dataImg, 0, 0, W, H);
    const dData = dCtx.getImageData(0, 0, W, H).data;

    const list = [];
    for (let y = 0; y < H; y++) {
      const v = 1.0 - y / (H - 1);
      const bottomFade = Math.min(1, Math.max(0, v / 0.14));
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const a = (cData[i + 3] / 255) * bottomFade;
        if (a < 0.22) continue;
        const u = x / (W - 1);
        const d = dData[i + 2] / 255;
        const px = (u - 0.5) * 1.44 * imgAspect;
        const py = (v - 0.5) * 1.44;
        const pz = (d - 0.68) * 0.44;
        list.push(
          px, py, pz,
          cData[i] / 255, cData[i + 1] / 255, cData[i + 2] / 255,
          a,
          Math.random()
        );
      }
    }
    ptsCount = list.length / 8;
    ptsVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ptsVbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.STATIC_DRAW);
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function drawRing(ring, proj, view, col, alpha, time, dashed) {
    gl.useProgram(progRing);
    gl.bindBuffer(gl.ARRAY_BUFFER, ring.buf);
    const locPos = gl.getAttribLocation(progRing, "aPos");
    const locPhase = gl.getAttribLocation(progRing, "aPhase");
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 3, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(locPhase);
    gl.vertexAttribPointer(locPhase, 1, gl.FLOAT, false, 16, 12);
    gl.uniformMatrix4fv(gl.getUniformLocation(progRing, "uProj"), false, proj);
    gl.uniformMatrix4fv(gl.getUniformLocation(progRing, "uView"), false, view);
    gl.uniform3fv(gl.getUniformLocation(progRing, "uColor"), col);
    gl.uniform1f(gl.getUniformLocation(progRing, "uAlpha"), alpha);
    gl.uniform1f(gl.getUniformLocation(progRing, "uTime"), time);
    gl.uniform1f(gl.getUniformLocation(progRing, "uDash"), dashed ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, ring.count);
  }

  function renderFrame(t) {
    if (!ready) return;
    resize();
    const dark = isDarkTheme() ? 1.0 : 0.0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const aspect = canvas.width / Math.max(1, canvas.height);

    // Subtle natural living 3D sway (±6° so face proportions stay crisp & un-pinched!)
    const autoYaw = !isDragging && !reduceMotion ? Math.sin(t * 0.52) * 0.105 : 0.0;
    const autoPitch = !isDragging && !reduceMotion ? Math.sin(t * 0.38 + 0.6) * 0.032 : 0.0;

    curYaw += (targetYaw + autoYaw - curYaw) * 0.095;
    curPitch += (targetPitch + autoPitch - curPitch) * 0.095;
    curPtrX += (ptrX - curPtrX) * 0.1;
    curPtrY += (ptrY - curPtrY) * 0.1;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // 85mm-equivalent studio portrait lens (FOV 0.41 rad) — ZERO wide-angle facial pinching!
    const proj = perspective(0.41, aspect, 0.5, 14.0);
    const view = modelViewMat(curYaw, curPitch, 3.68, -0.04);

    const emeraldCol = dark > 0.5 ? [0.10, 0.85, 0.58] : [0.02, 0.49, 0.34];
    const skyCol = dark > 0.5 ? [0.22, 0.76, 0.99] : [0.02, 0.42, 0.65];

    if (mode === "particles" && ptsVbo) {
      drawRing(ringPedestal, proj, view, emeraldCol, dark > 0.5 ? 0.58 : 0.48, t, false);
      drawRing(ringPedestalInner, proj, view, skyCol, dark > 0.5 ? 0.36 : 0.28, t * 0.8 + 1.0, true);
      drawRing(ringHalo, proj, view, skyCol, dark > 0.5 ? 0.42 : 0.32, t, true);

      gl.useProgram(progPts);
      gl.bindBuffer(gl.ARRAY_BUFFER, ptsVbo);
      const stride = 32;
      const aPos = gl.getAttribLocation(progPts, "aPos");
      const aCol = gl.getAttribLocation(progPts, "aCol");
      const aAlpha = gl.getAttribLocation(progPts, "aAlpha");
      const aSeed = gl.getAttribLocation(progPts, "aSeed");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(aCol);
      gl.vertexAttribPointer(aCol, 3, gl.FLOAT, false, stride, 12);
      gl.enableVertexAttribArray(aAlpha);
      gl.vertexAttribPointer(aAlpha, 1, gl.FLOAT, false, stride, 24);
      gl.enableVertexAttribArray(aSeed);
      gl.vertexAttribPointer(aSeed, 1, gl.FLOAT, false, stride, 28);

      gl.uniformMatrix4fv(gl.getUniformLocation(progPts, "uProj"), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(progPts, "uView"), false, view);
      gl.uniform1f(gl.getUniformLocation(progPts, "uTime"), t);
      gl.uniform2f(gl.getUniformLocation(progPts, "uPointer"), curPtrX, curPtrY);
      gl.uniform1f(gl.getUniformLocation(progPts, "uDpr"), dpr);
      gl.uniform1f(gl.getUniformLocation(progPts, "uDark"), dark);
      gl.drawArrays(gl.POINTS, 0, ptsCount);
    } else {
      // Displaced 3D Bust Mesh (Sculpt or LiDAR Scan)
      gl.useProgram(progBust);
      gl.bindBuffer(gl.ARRAY_BUFFER, bustVbo);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bustIbo);
      const locUv = gl.getAttribLocation(progBust, "aUv");
      gl.enableVertexAttribArray(locUv);
      gl.vertexAttribPointer(locUv, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texColor);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texData);

      gl.uniform1i(gl.getUniformLocation(progBust, "uColor"), 0);
      gl.uniform1i(gl.getUniformLocation(progBust, "uData"), 1);
      gl.uniformMatrix4fv(gl.getUniformLocation(progBust, "uProj"), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(progBust, "uView"), false, view);
      gl.uniform1f(gl.getUniformLocation(progBust, "uAspect"), imgAspect);
      gl.uniform1f(gl.getUniformLocation(progBust, "uDepthScale"), mode === "lidar" ? 0.34 : 0.25);
      gl.uniform3f(gl.getUniformLocation(progBust, "uLightDir"), curPtrX * 1.1 + 0.35, curPtrY * 0.75 + 0.45, 1.0);
      gl.uniform2f(gl.getUniformLocation(progBust, "uPointer"), curPtrX, curPtrY);
      gl.uniform1f(gl.getUniformLocation(progBust, "uTime"), t);
      gl.uniform1f(gl.getUniformLocation(progBust, "uMode"), mode === "lidar" ? 1.0 : 0.0);
      gl.uniform1f(gl.getUniformLocation(progBust, "uDark"), dark);
      gl.uniform1f(gl.getUniformLocation(progBust, "uYaw"), curYaw);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

      // True depth-tested 3D orbital ribbon rings wrapping both behind AND in front of the bust!
      drawRing(ringPedestal, proj, view, emeraldCol, dark > 0.5 ? 0.64 : 0.52, t, false);
      drawRing(ringPedestalInner, proj, view, skyCol, dark > 0.5 ? 0.4 : 0.34, t * 0.8 + 1.0, true);
      drawRing(ringHalo, proj, view, skyCol, dark > 0.5 ? 0.48 : 0.36, t, true);
    }
  }

  function loop(now) {
    if (!isInView) {
      rafId = null;
      return;
    }
    renderFrame((now - startTime) * 0.001);
    rafId = requestAnimationFrame(loop);
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    new IntersectionObserver(
      (entries) => {
        isInView = entries[0].isIntersecting;
        if (isInView && ready && rafId === null) rafId = requestAnimationFrame(loop);
      },
      { threshold: 0.01 }
    ).observe(stage);
  }

  // --- Pointer / Orbit Drag Handling ---
  stage.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    stage.setPointerCapture?.(e.pointerId);
    stage.classList.add("is-dragging");
  });

  stage.addEventListener("pointermove", (e) => {
    const rect = stage.getBoundingClientRect();
    ptrX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    ptrY = (0.5 - (e.clientY - rect.top) / rect.height) * 2;
    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      const maxYaw = mode === "particles" ? 1.05 : 0.52;
      dragYaw = Math.max(-maxYaw, Math.min(maxYaw, dragYaw + dx * 0.0075));
      dragPitch = Math.max(-0.30, Math.min(0.32, dragPitch + dy * 0.0055));
      targetYaw = dragYaw;
      targetPitch = dragPitch;
      if (reduceMotion) renderFrame(0);
    } else if (!reduceMotion) {
      targetYaw = dragYaw * 0.35 + ptrX * 0.22;
      targetPitch = dragPitch * 0.35 - ptrY * 0.11;
    }
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove("is-dragging");
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", () => {
    if (!isDragging) {
      ptrX = 0;
      ptrY = 0;
      targetYaw = 0;
      targetPitch = 0;
      dragYaw = 0;
      dragPitch = 0;
    }
  });

  // Boot textures
  Promise.all([
    loadImage("assets/anurag_portrait.webp"),
    loadImage("assets/anurag_3d_data.png")
  ])
    .then(([colorImg, dataImg]) => {
      imgAspect = colorImg.naturalWidth / Math.max(1, colorImg.naturalHeight);
      texColor = makeTexture(colorImg, 0);
      texData = makeTexture(dataImg, 1);
      buildPointCloud(colorImg, dataImg);
      ready = true;
      stage.classList.add("is-ready");
      if (fallbackImg) fallbackImg.setAttribute("aria-hidden", "true");
      renderFrame(0);
      if (!reduceMotion) rafId = requestAnimationFrame(loop);
    })
    .catch((err) => {
      console.error("Failed to load 3D portrait assets:", err);
      stage.classList.add("is-fallback");
    });

  // Re-render on theme change when reduced-motion disables loop
  window.addEventListener("resize", () => {
    if (ready && reduceMotion) renderFrame(0);
  });
  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    if (ready) requestAnimationFrame(() => renderFrame((performance.now() - startTime) * 0.001));
  });
}
