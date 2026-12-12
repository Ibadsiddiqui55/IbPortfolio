const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const revealItems = document.querySelectorAll(".reveal");
const yearTarget = document.querySelector("[data-year]");
const copyButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
const themePicker = document.querySelector("[data-theme-picker]");
const soundToggle = document.querySelector("[data-sound-toggle]");
const scrollProgress = document.querySelector(".scroll-progress");
const email = "ibadsiddiqui505@gmail.com";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============================================================
   Web Audio API Sound FX System
   ============================================================ */
let audioCtx = null;
let soundEnabled = localStorage.getItem("sound") === "on";

if (!soundEnabled) {
  document.body.classList.add("is-muted");
}

function getAudioCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function setSound(enabled) {
  soundEnabled = enabled;
  localStorage.setItem("sound", enabled ? "on" : "muted");
  document.body.classList.toggle("is-muted", !enabled);
  if (soundToggle) {
    soundToggle.setAttribute("aria-pressed", String(enabled));
    soundToggle.title = enabled ? "Turn sound effects off" : "Turn sound effects on";
  }
}

if (soundToggle) {
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.title = soundEnabled ? "Turn sound effects off" : "Turn sound effects on";
}

if (soundToggle) {
  soundToggle.addEventListener("click", () => {
    setSound(!soundEnabled);
    if (soundEnabled) {
      playSuccessSound();
    }
  });
}

// 2. Tactile 3D Holographic Card Flip Sound
function playCardFlipSound() {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Layer A: Friction/air sweep
  const sweepOsc = ctx.createOscillator();
  const sweepFilter = ctx.createBiquadFilter();
  const sweepGain = ctx.createGain();

  sweepOsc.type = "triangle";
  sweepOsc.frequency.setValueAtTime(260, now);
  sweepOsc.frequency.exponentialRampToValueAtTime(580, now + 0.06);
  sweepOsc.frequency.exponentialRampToValueAtTime(120, now + 0.16);

  sweepFilter.type = "lowpass";
  sweepFilter.frequency.setValueAtTime(1400, now);
  sweepFilter.frequency.exponentialRampToValueAtTime(400, now + 0.16);

  sweepGain.gain.setValueAtTime(0.07, now);
  sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

  sweepOsc.connect(sweepFilter);
  sweepFilter.connect(sweepGain);
  sweepGain.connect(ctx.destination);
  sweepOsc.start(now);
  sweepOsc.stop(now + 0.18);

  // Layer B: Tactile card snap/click
  const snapOsc = ctx.createOscillator();
  const snapGain = ctx.createGain();
  snapOsc.type = "sine";
  snapOsc.frequency.setValueAtTime(620, now + 0.03);
  snapOsc.frequency.exponentialRampToValueAtTime(90, now + 0.08);

  snapGain.gain.setValueAtTime(0.08, now + 0.03);
  snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

  snapOsc.connect(snapGain);
  snapGain.connect(ctx.destination);
  snapOsc.start(now + 0.03);
  snapOsc.stop(now + 0.09);

  // Layer C: High-tech crystal shimmer tail
  const shimmerOsc = ctx.createOscillator();
  const shimmerGain = ctx.createGain();
  shimmerOsc.type = "sine";
  shimmerOsc.frequency.setValueAtTime(1760, now + 0.05);
  shimmerGain.gain.setValueAtTime(0.035, now + 0.05);
  shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

  shimmerOsc.connect(shimmerGain);
  shimmerGain.connect(ctx.destination);
  shimmerOsc.start(now + 0.05);
  shimmerOsc.stop(now + 0.24);
}

// 3. Smooth Aerodynamic Page & Section Transition Sound
function playPageTransitionSound() {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(460, now + 0.08);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.18);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.exponentialRampToValueAtTime(400, now + 0.18);

  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

// 4. Subtle Micro Tick (Section change & typing)
function playKeyClick() {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(740 + Math.random() * 220, now);
  osc.frequency.exponentialRampToValueAtTime(140, now + 0.022);
  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.03);
}

// 5. Theme Switch Sound
function playThemeSound(isDark) {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  const startF = isDark ? 440 : 330;
  const endF = isDark ? 260 : 660;
  osc.frequency.setValueAtTime(startF, now);
  osc.frequency.exponentialRampToValueAtTime(endF, now + 0.14);
  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}

// 6. Action Success Chime (Email copy, CV download, hire easter egg)
function playSuccessSound() {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [587.33, 880].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = now + i * 0.08;
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.065, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  });
}

