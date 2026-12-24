(() => {
  const root = document.documentElement;

  /* ---------- 1. THEME (DARK / BEIGE / LIGHT) & PALETTE PERSISTENCE ---------- */
  const savedTheme = localStorage.getItem("ss-theme") || "beige";
  const savedPalette = localStorage.getItem("ss-palette") || "hyrule";
  root.setAttribute("data-theme", savedTheme);
  root.setAttribute("data-palette", savedPalette);

  const themeButtons = document.querySelectorAll(".theme-btn");
  const paletteButtons = document.querySelectorAll(".palette-btn");

  const syncThemeButtons = (theme) => {
    themeButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.themeSet === theme);
    });
  };
  syncThemeButtons(savedTheme);

  const syncPaletteButtons = (palette) => {
    paletteButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.palette === palette);
    });
  };
  syncPaletteButtons(savedPalette);

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.themeSet;
      root.setAttribute("data-theme", next);
      localStorage.setItem("ss-theme", next);
      syncThemeButtons(next);
    });
  });

  /* ---------- 2. EASTER EGG SYSTEM (8 SITE-WIDE SECRETS) ---------- */
  const TOTAL_SECRETS = 8;
  const secretsFound = new Set(JSON.parse(localStorage.getItem("ss-secrets-v3") || "[]"));
  const secretPips = document.querySelectorAll(".secret-pip");
  const secretsCount = document.getElementById("secretsCount");
  const toast = document.getElementById("toast");
  const toastEyebrow = document.getElementById("toastEyebrow");
  const toastTitle = document.getElementById("toastTitle");
  const toastBody = document.getElementById("toastBody");
  const phantomFlash = document.getElementById("phantomFlash");
  let toastTimer = null;

  const showToast = (eyebrow, title, body) => {
    if (!toast) return;
    toastEyebrow.textContent = eyebrow;
    toastTitle.textContent = title;
    toastBody.textContent = body;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4400);
  };

  const renderSecrets = () => {
    const count = secretsFound.size;
    secretPips.forEach((pip, idx) => {
      pip.classList.toggle("is-found", idx < count);
    });
    if (secretsCount) {
      secretsCount.textContent = `${count}/${TOTAL_SECRETS}`;
    }
  };
  renderSecrets();

  const unlockSecret = (id, title, body) => {
    if (secretsFound.has(id)) return;
    secretsFound.add(id);
    localStorage.setItem("ss-secrets-v3", JSON.stringify([...secretsFound]));
    renderSecrets();
    const isComplete = secretsFound.size === TOTAL_SECRETS;
    showToast(
      isComplete
        ? `ALL ${TOTAL_SECRETS} / ${TOTAL_SECRETS} SECRETS FOUND`
        : `SECRET FOUND · ${secretsFound.size} / ${TOTAL_SECRETS}`,
      title,
      isComplete ? `${body} You discovered every single Easter egg on the site!` : body
    );
  };

  // Secret 1: Persona 5 PHANTOM palette
  paletteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const palette = btn.dataset.palette;
      root.setAttribute("data-palette", palette);
      localStorage.setItem("ss-palette", palette);
      syncPaletteButtons(palette);

      if (palette === "phantom") {
        if (phantomFlash) {
          phantomFlash.classList.remove("is-active");
          void phantomFlash.offsetWidth;
          phantomFlash.classList.add("is-active");
        }
        unlockSecret(
          "phantom",
          "Looking cool, Joker.",
          "Calling card sent — PHANTOM palette activated."
        );
      }
    });
  });

  // Secret 2: Interactive 3D Globe × Handheld Console (SAI-01 Portable)
  const consoleShell = document.getElementById("consoleShell");
  const consoleModePill = document.getElementById("consoleModePill");
  const consoleHint = document.getElementById("consoleHint");
  const consoleBtnA = document.getElementById("consoleBtnA");
  const consoleBtnB = document.getElementById("consoleBtnB");
  const labelBtnB = document.getElementById("labelBtnB");
  const globePane = document.getElementById("globePane");
  const projectsPane = document.getElementById("projectsPane");
  const globeCanvas = document.getElementById("heroGlobe");
  const globeCityEl = document.getElementById("globeCity");
  const globeCoordsEl = document.getElementById("globeCoords");

  const cartIndex = document.getElementById("cartIndex");
  const cartStatus = document.getElementById("cartStatus");
  const cartTitle = document.getElementById("cartTitle");
  const cartDesc = document.getElementById("cartDesc");
  const cartTags = document.getElementById("cartTags");
  const cartLink = document.getElementById("cartLink");

  const cartridges = [
    {
      key: "bhajamisai",
      index: "01 / 04",
      status: "LIVE ON GITHUB",
      title: "ISai Bhajan Studio",
      desc: "Community-driven platform for Sathya Sai Bhajans with 3,600+ songs, search, and custom playlists.",
      tags: ["Python", "3,600+ Songs"],
      url: "https://github.com/pasumarr/isai-bhajan-studio",
      urlLabel: "Open Repo ↗"
    },
    {
      key: "studyhub",
      index: "02 / 04",
      status: "COMING UP",
      title: "StudyHub",
      desc: "A focused workspace built for organizing Waterloo & Laurier study sessions, notes, and course prep.",
      tags: ["Coming Up", "Student Tool"],
      url: "#projects",
      urlLabel: "View Section ↓"
    },
    {
      key: "pokemon",
      index: "03 / 04",
      status: "LIVE ON GITHUB",
      title: "Pokémon Match Predictor",
      desc: "Custom neural network built from scratch in Python & NumPy with hand-coded backpropagation.",
      tags: ["Python", "NumPy", "From Scratch"],
      url: "https://github.com/pasumarr/match-predictor",
      urlLabel: "Open Repo ↗"
    },
    {
      key: "godot",
      index: "04 / 04",
      status: "COMING UP",
      title: "Some Godot Game",
      desc: "Hands-on game dev sandbox in Godot—experimenting with movement feel, physics, and game loops.",
      tags: ["Coming Up", "Godot Engine"],
      url: "#projects",
      urlLabel: "View Section ↓"
    }
  ];

  let consoleMode = "globe"; // "globe" | "projects"
  let activeCartIdx = 0;

  const renderCartridge = () => {
    const c = cartridges[activeCartIdx];
    if (!c) return;
    if (cartIndex) cartIndex.textContent = c.index;
    if (cartStatus) cartStatus.textContent = c.status;
    if (cartTitle) cartTitle.textContent = c.title;
    if (cartDesc) cartDesc.textContent = c.desc;
    if (cartTags) cartTags.innerHTML = c.tags.map((t) => `<span>${t}</span>`).join("");
    if (cartLink) {
      cartLink.href = c.url;
      cartLink.textContent = c.urlLabel;
      cartLink.target = c.url.startsWith("http") ? "_blank" : "_self";
    }
  };
  renderCartridge();

  // Subtle 3D Apple-style tilt on the handheld shell
  consoleShell?.addEventListener("pointermove", (e) => {
    if (e.target === globeCanvas && e.buttons > 0) return;
    const rect = consoleShell.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -9;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
    consoleShell.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
  });
  consoleShell?.addEventListener("pointerleave", () => {
    consoleShell.style.transform = "rotateX(0deg) rotateY(0deg)";
  });

  if (globeCanvas) {
    const ctx = globeCanvas.getContext("2d");
    const DEG = Math.PI / 180;

    const cities = [
      { id: "waterloo", name: "WATERLOO · HOME BASE", lat: 43.47, lon: -80.54, coords: "43.47° N · 80.54° W", home: true },
      { id: "seattle", name: "SEATTLE · USA", lat: 47.61, lon: -122.33, coords: "47.61° N · 122.33° W" },
      { id: "vancouver", name: "VANCOUVER · CANADA", lat: 49.28, lon: -123.12, coords: "49.28° N · 123.12° W" },
      { id: "toronto", name: "TORONTO · CANADA", lat: 43.65, lon: -79.38, coords: "43.65° N · 79.38° W" },
      { id: "cancun", name: "CANCÚN · MEXICO", lat: 21.16, lon: -86.85, coords: "21.16° N · 86.85° W" },
      { id: "nyc", name: "NEW YORK · USA", lat: 40.71, lon: -74.01, coords: "40.71° N · 74.01° W" },
      { id: "sf", name: "SAN FRANCISCO · USA", lat: 37.77, lon: -122.42, coords: "37.77° N · 122.42° W" },
      { id: "banff", name: "BANFF · CANADA", lat: 51.18, lon: -115.57, coords: "51.18° N · 115.57° W" },
      { id: "gc", name: "GRAND CANYON · USA", lat: 36.11, lon: -112.11, coords: "36.11° N · 112.11° W" },
      { id: "portland", name: "PORTLAND · USA", lat: 45.52, lon: -122.68, coords: "45.52° N · 122.68° W" },
      { id: "calgary", name: "CALGARY · CANADA", lat: 51.05, lon: -114.07, coords: "51.05° N · 114.07° W" },
      { id: "vijayawada", name: "VIJAYAWADA · INDIA", lat: 16.51, lon: 80.65, coords: "16.51° N · 80.65° E" },
      { id: "hyderabad", name: "HYDERABAD · INDIA", lat: 17.39, lon: 78.49, coords: "17.39° N · 78.49° E" },
      { id: "kerala", name: "KERALA · INDIA", lat: 10.85, lon: 76.27, coords: "10.85° N · 76.27° E" }
    ];

    const regionStops = [
      { lon: -80.54, lat: 36, city: cities[0] },
      { lon: -120, lat: 44, city: cities[7] },
      { lon: 79, lat: 17, city: cities[12] },
      { lon: -86.85, lat: 21.16, city: cities[4] }
    ];
    let regionIdx = 0;

    // Build real Earth equirectangular texture from Natural Earth 110m coastlines (window.WORLD_LAND)
    const TEX_W = 1024;
    const TEX_H = 512;
    const earthTexCanvas = document.createElement("canvas");
    earthTexCanvas.width = TEX_W;
    earthTexCanvas.height = TEX_H;
    const etx = earthTexCanvas.getContext("2d");

    // Deep realistic ocean gradient (slightly richer navy near poles, vibrant ocean blue mid-latitudes)
    const oceanGrad = etx.createLinearGradient(0, 0, 0, TEX_H);
    oceanGrad.addColorStop(0.0, "#1d4b6f");
    oceanGrad.addColorStop(0.18, "#164e7a");
    oceanGrad.addColorStop(0.5, "#156396");
    oceanGrad.addColorStop(0.82, "#164e7a");
    oceanGrad.addColorStop(1.0, "#1d4b6f");
    etx.fillStyle = oceanGrad;
    etx.fillRect(0, 0, TEX_W, TEX_H);

    // Subtle ocean bathymetry bands & graticule
    etx.strokeStyle = "rgba(180, 224, 255, 0.14)";
    etx.lineWidth = 1;
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = ((90 - lat) / 180) * TEX_H;
      etx.beginPath();
      etx.moveTo(0, y);
      etx.lineTo(TEX_W, y);
      etx.stroke();
    }
    for (let lon = -150; lon <= 180; lon += 30) {
      const x = ((lon + 180) / 360) * TEX_W;
      etx.beginPath();
      etx.moveTo(x, 0);
      etx.lineTo(x, TEX_H);
      etx.stroke();
    }

    // Paint real Natural Earth continents with latitude-based biome colors (forests, deserts, ice caps)
    const biomeGrad = etx.createLinearGradient(0, 0, 0, TEX_H);
    biomeGrad.addColorStop(0.0, "#e2ebf0");
    biomeGrad.addColorStop(0.09, "#d3dfe6");
    biomeGrad.addColorStop(0.15, "#5c8c5e");
    biomeGrad.addColorStop(0.28, "#4c8a52");
    biomeGrad.addColorStop(0.39, "#7d9c58");
    biomeGrad.addColorStop(0.46, "#3c7e47");
    biomeGrad.addColorStop(0.54, "#3b7c46");
    biomeGrad.addColorStop(0.66, "#8aa05e");
    biomeGrad.addColorStop(0.76, "#5d8757");
    biomeGrad.addColorStop(0.86, "#dce5eb");
    biomeGrad.addColorStop(1.0, "#eaf1f5");

    const landRings = Array.isArray(window.WORLD_LAND) ? window.WORLD_LAND : [];
    const drawAllRings = () => {
      landRings.forEach((ring) => {
        if (!ring || ring.length < 3) return;
        etx.beginPath();
        for (let i = 0; i < ring.length; i += 1) {
          const x = ((ring[i][0] + 180) / 360) * TEX_W;
          const y = ((90 - ring[i][1]) / 180) * TEX_H;
          if (i === 0) etx.moveTo(x, y);
          else etx.lineTo(x, y);
        }
        etx.closePath();
        etx.fill();
        etx.stroke();
      });
    };

    // Soft coastal shallow-water halo
    etx.save();
    etx.strokeStyle = "rgba(88, 194, 224, 0.45)";
    etx.lineWidth = 4.5;
    etx.lineJoin = "round";
    etx.fillStyle = "rgba(88, 194, 224, 0.25)";
    drawAllRings();
    etx.restore();

    // Actual crisp landmass fill + shoreline edge
    etx.save();
    etx.fillStyle = biomeGrad;
    etx.strokeStyle = "rgba(215, 240, 220, 0.45)";
    etx.lineWidth = 1;
    etx.lineJoin = "round";
    drawAllRings();
    etx.restore();

    // Cache equirectangular texture RGBA bytes for super-fast 3D sphere shading
    const texData = etx.getImageData(0, 0, TEX_W, TEX_H).data;

    // Precompute sphere pixel buffer (320×320 shaded disk composited crisply onto 640×640 canvas)
    const SPHERE_RES = 320;
    const SPHERE_R = 148;
    const SPHERE_C = SPHERE_RES / 2;
    const sphereCanvas = document.createElement("canvas");
    sphereCanvas.width = SPHERE_RES;
    sphereCanvas.height = SPHERE_RES;
    const sctx = sphereCanvas.getContext("2d");
    const sphereImg = sctx.createImageData(SPHERE_RES, SPHERE_RES);
    const outPixels = sphereImg.data;

    // Precompute unit normal + lighting factor per visible pixel inside the sphere
    const diskPixels = [];
    const lx = -0.42;
    const ly = 0.42;
    const lz = 0.80;
    for (let py = 0; py < SPHERE_RES; py += 1) {
      const y2 = (SPHERE_C - py) / SPHERE_R;
      const y2Sq = y2 * y2;
      if (y2Sq > 1) continue;
      for (let px = 0; px < SPHERE_RES; px += 1) {
        const x1 = (px - SPHERE_C) / SPHERE_R;
        const rSq = x1 * x1 + y2Sq;
        if (rSq > 1) continue;
        const z2 = Math.sqrt(1 - rSq);
        const idx = (py * SPHERE_RES + px) * 4;
        const ndotl = Math.max(0, x1 * lx + y2 * ly + z2 * lz);
        const shade = 0.34 + 0.72 * ndotl;
        const rim = Math.pow(1 - z2, 2.8);
        // Subtle specular ocean/atmosphere glint
        const hx = lx;
        const hy = ly;
        const hz = lz + 1;
        const hlen = Math.hypot(hx, hy, hz);
        const spec = Math.pow(Math.max(0, (x1 * hx + y2 * hy + z2 * hz) / hlen), 24) * 0.24;
        diskPixels.push(idx, x1, y2, z2, shade, rim, spec);
      }
    }

    const latLonToVec = (lat, lon) => {
      const phi = (90 - lat) * DEG;
      const theta = (lon + 180) * DEG;
      return {
        x: -Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta)
      };
    };

    const cityVecs = cities.map((c) => ({ ...c, vec: latLonToVec(c.lat, c.lon) }));
    const homeVec = cityVecs[0].vec;

    let rotY = (-80.54 + 90) * DEG;
    let rotX = 28 * DEG;
    let velY = 0.0028;
    let velX = 0;
    let targetRotY = null;
    let targetRotX = null;
    let dragging = false;
    let lastPx = 0;
    let lastPy = 0;
    let hoveredCity = null;
    let selectedCity = cities[0];
    let hasInteractedGlobe = false;

    const project = (v, rY, rX, cx, cy, rad) => {
      const cosY = Math.cos(rY);
      const sinY = Math.sin(rY);
      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.x * sinY + v.z * cosY;
      const cosX = Math.cos(rX);
      const sinX = Math.sin(rX);
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;
      return { x: cx + x1 * rad, y: cy - y2 * rad, z: z2 };
    };

    const setHud = (city) => {
      if (!city) return;
      if (globeCityEl) globeCityEl.textContent = city.name;
      if (globeCoordsEl) globeCoordsEl.textContent = city.coords;
    };

    const triggerGlobeSecret = () => {
      if (hasInteractedGlobe) return;
      hasInteractedGlobe = true;
      unlockSecret(
        "compass",
        "SAI-01 Portable Unlocked",
        "Tested the interactive 3D Globe & Project Console."
      );
    };

    const flyToRegion = (idx) => {
      regionIdx = (idx + regionStops.length) % regionStops.length;
      const stop = regionStops[regionIdx];
      targetRotY = (stop.lon + 90) * DEG;
      targetRotX = stop.lat * DEG;
      velY = 0;
      velX = 0;
      selectedCity = stop.city;
      setHud(selectedCity);
      triggerGlobeSecret();
    };

    // Physical Console Button A: Switch between 3D GLOBE and PROJECTS
    consoleBtnA?.addEventListener("click", () => {
      consoleMode = consoleMode === "globe" ? "projects" : "globe";
      if (globePane) globePane.hidden = consoleMode !== "globe";
      if (projectsPane) projectsPane.hidden = consoleMode !== "projects";
      if (consoleModePill) consoleModePill.textContent = consoleMode === "globe" ? "3D GLOBE" : "PROJECTS";
      if (labelBtnB) labelBtnB.textContent = consoleMode === "globe" ? "HOME" : "NOTES";
      if (consoleHint) consoleHint.textContent = consoleMode === "globe" ? "DRAG GLOBE · PRESS A" : "PRESS B FOR NOTES";
      triggerGlobeSecret();
    });

    // Physical Console Button B: Home Base (Globe) or Open Project Notes (Projects)
    consoleBtnB?.addEventListener("click", () => {
      triggerGlobeSecret();
      if (consoleMode === "globe") {
        flyToRegion(0);
      } else {
        const currentKey = cartridges[activeCartIdx]?.key;
        const btn = document.querySelector(`[data-open-project="${currentKey}"]`);
        btn?.click();
      }
    });

    // Physical Console D-Pad
    document.querySelectorAll(".dpad-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = btn.dataset.dpad;
        triggerGlobeSecret();
        if (consoleMode === "projects") {
          if (dir === "right" || dir === "down") {
            activeCartIdx = (activeCartIdx + 1) % cartridges.length;
          } else {
            activeCartIdx = (activeCartIdx - 1 + cartridges.length) % cartridges.length;
          }
          renderCartridge();
          return;
        }
        // In 3D Globe mode: Left/Right jumps between regions; Up/Down tilts latitude
        if (dir === "right") flyToRegion(regionIdx + 1);
        else if (dir === "left") flyToRegion(regionIdx - 1);
        else if (dir === "up") {
          targetRotX = null;
          rotX = Math.max(-0.95, rotX - 0.25);
        } else if (dir === "down") {
          targetRotX = null;
          rotX = Math.min(0.95, rotX + 0.25);
        }
      });
    });

    globeCanvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      targetRotY = null;
      targetRotX = null;
      lastPx = e.clientX;
      lastPy = e.clientY;
      globeCanvas.setPointerCapture(e.pointerId);
      triggerGlobeSecret();
    });

    globeCanvas.addEventListener("pointermove", (e) => {
      const rect = globeCanvas.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * globeCanvas.width;
      const my = ((e.clientY - rect.top) / rect.height) * globeCanvas.height;

      if (dragging) {
        const dx = e.clientX - lastPx;
        const dy = e.clientY - lastPy;
        lastPx = e.clientX;
        lastPy = e.clientY;
        velY = -dx * 0.0085;
        velX = dy * 0.0065;
        rotY += velY;
        rotX = Math.max(-1.05, Math.min(1.05, rotX + velX));
        return;
      }

      const cx = globeCanvas.width / 2;
      const cy = globeCanvas.height / 2 - 18;
      const rad = globeCanvas.width * 0.35;
      let nearest = null;
      let minDist = 28;
      cityVecs.forEach((c) => {
        const p = project(c.vec, rotY, rotX, cx, cy, rad);
        if (p.z > 0.05) {
          const d = Math.hypot(p.x - mx, p.y - my);
          if (d < minDist) {
            minDist = d;
            nearest = c;
          }
        }
      });
      hoveredCity = nearest;
      setHud(hoveredCity || selectedCity);
    });

    const endDrag = () => {
      dragging = false;
    };
    globeCanvas.addEventListener("pointerup", endDrag);
    globeCanvas.addEventListener("pointercancel", endDrag);

    const drawGlobe = (now) => {
      if (consoleMode === "globe") {
        const style = getComputedStyle(document.documentElement);
        const accent = style.getPropertyValue("--accent").trim() || "#d8b36a";
        const secondary = style.getPropertyValue("--secondary").trim() || "#5ce1e6";
        const text = style.getPropertyValue("--text").trim() || "#f2efe8";
        const surface = style.getPropertyValue("--surface").trim() || "#191c18";
        const isDark = root.getAttribute("data-theme") === "dark";

        const w = globeCanvas.width;
        const h = globeCanvas.height;
        const cx = w / 2;
        const cy = h / 2 - 18;
        const rad = w * 0.35;

        if (!dragging) {
          if (targetRotY !== null && targetRotX !== null) {
            let diffY = ((targetRotY - rotY + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
            rotY += diffY * 0.085;
            rotX += (targetRotX - rotX) * 0.085;
            if (Math.abs(diffY) < 0.004 && Math.abs(targetRotX - rotX) < 0.004) {
              targetRotY = null;
              targetRotX = null;
              velY = 0.002;
            }
          } else {
            rotY += velY;
            rotX = Math.max(-1.05, Math.min(1.05, rotX + velX));
            velY = velY * 0.96 + 0.0024 * 0.04;
            velX *= 0.92;
          }
        }

        ctx.clearRect(0, 0, w, h);

        // Soft outer atmospheric Fresnel halo glow behind Earth
        const haloGrad = ctx.createRadialGradient(cx, cy, rad * 0.9, cx, cy, rad * 1.18);
        haloGrad.addColorStop(0, "rgba(74, 178, 255, 0.34)");
        haloGrad.addColorStop(0.55, "rgba(74, 178, 255, 0.12)");
        haloGrad.addColorStop(1, "rgba(74, 178, 255, 0)");
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 1.18, 0, Math.PI * 2);
        ctx.fillStyle = haloGrad;
        ctx.fill();

        // Render true 3D orthographic sunlit Earth into sphereCanvas
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const invDeg = 180 / Math.PI;
        const lonScale = TEX_W / 360;
        const latScale = TEX_H / 180;
        const cloudShift = Math.floor((now * 0.008) % TEX_W);

        for (let i = 0; i < diskPixels.length; i += 7) {
          const idx = diskPixels[i];
          const x1 = diskPixels[i + 1];
          const y2 = diskPixels[i + 2];
          const z2 = diskPixels[i + 3];
          const shade = diskPixels[i + 4];
          const rim = diskPixels[i + 5];
          const spec = diskPixels[i + 6];

          // Inverse rotate X then Y back to world unit vector
          const vy = y2 * cosX + z2 * sinX;
          const z1 = -y2 * sinX + z2 * cosX;
          const vx = x1 * cosY + z1 * sinY;
          const vz = -x1 * sinY + z1 * cosY;

          const lat = Math.asin(vy > 1 ? 1 : vy < -1 ? -1 : vy) * invDeg;
          let lon = Math.atan2(vz, -vx) * invDeg - 180;
          if (lon < -180) lon += 360;
          else if (lon >= 180) lon -= 360;

          const tx = Math.floor((lon + 180) * lonScale) & 1023;
          let ty = Math.floor((90 - lat) * latScale);
          if (ty < 0) ty = 0;
          else if (ty >= TEX_H) ty = TEX_H - 1;
          const tidx = (ty * TEX_W + tx) * 4;

          // Subtle animated wispy cloud streaks drifting eastward
          const cxCloud = (tx + cloudShift) & 1023;
          const cWave =
            Math.sin(cxCloud * 0.025 + Math.cos(ty * 0.05) * 2.2) *
            Math.cos(ty * 0.042 + cxCloud * 0.011);
          const cloudAlpha = cWave > 0.56 ? (cWave - 0.56) * 0.72 : 0;

          const tr = texData[tidx] * (1 - cloudAlpha) + 245 * cloudAlpha;
          const tg = texData[tidx + 1] * (1 - cloudAlpha) + 250 * cloudAlpha;
          const tb = texData[tidx + 2] * (1 - cloudAlpha) + 255 * cloudAlpha;

          // Apply sunlight shading, Fresnel atmosphere rim, and subtle specular glint
          let r = tr * shade + 100 * rim * 0.65 + 255 * spec;
          let g = tg * shade + 195 * rim * 0.78 + 255 * spec;
          let b = tb * shade + 255 * rim * 0.95 + 255 * spec;

          outPixels[idx] = r > 255 ? 255 : r;
          outPixels[idx + 1] = g > 255 ? 255 : g;
          outPixels[idx + 2] = b > 255 ? 255 : b;
          outPixels[idx + 3] = 255;
        }
        sctx.putImageData(sphereImg, 0, 0);

        // Composite Earth onto the Retina display canvas clipped to a razor-sharp circle
        const drawScale = rad / SPHERE_R;
        const drawSize = SPHERE_RES * drawScale;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.clip();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(sphereCanvas, cx - drawSize / 2, cy - drawSize / 2, drawSize, drawSize);
        ctx.restore();

        // Crisp subtle orbital calibration ring & rim highlight
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? "rgba(130, 210, 255, 0.45)" : "rgba(21, 99, 150, 0.42)";
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, rad * 1.11, 0, Math.PI * 2);
        ctx.setLineDash([4, 10]);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.3;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);

        const arcDestinations = [cityVecs[1], cityVecs[4], cityVecs[6], cityVecs[7], cityVecs[12], cityVecs[13]];
        const pulsePhase = (now * 0.00055) % 1;

        arcDestinations.forEach((dest, idx) => {
          const steps = 28;
          ctx.beginPath();
          let drew = false;
          let pulsePt = null;
          const localPhase = (pulsePhase + idx * 0.17) % 1;

          for (let i = 0; i <= steps; i += 1) {
            const t = i / steps;
            const ix = homeVec.x * (1 - t) + dest.vec.x * t;
            const iy = homeVec.y * (1 - t) + dest.vec.y * t;
            const iz = homeVec.z * (1 - t) + dest.vec.z * t;
            const len = Math.hypot(ix, iy, iz) || 1;
            const lift = 1 + Math.sin(t * Math.PI) * 0.22;
            const pt = project({ x: (ix / len) * lift, y: (iy / len) * lift, z: (iz / len) * lift }, rotY, rotX, cx, cy, rad);

            if (Math.abs(t - localPhase) < 0.04 && pt.z > -0.1) {
              pulsePt = pt;
            }

            if (pt.z > -0.12) {
              if (!drew) {
                ctx.moveTo(pt.x, pt.y);
                drew = true;
              } else {
                ctx.lineTo(pt.x, pt.y);
              }
            } else {
              drew = false;
            }
          }
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.globalAlpha = 0.52;
          ctx.stroke();

          if (pulsePt) {
            ctx.beginPath();
            ctx.arc(pulsePt.x, pulsePt.y, 4.2, 0, Math.PI * 2);
            ctx.fillStyle = secondary;
            ctx.globalAlpha = 0.95;
            ctx.fill();
          }
        });

        cityVecs.forEach((c) => {
          const p = project(c.vec, rotY, rotX, cx, cy, rad);
          if (p.z < -0.05) return;
          const isHighlighted = (hoveredCity && hoveredCity.id === c.id) || (selectedCity && selectedCity.id === c.id);
          const pulse = 1 + Math.sin(now * 0.005 + c.lat) * 0.25;

          ctx.beginPath();
          ctx.arc(p.x, p.y, (c.home || isHighlighted ? 12 : 7.5) * pulse, 0, Math.PI * 2);
          ctx.fillStyle = c.home ? secondary : accent;
          ctx.globalAlpha = isHighlighted ? 0.34 : 0.2;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, c.home || isHighlighted ? 5.5 : 3.8, 0, Math.PI * 2);
          ctx.fillStyle = c.home ? secondary : accent;
          ctx.globalAlpha = 0.95;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = 0.95;
          ctx.fill();
        });

        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(drawGlobe);
    };
    requestAnimationFrame(drawGlobe);
  }

  // Secret 3: About section Greeting / Languages switcher (EN, TE, ES, JP only)
  const greetingBtn = document.getElementById("greetingBtn");
  const greetingText = document.getElementById("greetingText");
  const greetingLang = document.getElementById("greetingLang");
  const greetings = [
    { text: "Hey there!", lang: "EN" },
    { text: "నమస్కారం!", lang: "TE" },
    { text: "¡Hola!", lang: "ES" },
    { text: "ようこそ！", lang: "JP" }
  ];
  let greetingIdx = 0;
  const visitedLangs = new Set(["EN"]);

  greetingBtn?.addEventListener("click", () => {
    greetingIdx = (greetingIdx + 1) % greetings.length;
    const current = greetings[greetingIdx];
    visitedLangs.add(current.lang);
    if (greetingText && greetingLang) {
      greetingText.textContent = current.text;
      greetingLang.textContent = current.lang;
    }
    if (visitedLangs.size === greetings.length) {
      unlockSecret(
        "polyglot",
        "Polyglot Ear Unlocked",
        "Cycled through English, Telugu, Spanish, and Japanese."
      );
    }
  });

  // Secret 4: Projects — Some Godot Game prototype build trigger
  const godotTrigger = document.getElementById("godotTrigger");
  godotTrigger?.addEventListener("click", () => {
    unlockSecret(
      "godot",
      "Hidden Dev Build Found",
      "Spotted the secret Godot prototype index in Projects."
    );
  });

  // Secret 5: Worlds — Pikachu triple-tap in Smash picker
  let pikachuTaps = 0;
  const fighterPills = document.querySelectorAll(".fighter-pill");
  const fighterNote = document.getElementById("fighterNote");
  const smashCard = document.querySelector(".world-card--smash");
  const fighterCopy = {
    joker: "Joker — Rebel's Guard, Arsene comebacks, maximum style.",
    pikachu: "Pikachu — Quick Attack edgeguards & undisputed #1 Pokémon (iykyk)."
  };

  fighterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const fighter = pill.dataset.fighter;
      fighterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      if (fighterNote && fighterCopy[fighter]) {
        fighterNote.textContent = fighterCopy[fighter];
      }
      if (fighter === "pikachu") {
        pikachuTaps += 1;
        if (pikachuTaps >= 3) {
          smashCard?.classList.add("is-sparking");
          setTimeout(() => smashCard?.classList.remove("is-sparking"), 1400);
          unlockSecret(
            "pikachu",
            "Pika-Volt Overcharge ⚡",
            "Absolute favorite Pokémon confirmed (iykyk)."
          );
        }
      }
    });
  });

  // Secret 6: Worlds — Avatar 4 Elements cycle (Water -> Earth -> Fire -> Air)
  const avatarOrder = ["water", "earth", "fire", "air"];
  let avatarStep = 0;
  const elementBtns = document.querySelectorAll(".element-btn");
  const avatarCard = document.querySelector(".world-card--avatar");

  elementBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const el = btn.dataset.element;
      if (el === avatarOrder[avatarStep]) {
        btn.classList.add("is-lit");
        avatarStep += 1;
        if (avatarStep === avatarOrder.length) {
          avatarCard?.classList.add("is-sparking");
          setTimeout(() => avatarCard?.classList.remove("is-sparking"), 1600);
          unlockSecret(
            "avatar",
            "Avatar State Unlocked",
            "Water. Earth. Fire. Air. All four elements in cycle."
          );
        }
      } else {
        // Reset sequence unless restarting from Water
        elementBtns.forEach((b) => b.classList.remove("is-lit"));
        if (el === "water") {
          btn.classList.add("is-lit");
          avatarStep = 1;
        } else {
          avatarStep = 0;
        }
      }
    });
  });

  // Secret 7: Food & Life — Pani Puri badge click
  const paniPuriBtn = document.getElementById("paniPuriBtn");
  paniPuriBtn?.addEventListener("click", () => {
    unlockSecret(
      "panipuri",
      "Pani Puri Supremacy",
      "Crispy shell, spicy mint water, zero regrets."
    );
  });

  // Secret 8: Places — Reveal hidden Pin 00 (Waterloo Home Base)
  const pinsSecretBtn = document.getElementById("pinsSecretBtn");
  const waterlooCard = document.getElementById("waterlooCard");
  let waterlooUnlocked = secretsFound.has("waterloo");
  if (waterlooUnlocked && waterlooCard) {
    waterlooCard.hidden = false;
  }

  pinsSecretBtn?.addEventListener("click", () => {
    waterlooUnlocked = true;
    if (waterlooCard) {
      waterlooCard.hidden = false;
    }
    unlockSecret(
      "waterloo",
      "Pin 00: Home Base Found",
      "Unlocked Waterloo, Ontario in your travel log."
    );
  });

  // Hint button cycles clues for remaining secrets
  const hintBtn = document.getElementById("hintBtn");
  const hints = [
    { id: "compass", text: "Hero: Spin the interactive 3D globe or click one of its region chips." },
    { id: "phantom", text: "Palette Dock: Switch to Persona 5's PHANTOM mode." },
    { id: "polyglot", text: "01 About: Click the Greeting row a few times to switch languages." },
    { id: "godot", text: "02 Projects: Click the '04 / PRJ' label on the Godot card." },
    { id: "pikachu", text: "03 Worlds: Tap Pikachu in the Smash picker three times." },
    { id: "avatar", text: "03 Worlds: Click the Avatar elements in cycle order — Water, Earth, Fire, Air." },
    { id: "panipuri", text: "04 Food & Life: Pay respect to the PANI PURI FOR LIFE badge." },
    { id: "waterloo", text: "05 Places: Click '13 pins' in the subtitle to reveal Pin 00." }
  ];
  let hintIdx = 0;

  hintBtn?.addEventListener("click", () => {
    const remaining = hints.filter((h) => !secretsFound.has(h.id));
    if (remaining.length === 0) {
      showToast("ALL SECRETS FOUND", "8 / 8 Complete", "You found every hidden Easter egg across the site.");
      return;
    }
    const clue = remaining[hintIdx % remaining.length];
    hintIdx += 1;
    showToast("HINT", `${TOTAL_SECRETS - remaining.length}/${TOTAL_SECRETS} discovered`, clue.text);
  });

  /* ---------- 3. ROTATING HERO TAGLINE ---------- */
  const rotatingText = document.getElementById("rotatingText");
  const lines = [
    "Building small weird things & learning in public.",
    "First-year Math/BBA double degree (Waterloo & Laurier) — figuring it out as I go.",
    "AI, accents, languages, Starbucks coffee, and pani puri for life.",
    "Joker & Pikachu main (iykyk)."
  ];
  let lineIndex = 0;

  if (rotatingText) {
    setInterval(() => {
      rotatingText.classList.add("is-fading");
      setTimeout(() => {
        lineIndex = (lineIndex + 1) % lines.length;
        rotatingText.textContent = lines[lineIndex];
        rotatingText.classList.remove("is-fading");
      }, 300);
    }, 4200);
  }

  /* ---------- 4. MOBILE NAV ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  menuToggle?.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- 5. SCROLL PROGRESS + ACTIVE NAV + FREE-ROAMING ELECTRIC COMPANION ---------- */
  const progressBar = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".site-nav a[data-nav]");
  const voltStage = document.getElementById("voltStage");
  const pokeballDock = document.getElementById("pokeballDock");
  const playModeToggle = document.getElementById("playModeToggle");
  const voltCarrier = document.getElementById("voltCarrier");
  const voltBuddy = document.getElementById("voltBuddy");
  const voltFlip = document.getElementById("voltFlip");
  const voltMoveTag = document.getElementById("voltMoveTag");
  const voltTrail = document.getElementById("voltTrail");
  let playMode = sessionStorage.getItem("ss-play-mode") === "on";

  const sectionFlavor = {
    home: { move: "idle", label: "EXPLORING" },
    about: { move: "quick-attack", label: "QUICK ATTACK" },
    projects: { move: "iron-tail", label: "IRON TAIL" },
    worlds: { move: "thunderbolt", label: "THUNDERBOLT ⚡" },
    "off-clock": { move: "happy", label: "PANI PURI HOP" },
    places: { move: "agility", label: "AGILITY" },
    contact: { move: "volt-tackle", label: "VOLT TACKLE ⚡" }
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentSectionId = "home";

  // Spawn tiny fading golden footstep sparks while sprinting
  const spawnSpark = (x, y) => {
    if (!playMode || !voltTrail || prefersReducedMotion) return;
    const dot = document.createElement("span");
    dot.className = "volt-spark-dot";
    dot.style.left = `${x + (Math.random() * 14 - 7)}px`;
    dot.style.top = `${y + (Math.random() * 8 - 4)}px`;
    voltTrail.appendChild(dot);
    setTimeout(() => dot.remove(), 660);
  };

  // Spawn sky-blue wind puffs behind Aang's air scooter
  const spawnWindPuff = (x, y) => {
    if (!playMode || !voltTrail || prefersReducedMotion) return;
    const puff = document.createElement("span");
    puff.className = "volt-wind-particle";
    puff.style.left = `${x + (Math.random() * 10 - 5)}px`;
    puff.style.top = `${y + (Math.random() * 8 - 4)}px`;
    voltTrail.appendChild(puff);
    setTimeout(() => puff.remove(), 710);
  };

  // Spawn Poké Ball summon/recall red-white beam ring
  const spawnBallBurst = (x, y) => {
    if (!playMode || !voltTrail || prefersReducedMotion) return;
    const ring = document.createElement("span");
    ring.className = "volt-burst-ring";
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    voltTrail.appendChild(ring);
    setTimeout(() => ring.remove(), 520);
  };

  // Spawn floating duo speech bubble
  const spawnSpeech = (x, y, text) => {
    if (!playMode || !voltTrail || prefersReducedMotion) return;
    const tag = document.createElement("span");
    tag.className = "volt-speech-pop";
    tag.textContent = text;
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    voltTrail.appendChild(tag);
    setTimeout(() => tag.remove(), 1420);
  };

  // Spawn floating hearts while being petted
  const spawnHeart = (x, y) => {
    if (!playMode || !voltTrail || prefersReducedMotion) return;
    const heart = document.createElement("span");
    heart.className = "volt-heart-particle";
    heart.textContent = "♥";
    heart.style.left = `${x + (Math.random() * 28 - 14)}px`;
    heart.style.top = `${y + (Math.random() * 10 - 5)}px`;
    voltTrail.appendChild(heart);
    setTimeout(() => heart.remove(), 960);
  };

  // Spawn flying rock debris chips when Iron Tail slices a rock in half
  const spawnRockChips = (x, y) => {
    if (!playMode || !voltTrail || prefersReducedMotion) return;
    for (let i = 0; i < 6; i += 1) {
      const chip = document.createElement("span");
      chip.className = "volt-chip-particle";
      chip.style.left = `${x}px`;
      chip.style.top = `${y}px`;
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.5 - 0.25);
      const dist = 18 + Math.random() * 22;
      chip.style.setProperty("--dx", `${Math.round(Math.cos(angle) * dist)}px`);
      chip.style.setProperty("--dy", `${Math.round(Math.sin(angle) * dist + 10)}px`);
      voltTrail.appendChild(chip);
      setTimeout(() => chip.remove(), 720);
    }
  };

  // Smooth waypoint generator keeping companions across lively viewport zones
  const randomViewportPoint = (edgeBias = true) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const padX = 56;
    const minY = 86;
    const maxY = Math.max(minY + 40, h - 116);
    const maxX = Math.max(padX + 40, w - 122);
    const zones = edgeBias
      ? [
          () => ({ x: padX + Math.random() * (maxX - padX), y: maxY - Math.random() * 28 }),
          () => ({ x: maxX - Math.random() * 34, y: minY + Math.random() * (maxY - minY) }),
          () => ({ x: padX + Math.random() * 36, y: minY + Math.random() * Math.max(40, maxY - minY - 64) }),
          () => ({ x: padX + Math.random() * (maxX - padX), y: minY + Math.random() * 24 }),
          () => ({ x: padX + Math.random() * (maxX - padX), y: minY + Math.random() * (maxY - minY) })
        ]
      : [() => ({ x: padX + Math.random() * (maxX - padX), y: minY + Math.random() * (maxY - minY) })];
    const p = zones[Math.floor(Math.random() * zones.length)]();
    return {
      x: Math.min(maxX, Math.max(padX, p.x)),
      y: Math.min(maxY, Math.max(minY, p.y))
    };
  };

  // Smooth spring-damped motion helper (butter-smooth acceleration & deceleration, subpixel precision!)
  const moveSmoothly = (entity, dt) => {
    const dx = entity.tx - entity.x;
    const dy = entity.ty - entity.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 4) {
      entity.vx *= Math.pow(0.01, dt);
      entity.vy *= Math.pow(0.01, dt);
      return false;
    }

    // Ease speed down smoothly as entity approaches its destination
    const desiredSpeed = Math.min(entity.speed, dist * 3.1 + 18);
    const desiredVx = (dx / dist) * desiredSpeed;
    const desiredVy = (dy / dist) * desiredSpeed;

    // Smooth steering lerp (exponential damping, framerate-independent)
    const blend = 1 - Math.exp(-7.5 * dt);
    entity.vx += (desiredVx - entity.vx) * blend;
    entity.vy += (desiredVy - entity.vy) * blend;

    entity.x += entity.vx * dt;
    entity.y += entity.vy * dt;
    return true;
  };

  // ---------- PIKACHU STATE ----------
  const buddyState = {
    x: Math.max(56, window.innerWidth - 135),
    y: Math.max(92, window.innerHeight - 150),
    tx: Math.max(56, window.innerWidth - 135),
    ty: Math.max(92, window.innerHeight - 150),
    vx: 0,
    vy: 0,
    speed: 150,
    restingUntil: performance.now() + 1600,
    lastActivity: performance.now(),
    lastSpark: 0,
    facingLeft: false,
    isBusy: false,
    isPetted: false,
    isOut: true
  };

  // ---------- AANG ON AIR SCOOTER STATE ----------
  const aangCarrier = document.getElementById("aangCarrier");
  const aangBuddy = document.getElementById("aangBuddy");
  const aangFlip = document.getElementById("aangFlip");
  const aangMoveTag = document.getElementById("aangMoveTag");

  const aangState = {
    x: 78,
    y: Math.max(100, window.innerHeight - 160),
    tx: Math.max(140, window.innerWidth * 0.45),
    ty: Math.max(100, window.innerHeight - 140),
    vx: 0,
    vy: 0,
    speed: 148,
    restingUntil: 0,
    lastWind: 0,
    facingLeft: false,
    isBusy: false,
    isPetted: false,
    isOut: true
  };

  // ---------- BONUS POKÉMON (EMBER & AQUA) ----------
  const makeMiniCompanion = (carrierId, buddyId, flipId, tagId, attackLabel, defaultLabel) => {
    const carrier = document.getElementById(carrierId);
    const buddy = document.getElementById(buddyId);
    const flip = document.getElementById(flipId);
    const tag = document.getElementById(tagId);
    const st = {
      carrier,
      buddy,
      flip,
      tag,
      attackLabel,
      defaultLabel,
      x: Math.max(80, window.innerWidth - 140),
      y: Math.max(100, window.innerHeight - 130),
      tx: Math.max(80, window.innerWidth - 140),
      ty: Math.max(100, window.innerHeight - 130),
      vx: 0,
      vy: 0,
      speed: 132,
      restingUntil: 0,
      isBusy: false,
      isOut: false
    };

    buddy?.addEventListener("click", () => {
      if (!playMode || st.isBusy) return;
      st.isBusy = true;
      buddy.classList.add("is-attacking");
      if (tag) tag.textContent = attackLabel;
      spawnSpark(st.x + 28, st.y + 42);
      setTimeout(() => {
        st.isBusy = false;
        buddy.classList.remove("is-attacking");
        if (tag) tag.textContent = defaultLabel;
        if (!playMode) return;
        const p = randomViewportPoint(true);
        st.tx = p.x;
        st.ty = p.y;
        st.restingUntil = 0;
      }, 900);
    });

    return st;
  };

  const emberState = makeMiniCompanion("emberCarrier", "emberBuddy", "emberFlip", "emberMoveTag", "FLAMETHROWER!", "CHARMANDER");
  const aquaState = makeMiniCompanion("aquaCarrier", "aquaBuddy", "aquaFlip", "aquaMoveTag", "WATER GUN!", "SQUIRTLE");
  const bulbaState = makeMiniCompanion("bulbaCarrier", "bulbaBuddy", "bulbaFlip", "bulbaMoveTag", "VINE WHIP!", "BULBASAUR");

  const setBuddyMove = (move, label) => {
    if (!voltBuddy || !voltMoveTag) return;
    voltBuddy.dataset.move = move;
    voltMoveTag.textContent = label;
  };

  const setAangMove = (move, label) => {
    if (!aangBuddy || !aangMoveTag) return;
    aangBuddy.dataset.move = move;
    aangMoveTag.textContent = label;
  };

  const pickNextWaypoint = (preferFast = false) => {
    const p = randomViewportPoint(true);
    buddyState.tx = p.x;
    buddyState.ty = p.y;
    buddyState.speed = preferFast ? 245 : 125 + Math.random() * 75;
  };

  const pickAangWaypoint = (preferFast = false) => {
    // 35% of the time, Aang playfully glides over to visit Pikachu!
    if (buddyState.isOut && !buddyState.isBusy && Math.random() < 0.38) {
      aangState.tx = Math.min(window.innerWidth - 110, Math.max(56, buddyState.x + (buddyState.x > window.innerWidth / 2 ? -76 : 76)));
      aangState.ty = buddyState.y;
      aangState.speed = 195;
      return;
    }
    const p = randomViewportPoint(true);
    aangState.tx = p.x;
    aangState.ty = p.y;
    aangState.speed = preferFast ? 240 : 130 + Math.random() * 75;
  };

  const triggerThunderbolt = (thenDash = true) => {
    if (!playMode || !voltBuddy || buddyState.isBusy || !buddyState.isOut) return;
    buddyState.isBusy = true;
    buddyState.lastActivity = performance.now();
    voltBuddy.classList.add("is-zapping");
    setBuddyMove("thunderbolt", "THUNDERBOLT ⚡");

    for (let i = 0; i < 6; i += 1) {
      setTimeout(() => {
        if (playMode) spawnSpark(buddyState.x + 36, buddyState.y + 40);
      }, i * 55);
    }

    setTimeout(() => {
      buddyState.isBusy = false;
      voltBuddy.classList.remove("is-zapping");
      if (playMode && thenDash && !buddyState.isPetted) {
        pickNextWaypoint(true);
        buddyState.restingUntil = 0;
        setBuddyMove("volt-tackle", "VOLT TACKLE ⚡");
      }
    }, 950);
  };

  // 360° Acrobatic Backflip with golden trail sparks!
  const triggerBackflip = (thenDash = false) => {
    if (!playMode || !voltBuddy || buddyState.isBusy || !buddyState.isOut) return;
    buddyState.isBusy = true;
    buddyState.lastActivity = performance.now();
    voltBuddy.classList.remove("is-running", "is-flipping");
    void voltBuddy.offsetWidth;
    voltBuddy.classList.add("is-flipping");
    setBuddyMove("happy", "BACKFLIP! ⚡");

    for (let i = 0; i < 5; i += 1) {
      setTimeout(() => {
        if (playMode) spawnSpark(buddyState.x + 36, buddyState.y + 34 - i * 4);
      }, i * 95);
    }

    setTimeout(() => {
      buddyState.isBusy = false;
      voltBuddy.classList.remove("is-flipping");
      if (!playMode) return;
      if (thenDash && !buddyState.isPetted) {
        pickNextWaypoint(true);
        buddyState.restingUntil = 0;
      } else if (!buddyState.isPetted) {
        buddyState.restingUntil = performance.now() + 1700;
        setBuddyMove("idle", "STUCK IT!");
      }
    }, 860);
  };

  // Iron Tail rock-splitting move!
  const triggerIronTailSplit = (thenDash = false) => {
    if (!playMode || !voltBuddy || buddyState.isBusy || !buddyState.isOut) return;
    buddyState.isBusy = true;
    buddyState.lastActivity = performance.now();
    voltBuddy.classList.remove("is-running", "is-iron-splitting");
    void voltBuddy.offsetWidth;
    voltBuddy.classList.add("is-iron-splitting");
    setBuddyMove("iron-tail", "IRON TAIL!");

    setTimeout(() => {
      if (!playMode) return;
      const rockX = buddyState.facingLeft ? buddyState.x - 16 : buddyState.x + 92;
      const rockY = buddyState.y + 38;
      spawnRockChips(rockX, rockY);
    }, 540);

    setTimeout(() => {
      buddyState.isBusy = false;
      voltBuddy.classList.remove("is-iron-splitting");
      if (!playMode) return;
      if (thenDash && !buddyState.isPetted) {
        pickNextWaypoint(false);
        buddyState.restingUntil = 0;
      } else if (!buddyState.isPetted) {
        buddyState.restingUntil = performance.now() + 1800;
        setBuddyMove("idle", "PIKA READY");
      }
    }, 1380);
  };

  // Aang Avatar State surge on click!
  const triggerAvatarState = () => {
    if (!playMode || !aangBuddy || aangState.isBusy || !aangState.isOut) return;
    aangState.isBusy = true;
    aangBuddy.classList.add("is-avatar-state");
    setAangMove("avatar-state", "AVATAR STATE!");
    spawnSpeech(aangState.x + 36, aangState.y - 6, "AVATAR STATE!");
    for (let i = 0; i < 6; i += 1) {
      setTimeout(() => {
        if (playMode) spawnWindPuff(aangState.x + 36, aangState.y + 52);
      }, i * 80);
    }
    setTimeout(() => {
      aangState.isBusy = false;
      aangBuddy.classList.remove("is-avatar-state");
      if (playMode && !aangState.isPetted) {
        pickAangWaypoint(true);
        aangState.restingUntil = 0;
        setAangMove("gliding", "AIR SCOOTER");
      }
    }, 1300);
  };

  aangBuddy?.addEventListener("click", triggerAvatarState);

  // ---------- PIKACHU <-> AANG DUO INTERACTIONS ----------
  let lastDuoAt = 0;
  let duoCounter = 0;

  const triggerDuoInteraction = (now) => {
    lastDuoAt = now;
    duoCounter += 1;
    buddyState.isBusy = true;
    aangState.isBusy = true;

    // Make them face each other!
    const pikaOnLeft = buddyState.x < aangState.x;
    buddyState.facingLeft = !pikaOnLeft;
    aangState.facingLeft = pikaOnLeft;
    voltFlip?.classList.toggle("is-facing-left", buddyState.facingLeft);
    voltBuddy?.classList.toggle("is-facing-left", buddyState.facingLeft);
    aangFlip?.classList.toggle("is-facing-left", aangState.facingLeft);

    const midX = (buddyState.x + aangState.x) / 2 + 36;
    const midY = (buddyState.y + aangState.y) / 2 + 26;
    const mode = duoCounter % 3;

    if (mode === 1) {
      // 1. Friendly High-Five Greeting!
      setBuddyMove("happy", "PIKA! ⚡");
      setAangMove("happy", "YIP YIP! 💨");
      spawnSpeech(buddyState.x + 36, buddyState.y - 6, "PIKA! ⚡");
      spawnSpeech(aangState.x + 36, aangState.y - 6, "YIP YIP! 💨");
      for (let i = 0; i < 4; i += 1) {
        setTimeout(() => {
          spawnHeart(midX, midY - 12);
          spawnSpark(midX, midY);
        }, i * 160);
      }
      setTimeout(() => {
        buddyState.isBusy = false;
        aangState.isBusy = false;
        pickNextWaypoint(false);
        pickAangWaypoint(false);
        buddyState.restingUntil = 0;
        aangState.restingUntil = 0;
      }, 1500);
    } else if (mode === 2) {
      // 2. Volt + Air Elemental Combo!
      voltBuddy?.classList.add("is-zapping");
      aangBuddy?.classList.add("is-avatar-state");
      setBuddyMove("thunderbolt", "VOLT COMBO ⚡");
      setAangMove("avatar-state", "AIR COMBO 💨");
      spawnSpeech(midX, midY - 26, "VOLT × AIR COMBO!");
      for (let i = 0; i < 6; i += 1) {
        setTimeout(() => {
          spawnSpark(midX, midY);
          spawnWindPuff(midX, midY + 12);
        }, i * 110);
      }
      setTimeout(() => {
        voltBuddy?.classList.remove("is-zapping");
        aangBuddy?.classList.remove("is-avatar-state");
        buddyState.isBusy = false;
        aangState.isBusy = false;
        pickNextWaypoint(true);
        pickAangWaypoint(true);
        buddyState.restingUntil = 0;
        aangState.restingUntil = 0;
      }, 1450);
    } else {
      // 3. Friendly Side-by-Side Race across the screen!
      const goRight = buddyState.x < window.innerWidth / 2;
      const targetX = goRight ? Math.max(120, window.innerWidth - 130) : 70;
      const laneY = Math.min(window.innerHeight - 135, Math.max(110, midY));
      spawnSpeech(midX, midY - 24, "RACE YOU! ⚡💨");
      buddyState.isBusy = false;
      aangState.isBusy = false;
      buddyState.tx = targetX;
      buddyState.ty = laneY;
      buddyState.speed = 265;
      aangState.tx = targetX;
      aangState.ty = Math.max(92, laneY - 38);
      aangState.speed = 260;
      buddyState.restingUntil = 0;
      aangState.restingUntil = 0;
      setBuddyMove("volt-tackle", "RACING! ⚡");
      setAangMove("gliding", "RACING! 💨");
    }
  };

  // ---------- PLAY MODE LIFECYCLE (CLEAN BY DEFAULT FOR EMPLOYERS) ----------
  const applyPlayMode = (enabled, { announce = false, animateEntrance = false } = {}) => {
    playMode = Boolean(enabled);
    root.setAttribute("data-play-mode", playMode ? "on" : "off");
    sessionStorage.setItem("ss-play-mode", playMode ? "on" : "off");

    if (playModeToggle) {
      playModeToggle.classList.toggle("is-active", playMode);
      playModeToggle.setAttribute("aria-pressed", String(playMode));
    }

    if (voltStage) voltStage.hidden = !playMode;
    if (pokeballDock) pokeballDock.hidden = !playMode;

    if (playMode) {
      buddyState.isOut = true;
      aangState.isOut = true;
      if (voltCarrier) voltCarrier.hidden = false;
      if (aangCarrier) aangCarrier.hidden = false;
      document.querySelector('[data-summon="pika"]')?.classList.add("is-out");
      document.querySelector('[data-summon="aang"]')?.classList.add("is-out");

      buddyState.isBusy = false;
      aangState.isBusy = false;
      buddyState.isPetted = false;
      buddyState.restingUntil = 0;
      aangState.restingUntil = 0;
      buddyState.lastActivity = performance.now();

      if (voltCarrier) {
        voltCarrier.style.transform = `translate3d(${buddyState.x.toFixed(2)}px, ${buddyState.y.toFixed(2)}px, 0)`;
      }
      if (aangCarrier) {
        aangCarrier.style.transform = `translate3d(${aangState.x.toFixed(2)}px, ${aangState.y.toFixed(2)}px, 0)`;
      }

      if (animateEntrance && !prefersReducedMotion) {
        spawnBallBurst(buddyState.x + 36, buddyState.y + 38);
        triggerThunderbolt(true);
        pickAangWaypoint(true);
        setAangMove("gliding", "AIR SCOOTER");
      } else if (prefersReducedMotion) {
        setBuddyMove("idle", "PIKA READY");
      }

      if (announce) {
        showToast(
          "PLAY MODE · ON",
          "Pikachu & Aang are loose!",
          "Click Pikachu for moves, pet him with your cursor, click Aang for Avatar State, or summon starters below."
        );
      }
    } else {
      if (voltTrail) voltTrail.innerHTML = "";
      buddyState.isBusy = false;
      buddyState.isPetted = false;
      aangState.isBusy = false;
      voltBuddy?.classList.remove("is-zapping", "is-flipping", "is-iron-splitting", "is-petted", "is-running");
      aangBuddy?.classList.remove("is-avatar-state");
      if (announce) {
        showToast(
          "PLAY MODE · OFF",
          "Clean view restored",
          "Companions are docked—click Play anytime to bring them back."
        );
      }
    }
  };

  playModeToggle?.addEventListener("click", () => {
    applyPlayMode(!playMode, { announce: true, animateEntrance: !playMode });
  });

  applyPlayMode(playMode, { announce: false, animateEntrance: false });

  // Click Pikachu: cycles Iron Tail (Rock Split!) -> 360° Backflip! -> Thunderbolt ⚡
  let clickActionToggle = 0;
  voltBuddy?.addEventListener("click", () => {
    clickActionToggle += 1;
    const step = clickActionToggle % 3;
    if (step === 1) {
      triggerIronTailSplit(false);
    } else if (step === 2) {
      triggerBackflip(false);
    } else {
      triggerThunderbolt(true);
    }
  });

  // Interactive Petting for BOTH Pikachu & Aang!
  const wirePetting = (el, state, setMoveFn, label, restLabel) => {
    let releaseTimer = null;
    let lastHeart = 0;
    const pet = () => {
      if (!playMode || !el || state.isBusy) return;
      state.isPetted = true;
      buddyState.lastActivity = performance.now();
      state.tx = state.x;
      state.ty = state.y;
      el.classList.remove("is-running");
      el.classList.add("is-petted");
      setMoveFn("happy", label);

      const now = performance.now();
      if (now - lastHeart > 280) {
        lastHeart = now;
        spawnHeart(state.x + 36, state.y + 8);
      }

      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => {
        state.isPetted = false;
        el.classList.remove("is-petted");
        state.restingUntil = performance.now() + 1400;
        if (!state.isBusy) setMoveFn("idle", restLabel);
      }, 900);
    };

    el?.addEventListener("pointerenter", pet);
    el?.addEventListener("pointermove", pet);
    el?.addEventListener("pointerleave", () => {
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => {
        state.isPetted = false;
        el.classList.remove("is-petted");
        state.restingUntil = performance.now() + 1100;
        if (!state.isBusy) setMoveFn("idle", restLabel);
      }, 320);
    });
  };

  // Interactive Petting for Pikachu only (Aang is a partner, not a pet!)
  wirePetting(voltBuddy, buddyState, setBuddyMove, "BEING PETTED ♥", "PIKA READY");

  // ---------- POKÉ BALL DOCK (SUMMON / RECALL) ----------
  document.querySelectorAll(".pokeball-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const which = btn.dataset.summon;
      const rect = btn.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top - 24;

      if (which === "pika" && voltCarrier) {
        buddyState.isOut = !buddyState.isOut;
        voltCarrier.hidden = !buddyState.isOut;
        btn.classList.toggle("is-out", buddyState.isOut);
        if (buddyState.isOut) {
          buddyState.x = Math.max(56, originX - 36);
          buddyState.y = Math.max(90, originY - 40);
          spawnBallBurst(originX, originY);
          triggerThunderbolt(true);
        } else {
          spawnBallBurst(buddyState.x + 36, buddyState.y + 38);
        }
        return;
      }

      if (which === "aang" && aangCarrier) {
        aangState.isOut = !aangState.isOut;
        aangCarrier.hidden = !aangState.isOut;
        btn.classList.toggle("is-out", aangState.isOut);
        if (aangState.isOut) {
          aangState.x = Math.max(56, originX - 36);
          aangState.y = Math.max(90, originY - 40);
          pickAangWaypoint(true);
          aangState.restingUntil = 0;
          setAangMove("gliding", "AIR SCOOTER");
          spawnWindPuff(originX, originY);
          spawnSpeech(originX, originY - 26, "YIP YIP!");
        } else {
          aangState.isBusy = false;
          aangBuddy?.classList.remove("is-avatar-state");
          spawnWindPuff(aangState.x + 36, aangState.y + 52);
        }
        return;
      }

      const targetMap = { ember: emberState, aqua: aquaState, bulba: bulbaState };
      const calloutMap = { ember: "GO CHARMANDER!", aqua: "GO SQUIRTLE!", bulba: "GO BULBASAUR!" };
      const target = targetMap[which];
      if (!target || !target.carrier) return;
      target.isOut = !target.isOut;
      target.carrier.hidden = !target.isOut;
      btn.classList.toggle("is-out", target.isOut);
      if (target.isOut) {
        target.x = Math.max(56, originX - 36);
        target.y = Math.max(90, originY - 40);
        const dest = randomViewportPoint(true);
        target.tx = dest.x;
        target.ty = dest.y;
        target.restingUntil = 0;
        spawnBallBurst(originX, originY);
        spawnSpeech(originX, originY - 26, calloutMap[which]);
      } else {
        spawnBallBurst(target.x + 36, target.y + 38);
      }
    });
  });

  const bgSpotlight = document.getElementById("bgSpotlight");
  window.addEventListener(
    "pointermove",
    (e) => {
      buddyState.lastActivity = performance.now();
      if (bgSpotlight && !prefersReducedMotion) {
        bgSpotlight.style.setProperty("--mx", `${e.clientX}px`);
        bgSpotlight.style.setProperty("--my", `${e.clientY}px`);
      }
    },
    { passive: true }
  );

  // ---------- MAIN SILKY-SMOOTH 60/120FPS ANIMATION LOOP ----------
  let lastFrame = performance.now();
  const stepAllCompanions = (now) => {
    const dt = Math.min(0.04, (now - lastFrame) / 1000);
    lastFrame = now;

    if (playMode && !prefersReducedMotion) {
      // 1. Step Pikachu
      if (voltCarrier && voltBuddy && buddyState.isOut) {
        if (!buddyState.isBusy && !buddyState.isPetted && moveSmoothly(buddyState, dt)) {
          if (Math.abs(buddyState.vx) > 8) {
            buddyState.facingLeft = buddyState.vx < 0;
            voltFlip?.classList.toggle("is-facing-left", buddyState.facingLeft);
            voltBuddy.classList.toggle("is-facing-left", buddyState.facingLeft);
          }
          voltBuddy.classList.add("is-running");
          if (Math.hypot(buddyState.vx, buddyState.vy) > 155 && now - buddyState.lastSpark > 120) {
            buddyState.lastSpark = now;
            spawnSpark(buddyState.x + 36, buddyState.y + 56);
          }
        } else {
          voltBuddy.classList.remove("is-running");
          if (!buddyState.isBusy && !buddyState.isPetted) {
            if (buddyState.restingUntil === 0) {
              buddyState.restingUntil = now + 2200 + Math.random() * 2000;
              const splitChance = currentSectionId === "projects" ? 0.55 : 0.25;
              const roll = Math.random();
              if (roll < splitChance) {
                triggerIronTailSplit(false);
              } else if (roll < splitChance + 0.3) {
                triggerBackflip(false);
              } else {
                const idleOptions = [
                  sectionFlavor[currentSectionId] || { move: "idle", label: "PIKA READY" },
                  { move: "happy", label: "HAPPY HOP" },
                  { move: "idle", label: "PIKA READY" }
                ];
                const choice = idleOptions[Math.floor(Math.random() * idleOptions.length)];
                setBuddyMove(choice.move, choice.label);
              }
            } else if (now - buddyState.lastActivity > 15000) {
              setBuddyMove("sleep", "NAP TIME");
            } else if (now >= buddyState.restingUntil) {
              buddyState.restingUntil = 0;
              pickNextWaypoint(false);
              setBuddyMove("quick-attack", "ROAMING");
            }
          }
        }
        voltCarrier.style.transform = `translate3d(${buddyState.x.toFixed(2)}px, ${buddyState.y.toFixed(2)}px, 0)`;
      }

      // 2. Step Aang on Air Scooter
      if (aangCarrier && aangBuddy && aangState.isOut) {
        if (!aangState.isBusy && !aangState.isPetted && moveSmoothly(aangState, dt)) {
          if (Math.abs(aangState.vx) > 8) {
            aangState.facingLeft = aangState.vx < 0;
            aangFlip?.classList.toggle("is-facing-left", aangState.facingLeft);
          }
          if (Math.hypot(aangState.vx, aangState.vy) > 130 && now - aangState.lastWind > 140) {
            aangState.lastWind = now;
            spawnWindPuff(aangState.x + 36, aangState.y + 62);
          }
        } else if (!aangState.isBusy && !aangState.isPetted) {
          if (aangState.restingUntil === 0) {
            aangState.restingUntil = now + 1800 + Math.random() * 2000;
            setAangMove("gliding", "AIR SCOOTER");
          } else if (now >= aangState.restingUntil) {
            aangState.restingUntil = 0;
            pickAangWaypoint(false);
            setAangMove("gliding", "GLIDING 💨");
          }
        }
        aangCarrier.style.transform = `translate3d(${aangState.x.toFixed(2)}px, ${aangState.y.toFixed(2)}px, 0)`;
      }

      // 3. Detect Pikachu <-> Aang meetup and trigger duo interaction!
      if (
        buddyState.isOut &&
        aangState.isOut &&
        !buddyState.isBusy &&
        !aangState.isBusy &&
        !buddyState.isPetted &&
        !aangState.isPetted &&
        now - lastDuoAt > 8500
      ) {
        const pairDist = Math.hypot(buddyState.x - aangState.x, buddyState.y - aangState.y);
        if (pairDist < 96) {
          triggerDuoInteraction(now);
        }
      }

      // 4. Step any summoned bonus Pokémon (Charmander, Squirtle, Bulbasaur)
      [emberState, aquaState, bulbaState].forEach((mini) => {
        if (!mini.isOut || !mini.carrier || !mini.buddy) return;
        if (!mini.isBusy && moveSmoothly(mini, dt)) {
          if (Math.abs(mini.vx) > 8) {
            mini.flip?.classList.toggle("is-facing-left", mini.vx < 0);
          }
          mini.buddy.classList.add("is-running");
        } else {
          mini.buddy.classList.remove("is-running");
          if (!mini.isBusy) {
            if (mini.restingUntil === 0) {
              mini.restingUntil = now + 2000 + Math.random() * 2200;
            } else if (now >= mini.restingUntil) {
              mini.restingUntil = 0;
              const p = randomViewportPoint(true);
              mini.tx = p.x;
              mini.ty = p.y;
            }
          }
        }
        mini.carrier.style.transform = `translate3d(${mini.x.toFixed(2)}px, ${mini.y.toFixed(2)}px, 0)`;
      });
    }

    requestAnimationFrame(stepAllCompanions);
  };
  requestAnimationFrame(stepAllCompanions);

  let lastScrollDash = 0;
  const updateScrollUI = (isScrollingEvent = false) => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

    if (progressBar) {
      progressBar.style.width = `${pct * 100}%`;
    }

    let activeId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollTop >= top) {
        activeId = sec.id;
      }
    });

    const sectionChanged = activeId !== currentSectionId;
    currentSectionId = activeId;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === activeId);
    });

    if (playMode && isScrollingEvent && !prefersReducedMotion) {
      buddyState.lastActivity = performance.now();
      const now = performance.now();
      if (buddyState.isOut && !buddyState.isBusy && !buddyState.isPetted) {
        if (activeId === "projects" && sectionChanged) {
          triggerIronTailSplit(false);
        } else if (sectionChanged || now - lastScrollDash > 1200) {
          lastScrollDash = now;
          pickNextWaypoint(true);
          buddyState.restingUntil = 0;
          const flavor = sectionFlavor[activeId] || sectionFlavor.home;
          setBuddyMove(flavor.move === "idle" ? "quick-attack" : flavor.move, flavor.label);
        }
      }
      if (!aangState.isBusy && !aangState.isPetted && sectionChanged) {
        pickAangWaypoint(true);
        aangState.restingUntil = 0;
      }
    }
  };

  window.addEventListener("scroll", () => updateScrollUI(true), { passive: true });
  window.addEventListener("resize", () => {
    buddyState.x = Math.min(buddyState.x, Math.max(56, window.innerWidth - 120));
    buddyState.y = Math.min(buddyState.y, Math.max(84, window.innerHeight - 108));
    aangState.x = Math.min(aangState.x, Math.max(56, window.innerWidth - 120));
    aangState.y = Math.min(aangState.y, Math.max(84, window.innerHeight - 108));
    updateScrollUI(false);
  });
  updateScrollUI(false);

  // Interactive Swimming Pool Lane — tap to sprint & log laps!
  const poolStage = document.getElementById("poolStage");
  const lapCountEl = document.getElementById("lapCount");
  const lapBadgeEl = document.getElementById("lapBadge");
  let laps = 0;
  let sprintTimer = null;

  poolStage?.addEventListener("click", () => {
    laps += 1;
    if (lapCountEl) lapCountEl.textContent = String(laps);
    if (lapBadgeEl) lapBadgeEl.textContent = `SPRINTING! · ${laps} ${laps === 1 ? "LAP" : "LAPS"}`;
    poolStage.classList.add("is-sprinting");
    clearTimeout(sprintTimer);
    sprintTimer = setTimeout(() => {
      poolStage.classList.remove("is-sprinting");
      if (lapBadgeEl) lapBadgeEl.textContent = `TAP LANE TO SPRINT · ${laps} ${laps === 1 ? "LAP" : "LAPS"}`;
    }, 2800);
  });

  /* ---------- 6. SCROLL REVEAL ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 7. TRAVEL REGION FILTER ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const placeCards = document.querySelectorAll(".place-card");

  const applyFilter = (region) => {
    filterBtns.forEach((b) => {
      const active = b.dataset.region === region;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    placeCards.forEach((card) => {
      if (card === waterlooCard && !waterlooUnlocked) {
        card.hidden = true;
        return;
      }
      card.hidden = region !== "all" && card.dataset.region !== region;
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const region = btn.dataset.region;
      if (document.startViewTransition) {
        document.startViewTransition(() => applyFilter(region));
      } else {
        applyFilter(region);
      }
    });
  });

  /* ---------- 8. PROJECT NOTES MODAL (<dialog>) ---------- */
  const projectDetails = {
    bhajamisai: {
      index: "01 / PRJ",
      title: "ISai Bhajan Studio (BhajamISai)",
      summary: "A community-driven platform for Sathya Sai Bhajans with 3,600+ songs, advanced search, custom playlists, and a clean modern UI.",
      steps: [
        { label: "01 / WHAT IT DOES", text: "Search across 3,600+ bhajans effortlessly, build playlists, and access lyrics & audio in a fast interface." },
        { label: "02 / REPOSITORY", text: "Public on GitHub at github.com/pasumarr/isai-bhajan-studio (built with Python)." }
      ]
    },
    studyhub: {
      index: "02 / PRJ",
      title: "StudyHub",
      summary: "A student productivity hub designed to keep courses, notes, and focus sessions in one uncluttered place.",
      steps: [
        { label: "01 / THE IDEA", text: "Built around surviving first-year Waterloo & Laurier Math/BBA coursework without tab overload." },
        { label: "02 / WHAT'S NEXT", text: "Add screenshots and repo link whenever you're ready to publish it." }
      ]
    },
    pokemon: {
      index: "03 / PRJ",
      title: "Pokémon Match Predictor",
      summary: "A custom neural network built entirely from scratch in Python and NumPy to deeply understand machine learning math.",
      steps: [
        { label: "01 / UNDER THE HOOD", text: "Hand-coded backpropagation, gradient descent, and optimized matrix math—no black-box ML frameworks." },
        { label: "02 / REPOSITORY", text: "Public on GitHub at github.com/pasumarr/match-predictor." }
      ]
    },
    godot: {
      index: "04 / PRJ",
      title: "Some Godot Game",
      summary: "An experimental game project in Godot—learning game feel, physics, and scripting from the ground up.",
      steps: [
        { label: "01 / THE SANDBOX", text: "Inspired by games with tight controls and strong identity like Zelda and Persona." },
        { label: "02 / WHAT'S NEXT", text: "Swap in a title, gameplay GIF/video, and itch.io or GitHub link whenever it's ready." }
      ]
    }
  };

  const dialog = document.getElementById("projectDialog");
  const dialogIndex = document.getElementById("dialogIndex");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogSummary = document.getElementById("dialogSummary");
  const dialogSteps = document.getElementById("dialogSteps");
  const dialogClose = document.getElementById("dialogClose");
  const dialogDone = document.getElementById("dialogDone");

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = projectDetails[btn.dataset.openProject];
      if (!data || !dialog) return;
      dialogIndex.textContent = data.index;
      dialogTitle.textContent = data.title;
      dialogSummary.textContent = data.summary;
      dialogSteps.innerHTML = data.steps
        .map(
          (step) =>
            `<div class="dialog-step"><strong>${step.label}</strong><p>${step.text}</p></div>`
        )
        .join("");
      dialog.showModal();
    });
  });

  dialogClose?.addEventListener("click", () => dialog?.close());
  dialogDone?.addEventListener("click", () => dialog?.close());

  // Light dismiss when clicking outside the modal shell
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
})();