// 7. Counter Completion Ping
function playCounterDoneSound() {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(880, now);
  osc.frequency.exponentialRampToValueAtTime(1320, now + 0.12);
  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

/* Visual theme modes */
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const legacyTheme = savedTheme === "dark" ? "signal" : savedTheme === "light" ? "studio" : savedTheme;
  setTheme(legacyTheme || (prefersDark ? "signal" : "studio"));
}

function setTheme(theme) {
  const validThemes = ["studio", "paper", "signal"];
  const selectedTheme = validThemes.includes(theme) ? theme : "studio";
  document.documentElement.setAttribute("data-theme", selectedTheme);
  localStorage.setItem("theme", selectedTheme);
  if (themePicker) themePicker.value = selectedTheme;
}

if (themePicker) {
  themePicker.addEventListener("change", () => {
    setTheme(themePicker.value);
    playThemeSound(themePicker.value === "signal");
  });
}

initTheme();

function syncHeader() {
  if (header) {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
}

function closeNav() {
  if (nav) {
    nav.classList.remove("is-open");
  }
  if (navToggle) {
    navToggle.setAttribute("aria-expanded", "false");
  }
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeNav);
});

// Smooth scroll to target sections without appending hash to the URL
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

// Morph section dividers into view. Reduced-motion users see them in their final state.
const waveDividers = document.querySelectorAll(".wave-sep");
if (reduceMotion) {
  waveDividers.forEach((wave) => wave.classList.add("is-visible"));
} else if (waveDividers.length) {
  const waveObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  waveDividers.forEach((wave) => waveObserver.observe(wave));
}

// Project screenshots open in a dialog with selectable viewport widths.
const projectDialog = document.querySelector("[data-project-dialog]");
const previewContent = document.querySelector("[data-project-preview-content]");
const previewTitle = document.querySelector("[data-preview-title]");
const previewDescription = document.querySelector("[data-preview-description]");
const previewAddress = document.querySelector("[data-preview-address]");
const previewSizeStatus = document.querySelector("[data-preview-size-status]");
const previewSource = document.querySelector("[data-preview-source]");

function setProjectPreviewSize(size) {
  if (!previewContent) return;
  previewContent.dataset.size = size;
  document.querySelectorAll("[data-project-size]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.projectSize === size));
  });
  if (previewSizeStatus) previewSizeStatus.textContent = `${size === "mobile" ? "Phone" : size[0].toUpperCase() + size.slice(1)} · screenshot preview`;
}

if (projectDialog && previewContent) {
  document.querySelectorAll("[data-project-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      if (!card) return;
      const title = card.querySelector("h3")?.textContent?.trim() || "Project preview";
      const description = card.querySelector(".project-body > p")?.textContent?.trim() || "Project interface preview.";
      const source = card.querySelector(".project-actions a");
      const screenshot = card.querySelector(":scope > img");
      const visual = screenshot ? screenshot.cloneNode(true) : card.querySelector(":scope > .project-visual")?.cloneNode(true);
      previewTitle.textContent = title;
      previewDescription.textContent = description;
      previewAddress.textContent = `portfolio.preview / ${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
      previewContent.replaceChildren();
      if (visual) {
        if (visual.tagName === "IMG") {
          visual.removeAttribute("loading");
          visual.removeAttribute("width");
          visual.removeAttribute("height");
        }
        previewContent.appendChild(visual);
      }
      if (source) {
        previewSource.href = source.href;
        previewSource.textContent = source.textContent.trim();
        previewSource.hidden = false;
        previewSource.target = source.target || "_self";
        previewSource.rel = source.rel || "";
      } else {
        previewSource.hidden = true;
      }
      setProjectPreviewSize("desktop");
      projectDialog.showModal();
      playCardFlipSound();
    });
  });
  document.querySelector("[data-preview-close]")?.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
  document.querySelectorAll("[data-project-size]").forEach((button) => {
    button.addEventListener("click", () => {
      setProjectPreviewSize(button.dataset.projectSize);
      playPageTransitionSound();
    });
  });
}

// Scroll-led notes control a hand-built mini-site. Its width changes the actual layout.
const viewportLab = document.querySelector("[data-viewport-lab]");
const labSteps = document.querySelectorAll("[data-lab-step-card]");
const liveViewport = document.querySelector("[data-live-viewport]");
const labStatus = document.querySelector("[data-lab-status]");
let activeLabStep = 0;
let activeLabSize = "desktop";

function setLabStep(step) {
  activeLabStep = step;
  if (viewportLab) viewportLab.dataset.activeStep = String(step);
  labSteps.forEach((item) => item.classList.toggle("is-current", Number(item.dataset.labStepCard) === step));
  const names = ["Composition", "Transformation", "Interaction"];
  if (labStatus) labStatus.textContent = `${activeLabSize[0].toUpperCase() + activeLabSize.slice(1)} · ${names[step] || names[0]}`;
}

function setLabSize(size) {
  activeLabSize = size;
  if (liveViewport) liveViewport.dataset.size = size;
  document.querySelectorAll("[data-lab-size]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.labSize === size)));
  if (labStatus) labStatus.textContent = `${size[0].toUpperCase() + size.slice(1)} · ${["Composition", "Transformation", "Interaction"][activeLabStep]}`;
}

if (viewportLab && labSteps.length) {
  if (reduceMotion) {
    setLabStep(0);
  } else {
    const labObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setLabStep(Number(entry.target.dataset.labStepCard));
      });
    }, { threshold: 0.55, rootMargin: "-8% 0px -12% 0px" });
    labSteps.forEach((step) => labObserver.observe(step));
  }
  document.querySelectorAll("[data-lab-size]").forEach((button) => {
    button.addEventListener("click", () => { setLabSize(button.dataset.labSize); playPageTransitionSound(); });
  });
  document.querySelectorAll("[data-demo-save]").forEach((button) => {
    button.addEventListener("click", () => {
      const saved = button.getAttribute("aria-pressed") !== "true";
      document.querySelectorAll("[data-demo-save]").forEach((saveButton) => {
        saveButton.setAttribute("aria-pressed", String(saved));
        saveButton.innerHTML = saved ? 'Saved to collection <span aria-hidden="true">✓</span>' : 'Save this route <span aria-hidden="true">↗</span>';
      });
      const status = document.querySelector("[data-demo-status]");
      if (status) status.textContent = saved ? "Saved · 4 stops are ready for your next free afternoon" : "4 stops · 2.4 km · made for wandering";
      playSuccessSound();
    });
  });
}

// Context-aware cursor accent, limited to the project cards on a mouse or trackpad.
const contextCursor = document.querySelector("[data-context-cursor]");
const contextCursorLabel = document.querySelector("[data-context-cursor-label]");
if (contextCursor && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
  document.body.classList.add("has-context-cursor");
  document.addEventListener("pointermove", (event) => {
    contextCursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    const card = event.target.closest?.(".project-card");
    if (!card) {
      contextCursor.classList.remove("is-active");
      return;
    }
    contextCursor.classList.add("is-active");
    const control = event.target.closest?.("[data-project-preview], .project-actions a");
    contextCursorLabel.textContent = control?.hasAttribute("data-project-preview") ? "PREVIEW" : control ? "OPEN" : "EXPLORE";
  });
  document.addEventListener("pointerleave", () => contextCursor.classList.remove("is-active"));
}


function syncActiveNav() {
  let current = null;
  const isBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 50);

  if (isBottom && sections.length > 0) {
    current = sections[sections.length - 1];
  } else {
    for (const section of sections) {
      if (section.offsetTop <= window.scrollY + 140) {
        current = section;
      }
    }
  }

  navLinks.forEach((link) => {
    const isActive = current && link.getAttribute("href") === `#${current.id}`;
    link.classList.toggle("is-active", Boolean(isActive));
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => observer.observe(item));

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      if (copyStatus) copyStatus.textContent = "Email copied.";
    } catch (error) {
      if (copyStatus) copyStatus.textContent = email;
    }
  });
}

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

/* ============================================================
   Scroll Progress Indicator
   ============================================================ */
function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}

/* ============================================================
   Hero Typewriter Role Animation
   ============================================================ */
const typewriterElement = document.querySelector("[data-typewriter]");
if (typewriterElement) {
  const roles = [
    "Full Stack Developer in Training",
    "BSCS Student @ Bahria University",
    "Software Engineer & Problem Solver",
    "Java · C++ · Python · JavaScript"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  if (reduceMotion) {
    typewriterElement.textContent = roles[0];
  } else {
    function typeRole() {
      const current = roles[roleIndex];
      if (isDeleting) {
        typewriterElement.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
      } else {
        typewriterElement.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 80;
      }

      if (!isDeleting && charIndex === current.length) {
        typeSpeed = 1900;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 400;
      }

      setTimeout(typeRole, typeSpeed);
    }

    setTimeout(typeRole, 1600);
  }
}

/* ============================================================
   Interactive 3D Background Engine (3D Wave Grid + Polyhedra)
   ============================================================ */
const canvas = document.getElementById("hero-canvas");
if (canvas && !reduceMotion) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let mouseX = 0;
  let mouseY = 0;
  let targetCamX = 0;
  let targetCamY = 0;
  let camX = 0;
  let camY = 0;
  let animTime = 0;
  let animId = null;

  function resizeCanvas() {
    if (!canvas.parentElement) return;
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    mouseX = (e.clientX - rect.left - width / 2) / (width / 2);
    mouseY = (e.clientY - rect.top - height / 2) / (height / 2);
    targetCamX = mouseX * 80;
    targetCamY = mouseY * 45;
  });

  // 3D Math Helper: Rotate point [x, y, z] by angles rx, ry, rz
  function rotate3D(p, rx, ry, rz) {
    let [x, y, z] = p;
    // Rotate X
    const y1 = y * Math.cos(rx) - z * Math.sin(rx);
    const z1 = y * Math.sin(rx) + z * Math.cos(rx);
    // Rotate Y
    const x2 = x * Math.cos(ry) + z1 * Math.sin(ry);
    const z2 = -x * Math.sin(ry) + z1 * Math.cos(ry);
    // Rotate Z
    const x3 = x2 * Math.cos(rz) - y1 * Math.sin(rz);
    const y3 = x2 * Math.sin(rz) + y1 * Math.cos(rz);
    return [x3, y3, z2];
  }

  // 3D Perspective Projection Helper
  function project3D(x, y, z, fov, cx, cy) {
    const scale = fov / (fov + z);
    return {
      x: cx + x * scale,
      y: cy + y * scale,
      scale: scale,
      visible: z > -fov + 10
    };
  }

  // Define 3D Icosahedron Geometry
  const phi = (1 + Math.sqrt(5)) / 2;
  const icoRawVertices = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ];
  const icoScale = 65;
  const icoVertices = icoRawVertices.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [(x / len) * icoScale, (y / len) * icoScale, (z / len) * icoScale];
  });

  // Find edges for Icosahedron (connected if distance matches edge length)
  const icoEdges = [];
  const edgeDistThreshold = (2 / Math.hypot(1, phi, 0)) * icoScale * 1.15;
  for (let i = 0; i < icoVertices.length; i++) {
    for (let j = i + 1; j < icoVertices.length; j++) {
      const d = Math.hypot(
        icoVertices[i][0] - icoVertices[j][0],
        icoVertices[i][1] - icoVertices[j][1],
        icoVertices[i][2] - icoVertices[j][2]
      );
      if (d <= edgeDistThreshold) {
        icoEdges.push([i, j]);
      }
    }
  }

  // Define 3D Floating Cube Geometry
  const cubeScale = 38;
  const cubeVertices = [
    [-cubeScale, -cubeScale, -cubeScale],
    [ cubeScale, -cubeScale, -cubeScale],
    [ cubeScale,  cubeScale, -cubeScale],
    [-cubeScale,  cubeScale, -cubeScale],
    [-cubeScale, -cubeScale,  cubeScale],
    [ cubeScale, -cubeScale,  cubeScale],
    [ cubeScale,  cubeScale,  cubeScale],
    [-cubeScale,  cubeScale,  cubeScale]
  ];
  const cubeEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];

  let rot1 = { x: 0.3, y: 0.4, z: 0.1 };
  let rot2 = { x: 0.1, y: 0.2, z: 0.5 };

  function render3DScene() {
    if (width === 0 || height === 0) {
      animId = requestAnimationFrame(render3DScene);
      return;
    }

    // Check if hero is visible on screen to save performance
    const heroRect = canvas.getBoundingClientRect();
    if (heroRect.bottom < 0) {
      animId = requestAnimationFrame(render3DScene);
      return;
    }

    if (!reduceMotion) {
      animTime += 0.016;
      camX += (targetCamX - camX) * 0.05;
      camY += (targetCamY - camY) * 0.05;
      rot1.x += 0.007;
      rot1.y += 0.011;
      rot1.z += 0.004;
      rot2.x -= 0.009;
      rot2.y += 0.008;
      rot2.z += 0.005;
    }

    ctx.clearRect(0, 0, width, height);

    /* ----------------------------------------------------
       Layer 1: 3D Undulating Perspective Wave Matrix
       ---------------------------------------------------- */
    const fov = 380;
    const cx = width / 2 + camX;
    const cy = height * 0.52 + camY;
    const gridCols = 26;
    const gridRows = 22;
    const colSpacing = 68;
    const rowSpacing = 42;
    const startX = -((gridCols - 1) * colSpacing) / 2;
    const startZ = 60;

    // Calculate grid vertices in 3D
    const projectedGrid = [];
    for (let r = 0; r < gridRows; r++) {
      projectedGrid[r] = [];
      const z = startZ + r * rowSpacing;
      for (let c = 0; c < gridCols; c++) {
        const x = startX + c * colSpacing;
        const wave1 = Math.sin(x * 0.006 + animTime * 1.5) * 24;
        const wave2 = Math.cos(z * 0.008 + animTime * 1.2) * 20;
        const wave3 = Math.sin((x + z) * 0.004 + animTime * 0.8) * 16;
        const y = 140 + wave1 + wave2 + wave3;
        const proj = project3D(x, y, z, fov, cx, cy);
        projectedGrid[r][c] = { proj, z };
      }
    }

    // Draw transverse (X-direction) grid lines
    for (let r = 0; r < gridRows; r++) {
      ctx.beginPath();
      let started = false;
      const rowZ = projectedGrid[r][0].z;
      const alpha = Math.max(0, (1 - (rowZ - startZ) / (gridRows * rowSpacing)) * 0.38);

      for (let c = 0; c < gridCols; c++) {
        const pt = projectedGrid[r][c].proj;
        if (pt.visible) {
          if (!started) {
            ctx.moveTo(pt.x, pt.y);
            started = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
      }
      ctx.strokeStyle = `rgba(15, 143, 131, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Draw longitudinal (Z-direction) grid lines & pulse nodes
    for (let c = 0; c < gridCols; c++) {
      ctx.beginPath();
      let started = false;
      for (let r = 0; r < gridRows; r++) {
        const pt = projectedGrid[r][c].proj;
        if (pt.visible) {
          if (!started) {
            ctx.moveTo(pt.x, pt.y);
            started = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
      }
      ctx.strokeStyle = `rgba(15, 143, 131, 0.16)`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Glowing vertex dots at select grid intersections
      if (c % 2 === 0) {
        for (let r = 0; r < gridRows; r += 2) {
          const pt = projectedGrid[r][c].proj;
          const nodeZ = projectedGrid[r][c].z;
          const dotAlpha = Math.max(0, (1 - nodeZ / 800) * 0.65);
          if (dotAlpha > 0.05 && pt.visible) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, Math.max(1, 2.2 * pt.scale), 0, Math.PI * 2);
            ctx.fillStyle = (r + c) % 4 === 0
              ? `rgba(215, 166, 74, ${dotAlpha * 0.9})`
              : `rgba(119, 240, 222, ${dotAlpha})`;
            ctx.fill();
          }
        }
      }
    }

    /* ----------------------------------------------------
       Layer 2: Floating 3D Geometric Polyhedra
       ---------------------------------------------------- */
    // Shape 1: 3D Icosahedron on right/center side
    const icoPos = {
      x: width * 0.28 - camX * 0.6,
      y: -height * 0.08 - camY * 0.6 + Math.sin(animTime * 0.9) * 14,
      z: 160
    };
    const projIco = icoVertices.map((v) => {
      const rot = rotate3D(v, rot1.x, rot1.y, rot1.z);
      return project3D(icoPos.x + rot[0], icoPos.y + rot[1], icoPos.z + rot[2], fov, cx, cy);
    });

    // Draw Icosahedron Edges
    for (const [i, j] of icoEdges) {
      const p1 = projIco[i];
      const p2 = projIco[j];
      if (p1.visible && p2.visible) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = "rgba(119, 240, 222, 0.4)";
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
    }

    // Draw Icosahedron Vertices
    for (const p of projIco) {
      if (p.visible) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(215, 166, 74, 0.85)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(15, 143, 131, 0.25)";
        ctx.fill();
      }
    }

    // Shape 2: Floating 3D Tech Cube on left/upper side
    const cubePos = {
      x: -width * 0.32 - camX * 0.4,
      y: -height * 0.18 - camY * 0.4 + Math.cos(animTime * 0.8) * 16,
      z: 220
    };
    const projCube = cubeVertices.map((v) => {
      const rot = rotate3D(v, rot2.x, rot2.y, rot2.z);
      return project3D(cubePos.x + rot[0], cubePos.y + rot[1], cubePos.z + rot[2], fov, cx, cy);
    });

    // Draw Cube Edges
    for (const [i, j] of cubeEdges) {
      const p1 = projCube[i];
      const p2 = projCube[j];
      if (p1.visible && p2.visible) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = "rgba(49, 95, 189, 0.42)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    // Draw Cube Vertices
    for (const p of projCube) {
      if (p.visible) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(119, 240, 222, 0.85)";
        ctx.fill();
      }
    }

    animId = requestAnimationFrame(render3DScene);
  }

  render3DScene();
}


/* ============================================================
   Animated Quick Facts Statistics Counters
   ============================================================ */
const counterElements = document.querySelectorAll("[data-counter]");
if (counterElements.length > 0) {
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute("data-counter"));
        const decimals = parseInt(el.getAttribute("data-counter-decimals") || "0", 10);
        const suffix = el.hasAttribute("data-counter-suffix")
          ? el.getAttribute("data-counter-suffix")
          : (decimals > 0 ? "+" : "");
        if (reduceMotion) {
          el.textContent = `${target.toFixed(decimals)}${suffix}`;
          obs.unobserve(el);
          return;
        }
        const duration = 1500;
        const startTime = performance.now();

        function stepCounter(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const current = (target * easeOut).toFixed(decimals);
          el.textContent = `${current}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(stepCounter);
          } else {
            el.textContent = `${target.toFixed(decimals)}${suffix}`;
          }
        }

        requestAnimationFrame(stepCounter);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.25 });

  counterElements.forEach((el) => counterObserver.observe(el));
}

/* ============================================================
   Email Copy Action & Year Target
   ============================================================ */
/* ============================================================
   Developer Terminal Engine (MIS-CLI)
   ============================================================ */
const termForm = document.querySelector("[data-term-form]");
const termInput = document.querySelector("[data-term-input]");
const termBody = document.querySelector("[data-term-body]");
const termClear = document.querySelector("[data-term-clear]");
const quickChips = document.querySelectorAll(".quick-chip");

const commandHistory = [];
let historyIndex = -1;

function escapeHTML(value) {
  const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, (character) => replacements[character]);
}

const CLI_COMMANDS = {
  help: () => `
<div class="term-output">
  <span class="term-greeting">MIS-CLI Available Commands:</span>
  <pre>
  <span class="term-cmd" data-cmd="about">about</span>          - Short background & bio
  <span class="term-cmd" data-cmd="skills">skills</span>         - Technical languages, tools & databases
  <span class="term-cmd" data-cmd="projects">projects</span>       - View featured projects & repo links
  <span class="term-cmd" data-cmd="journey">journey</span>        - Education, internship & achievements
  <span class="term-cmd" data-cmd="contact">contact</span>        - Email, phone, LinkedIn & GitHub
  <span class="term-cmd" data-cmd="theme signal">theme [studio|paper|signal]</span> - Change visual mode
  <span class="term-cmd" data-cmd="sound on">sound [on|off]</span> - Toggle Web Audio synthesizer
  <span class="term-cmd" data-cmd="download-cv">download-cv</span>    - Download résumé PDF
  <span class="term-cmd" data-cmd="clear">clear</span>          - Clear terminal output
  <span class="term-cmd" data-cmd="sudo hire-ibad">sudo hire-ibad</span> - [Recommended] Fast-track recruiter action
  </pre>
</div>`,

  about: () => `
<div class="term-output">
  <span class="term-greeting">Muhammad Ibad Siddiqui</span>
  <p>BS Computer Science student at Bahria University Karachi Campus (Graduation: 2028).</p>
  <p>Passionate full stack developer with practical experience across Java (Swing/JDBC), C++, Python, JavaScript/Node.js, MongoDB, Microsoft Access, and EMU8086 Assembly.</p>
  <p>Current CGPA: <strong class="term-warning">3.43</strong> | Seeking internship or junior software roles.</p>
</div>`,

  skills: () => `
<div class="term-output">
  <span class="term-greeting">Technical Skillset:</span>
  <pre>
  [Languages]   : C++, Java, Python, JavaScript (ES6+), Assembly (EMU8086), HTML5, CSS3
  [Backend/Web] : Node.js, Express, MongoDB, REST APIs, Object-Oriented Design, DSA
  [GUI/Desktop] : Java Swing (JFrame), Qt, C++ Console Engine
  [Databases]   : MS SQL Server, MongoDB, MS Access, JDBC
  [Tools/Ops]   : Git, GitHub, VS Code, EMU8086, Office/Spreadsheets
  </pre>
</div>`,

  projects: () => `
<div class="term-output">
  <span class="term-greeting">Selected Projects:</span>
  <pre>
  1. <strong class="term-success">Scientific Calculator EMU8086</strong> (Assembly)
     Arithmetic, trig, log & bitwise calculations using lookup tables.
     Link: <a href="https://github.com/Ibadsiddiqui55/Scientific-Calculator-EMU8086-ASM" target="_blank" rel="noopener noreferrer" class="term-cmd">View source</a>

  2. <strong class="term-success">Curavet</strong> (Web + MongoDB)
     Animal care web platform built with software project management hierarchy.
     Link: <a href="mailto:ibadsiddiqui505@gmail.com?subject=Curavet%20project" class="term-cmd">Ask me about Curavet</a>

  3. <strong class="term-success">ATM Simulator</strong> (Java JFrame + MS Access)
     Banking simulation with PIN security, withdraw, deposit & mini slip receipts.
     Link: <a href="https://github.com/Ibadsiddiqui55/ATM-system-java" target="_blank" rel="noopener noreferrer" class="term-cmd">View source</a>

  4. <strong class="term-success">Vending Machine Simulator</strong> (C++ OOP)
     Role-based system (customer, stock manager, admin) with persistent file I/O.
     Link: <a href="https://github.com/Ibadsiddiqui55/vending-machine-cpp" target="_blank" rel="noopener noreferrer" class="term-cmd">View source</a>
  </pre>
</div>`,

  journey: () => `
<div class="term-output">
  <span class="term-greeting">Career & Academic Journey:</span>
  <pre>
  [2024 - 2028] : BSCS at Bahria University Karachi Campus (CGPA: 3.43)
  [2022 - 2023] : Research Intern at Whales College (UK University Analysis Reports)
  [2026]        : Participant - DevDay: Vibe Coding (FAST University)
  [2026]        : Participant - Coder's Clash: Vibe Coding (Bahria University)
  [2025]        : Participant - Coder's Clash: Speed Programming (Bahria University)
  [2017 - 2022] : O Levels at Head Start School System (Grade: 78.5)
  </pre>
</div>`,

  contact: () => `
<div class="term-output">
  <span class="term-greeting">Contact Channels:</span>
  <pre>
  Email    : <a href="mailto:ibadsiddiqui505@gmail.com" class="term-cmd">ibadsiddiqui505@gmail.com</a>
  Phone    : <a href="tel:+923308797503" class="term-cmd">+92 330 8797503</a>
  LinkedIn : <a href="https://www.linkedin.com/in/muhammad-ibad-siddiqui-93921440b" target="_blank" rel="noopener noreferrer" class="term-cmd">linkedin.com/in/muhammad-ibad-siddiqui</a>
  GitHub   : <a href="https://github.com/Ibadsiddiqui55" target="_blank" rel="noopener noreferrer" class="term-cmd">github.com/Ibadsiddiqui55</a>
  Location : Karachi, Pakistan (Open to Remote/Hybrid)
  </pre>
</div>`,

  "download-cv": () => {
    const link = document.createElement("a");
    link.href = "assets/Muhammad_Ibad_Siddiqui_CV.pdf";
    link.download = "Muhammad_Ibad_Siddiqui_CV.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    playSuccessSound();
    return `<div class="term-output term-success">Initiating résumé PDF download: Muhammad_Ibad_Siddiqui_CV.pdf ... [Done]</div>`;
  },

  "sudo hire-ibad": () => {
    playSuccessSound();
    return `
<div class="term-output">
  <pre class="term-success">
  ======================================================
  [ACCESS GRANTED]: EXCELLENT DECISION!
  ======================================================
  Muhammad Ibad Siddiqui is enthusiastic, fast-learning,
  and ready to contribute to your engineering team.

  Direct email link: <a href="mailto:ibadsiddiqui505@gmail.com?subject=Interview%20Invitation%20-%20Muhammad%20Ibad" class="term-cmd">Click to Email Ibad Directly</a>
  Phone / WhatsApp : +92 330 8797503
  ======================================================
  </pre>
</div>`;
  },

  date: () => `<div class="term-output">${new Date().toString()}</div>`,

  clear: () => {
    termBody.innerHTML = "";
    return "";
  }
};

function executeCommand(rawCmd) {
  const clean = rawCmd.trim();
  if (!clean) return;

  commandHistory.push(clean);
  historyIndex = commandHistory.length;

  // Echo command line
  const lineEcho = document.createElement("div");
  lineEcho.className = "term-line";
  const linePrompt = document.createElement("span");
  linePrompt.className = "term-prompt";
  linePrompt.textContent = "guest@ibad:~$";
  const commandEcho = document.createElement("span");
  commandEcho.className = "term-cmd-echo";
  commandEcho.textContent = clean;
  lineEcho.append(linePrompt, document.createTextNode(" "), commandEcho);
  termBody.appendChild(lineEcho);

  const parts = clean.split(" ");
  const base = parts[0].toLowerCase();
  const arg = parts.slice(1).join(" ").toLowerCase();

  let responseHtml = "";

  if (clean.toLowerCase() === "sudo hire-ibad" || clean.toLowerCase() === "hire") {
    responseHtml = CLI_COMMANDS["sudo hire-ibad"]();
  } else if (base === "theme") {
    const aliases = { dark: "signal", d: "signal", light: "studio", l: "studio" };
    const nextTheme = aliases[arg] || arg;
    if (["studio", "paper", "signal"].includes(nextTheme)) {
      setTheme(nextTheme);
      playThemeSound(nextTheme === "signal");
      responseHtml = `<div class="term-output term-success">Visual mode changed to ${nextTheme.toUpperCase()}.</div>`;
    } else {
      responseHtml = `<div class="term-output term-warning">Usage: theme [studio|paper|signal]</div>`;
    }
  } else if (base === "sound") {
    if (arg === "on" || arg === "1") {
      setSound(true);
      playSuccessSound();
      responseHtml = `<div class="term-output term-success">Web Audio sound effects ENABLED.</div>`;
    } else if (arg === "off" || arg === "0") {
      setSound(false);
      responseHtml = `<div class="term-output term-warning">Sound effects MUTED.</div>`;
    } else {
      responseHtml = `<div class="term-output term-warning">Usage: sound [on|off]</div>`;
    }
  } else if (base === "echo") {
    responseHtml = `<div class="term-output">${escapeHTML(parts.slice(1).join(" ") || "")}</div>`;
  } else if (base === "cat" && (arg === "cv.txt" || arg === "resume.txt")) {
    responseHtml = CLI_COMMANDS.about() + CLI_COMMANDS.skills();
  } else if (CLI_COMMANDS[base]) {
    const res = CLI_COMMANDS[base]();
    if (typeof res === "string") {
      responseHtml = res;
    }
  } else {
    responseHtml = `<div class="term-output term-error">Command not recognized: '${escapeHTML(clean)}'. Type <span class="term-cmd" data-cmd="help">help</span> for a list of available commands.</div>`;
  }

  if (responseHtml) {
    const resLine = document.createElement("div");
    resLine.className = "term-line";
    resLine.innerHTML = responseHtml;
    termBody.appendChild(resLine);
  }

  termBody.scrollTop = termBody.scrollHeight;
}

if (termForm && termInput && termBody) {
  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = termInput.value;
    termInput.value = "";
    executeCommand(val);
  });

  termInput.addEventListener("keydown", (e) => {
    playKeyClick();

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        termInput.value = commandHistory[historyIndex] || "";
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        termInput.value = commandHistory[historyIndex] || "";
      } else {
        historyIndex = commandHistory.length;
        termInput.value = "";
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const current = termInput.value.trim().toLowerCase();
      const allCmds = Object.keys(CLI_COMMANDS).concat(["theme", "sound", "echo"]);
      const match = allCmds.find((c) => c.startsWith(current));
      if (match) {
        termInput.value = match;
      }
    }
  });

  if (termClear) {
    termClear.addEventListener("click", () => {
      termBody.innerHTML = "";
      playKeyClick();
    });
  }

  // Quick suggestion chips
  quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      if (cmd) {
        termInput.value = cmd;
        executeCommand(cmd);
        playKeyClick();
      }
    });
  });

  // Clicking any .term-cmd in terminal outputs runs it
  termBody.addEventListener("click", (e) => {
    const cmdEl = e.target.closest("[data-cmd]");
    if (cmdEl) {
      const cmd = cmdEl.getAttribute("data-cmd");
      if (cmd) {
        termInput.value = cmd;
        executeCommand(cmd);
        playKeyClick();
      }
    }
  });
}

/* ============================================================
   Initial Sync & Scroll Listeners
   ============================================================ */
syncHeader();
syncActiveNav();
updateScrollProgress();

window.addEventListener("scroll", () => {
  syncHeader();
  syncActiveNav();
  updateScrollProgress();
}, { passive: true });
