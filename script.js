(() => {
  const root = document.documentElement;

  /* ---------- 1. THEME & PALETTE PERSISTENCE ---------- */
  const savedTheme = localStorage.getItem("ss-theme") || "dark";
  const savedPalette = localStorage.getItem("ss-palette") || "hyrule";
  root.setAttribute("data-theme", savedTheme);
  root.setAttribute("data-palette", savedPalette);

  const themeToggle = document.getElementById("themeToggle");
  const paletteButtons = document.querySelectorAll(".palette-btn");

  const syncPaletteButtons = (palette) => {
    paletteButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.palette === palette);
    });
  };
  syncPaletteButtons(savedPalette);

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ss-theme", next);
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

  // Secret 2: Hero Shrine Compass tap
  const heroEmblem = document.getElementById("heroEmblem");
  heroEmblem?.addEventListener("click", () => {
    heroEmblem.classList.toggle("is-boosted");
    unlockSecret(
      "compass",
      "Shrine Compass Activated",
      "Waterloo coordinates locked. Always exploring."
    );
  });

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
    { id: "compass", text: "Hero: Tap the Shrine Compass emblem up top." },
    { id: "phantom", text: "Palette Dock: Switch to Persona 5's PHANTOM mode." },
    { id: "polyglot", text: "01 About: Click the Greeting row a few times to switch languages." },
    { id: "godot", text: "02 Projects: Click the '04 / PRJ' label on the Godot card." },
    { id: "pikachu", text: "03 Worlds: Tap Pikachu in the Smash picker three times." },
    { id: "avatar", text: "03 Worlds: Click the Avatar elements in cycle order — Water, Earth, Fire, Air." },
    { id: "panipuri", text: "04 Food & Life: Pay respect to the PANI PURI FOR LIFE badge." },
    { id: "waterloo", text: "05 Places: Click '10 pins' in the subtitle to reveal Pin 00." }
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
    "AI, accents, languages, and pani puri for life.",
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
  const voltCarrier = document.getElementById("voltCarrier");
  const voltBuddy = document.getElementById("voltBuddy");
  const voltFlip = document.getElementById("voltFlip");
  const voltMoveTag = document.getElementById("voltMoveTag");
  const voltTrail = document.getElementById("voltTrail");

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
    if (!voltTrail || prefersReducedMotion) return;
    const dot = document.createElement("span");
    dot.className = "volt-spark-dot";
    dot.style.left = `${x + (Math.random() * 14 - 7)}px`;
    dot.style.top = `${y + (Math.random() * 8 - 4)}px`;
    voltTrail.appendChild(dot);
    setTimeout(() => dot.remove(), 660);
  };

  // Spawn floating hearts while being petted
  const spawnHeart = (x, y) => {
    if (!voltTrail || prefersReducedMotion) return;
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
    if (!voltTrail || prefersReducedMotion) return;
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

  // Autonomous roaming state
  const buddyState = {
    x: Math.max(24, window.innerWidth - 130),
    y: Math.max(92, window.innerHeight - 150),
    tx: Math.max(24, window.innerWidth - 130),
    ty: Math.max(92, window.innerHeight - 150),
    speed: 145, // px/sec
    restingUntil: performance.now() + 1800,
    lastActivity: performance.now(),
    lastSpark: 0,
    facingLeft: false,
    isBusy: false,
    isPetted: false
  };

  const setBuddyMove = (move, label) => {
    if (!voltBuddy || !voltMoveTag) return;
    voltBuddy.dataset.move = move;
    voltMoveTag.textContent = label;
  };

  // Pick lively waypoints around the viewport edges, bottom strip, and open spots
  const pickNextWaypoint = (preferFast = false) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const padX = 56;
    const minY = 84;
    const maxY = Math.max(minY + 40, h - 108);
    const maxX = Math.max(padX + 40, w - 120);

    const zones = [
      // Bottom promenade run
      () => ({ x: padX + Math.random() * (maxX - padX), y: maxY - Math.random() * 26 }),
      // Right edge patrol
      () => ({ x: maxX - Math.random() * 34, y: minY + Math.random() * (maxY - minY) }),
      // Left edge patrol (above palette dock)
      () => ({ x: padX + Math.random() * 32, y: minY + Math.random() * Math.max(40, maxY - minY - 60) }),
      // Top-below-header sprint
      () => ({ x: padX + Math.random() * (maxX - padX), y: minY + Math.random() * 24 }),
      // Occasional playful diagonal dash across the screen
      () => ({ x: padX + Math.random() * (maxX - padX), y: minY + Math.random() * (maxY - minY) })
    ];

    const pick = zones[Math.floor(Math.random() * zones.length)]();
    buddyState.tx = Math.min(maxX, Math.max(padX, pick.x));
    buddyState.ty = Math.min(maxY, Math.max(minY, pick.y));
    buddyState.speed = preferFast ? 255 : 118 + Math.random() * 88;
  };

  const triggerThunderbolt = (thenDash = true) => {
    if (!voltBuddy || buddyState.isBusy) return;
    buddyState.isBusy = true;
    buddyState.lastActivity = performance.now();
    voltBuddy.classList.add("is-zapping");
    setBuddyMove("thunderbolt", "THUNDERBOLT ⚡");

    for (let i = 0; i < 6; i += 1) {
      setTimeout(() => spawnSpark(buddyState.x + 36, buddyState.y + 40), i * 55);
    }

    setTimeout(() => {
      buddyState.isBusy = false;
      voltBuddy.classList.remove("is-zapping");
      if (thenDash && !buddyState.isPetted) {
        pickNextWaypoint(true);
        buddyState.restingUntil = 0;
        setBuddyMove("volt-tackle", "VOLT TACKLE ⚡");
      }
    }, 950);
  };

  // Iron Tail rock-splitting move! Rock pops in -> metallic tail whips -> rock splits cleanly in half
  const triggerIronTailSplit = (thenDash = false) => {
    if (!voltBuddy || buddyState.isBusy) return;
    buddyState.isBusy = true;
    buddyState.lastActivity = performance.now();
    voltBuddy.classList.remove("is-running", "is-iron-splitting");
    void voltBuddy.offsetWidth;
    voltBuddy.classList.add("is-iron-splitting");
    setBuddyMove("iron-tail", "IRON TAIL!");

    // Spawn flying rock debris right at impact (~550ms into the 1350ms animation)
    setTimeout(() => {
      const rockX = buddyState.facingLeft ? buddyState.x - 16 : buddyState.x + 92;
      const rockY = buddyState.y + 38;
      spawnRockChips(rockX, rockY);
    }, 540);

    setTimeout(() => {
      buddyState.isBusy = false;
      voltBuddy.classList.remove("is-iron-splitting");
      if (thenDash && !buddyState.isPetted) {
        pickNextWaypoint(false);
        buddyState.restingUntil = 0;
      } else if (!buddyState.isPetted) {
        buddyState.restingUntil = performance.now() + 1800;
        setBuddyMove("idle", "PIKA READY");
      }
    }, 1380);
  };

  // Opening Thunderbolt entrance!
  if (voltCarrier) {
    voltCarrier.style.transform = `translate3d(${buddyState.x}px, ${buddyState.y}px, 0)`;
    if (!prefersReducedMotion) {
      triggerThunderbolt(true);
    } else {
      setBuddyMove("idle", "PIKA READY");
    }
  }

  // Click alternates Iron Tail (Rock Split!) and Thunderbolt ⚡
  let clickActionToggle = 0;
  voltBuddy?.addEventListener("click", () => {
    clickActionToggle += 1;
    if (clickActionToggle % 2 === 1) {
      triggerIronTailSplit(false);
    } else {
      triggerThunderbolt(true);
    }
  });

  // Interactive Petting! Hover & stroke gently over the buddy to pet it (happy ^ ^ eyes + hearts!)
  let petReleaseTimer = null;
  let lastHeartAt = 0;

  const startPetting = () => {
    if (!voltBuddy || buddyState.isBusy) return;
    buddyState.isPetted = true;
    buddyState.lastActivity = performance.now();
    // Freeze right where it is so it's easy to pet!
    buddyState.tx = buddyState.x;
    buddyState.ty = buddyState.y;
    voltBuddy.classList.remove("is-running");
    voltBuddy.classList.add("is-petted");
    setBuddyMove("happy", "BEING PETTED ♥");

    const now = performance.now();
    if (now - lastHeartAt > 280) {
      lastHeartAt = now;
      spawnHeart(buddyState.x + 36, buddyState.y + 8);
    }

    clearTimeout(petReleaseTimer);
    petReleaseTimer = setTimeout(() => {
      buddyState.isPetted = false;
      voltBuddy.classList.remove("is-petted");
      buddyState.restingUntil = performance.now() + 1500;
      if (!buddyState.isBusy) {
        setBuddyMove("happy", "HAPPY ♥");
      }
    }, 900);
  };

  voltBuddy?.addEventListener("pointerenter", startPetting);
  voltBuddy?.addEventListener("pointermove", startPetting);
  voltBuddy?.addEventListener("pointerleave", () => {
    clearTimeout(petReleaseTimer);
    petReleaseTimer = setTimeout(() => {
      buddyState.isPetted = false;
      voltBuddy.classList.remove("is-petted");
      buddyState.restingUntil = performance.now() + 1200;
      if (!buddyState.isBusy) {
        setBuddyMove("idle", "PIKA READY");
      }
    }, 350);
  });

  // Keep activity timer fresh on pointer move (no longer flees so you can easily pet it!)
  window.addEventListener(
    "pointermove",
    () => {
      buddyState.lastActivity = performance.now();
    },
    { passive: true }
  );

  // Main 60fps roaming animation loop
  let lastFrame = performance.now();
  const stepBuddy = (now) => {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    if (voltCarrier && voltBuddy && !prefersReducedMotion) {
      const dx = buddyState.tx - buddyState.x;
      const dy = buddyState.ty - buddyState.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 6 && !buddyState.isBusy && !buddyState.isPetted) {
        const moveStep = Math.min(dist, buddyState.speed * dt);
        buddyState.x += (dx / dist) * moveStep;
        buddyState.y += (dy / dist) * moveStep;

        if (Math.abs(dx) > 4) {
          buddyState.facingLeft = dx < 0;
          voltFlip?.classList.toggle("is-facing-left", buddyState.facingLeft);
          voltBuddy.classList.toggle("is-facing-left", buddyState.facingLeft);
        }

        voltBuddy.classList.add("is-running");

        if (buddyState.speed > 170 && now - buddyState.lastSpark > 130) {
          buddyState.lastSpark = now;
          spawnSpark(buddyState.x + 36, buddyState.y + 56);
        }
      } else {
        voltBuddy.classList.remove("is-running");

        if (!buddyState.isBusy && !buddyState.isPetted) {
          if (buddyState.restingUntil === 0) {
            buddyState.restingUntil = now + 2200 + Math.random() * 2200;
            // Randomly perform Iron Tail rock-split when arriving at a spot (and often in Projects!)
            const splitChance = currentSectionId === "projects" ? 0.65 : 0.35;
            if (Math.random() < splitChance) {
              triggerIronTailSplit(false);
            } else {
              const idleOptions = [
                sectionFlavor[currentSectionId] || { move: "idle", label: "PIKA READY" },
                { move: "happy", label: "HAPPY HOP" },
                { move: "idle", label: "PIKA READY" }
              ];
              const choice = idleOptions[Math.floor(Math.random() * idleOptions.length)];
              setBuddyMove(choice.move, choice.label);
            }
          } else if (now - buddyState.lastActivity > 14000) {
            setBuddyMove("sleep", "NAP TIME");
          } else if (now >= buddyState.restingUntil) {
            buddyState.restingUntil = 0;
            pickNextWaypoint(false);
            setBuddyMove("quick-attack", "ROAMING");
          }
        }
      }

      voltCarrier.style.transform = `translate3d(${Math.round(buddyState.x)}px, ${Math.round(buddyState.y)}px, 0)`;
    }

    requestAnimationFrame(stepBuddy);
  };
  requestAnimationFrame(stepBuddy);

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

    if (isScrollingEvent && !prefersReducedMotion && !buddyState.isBusy && !buddyState.isPetted) {
      buddyState.lastActivity = performance.now();
      const now = performance.now();
      if (activeId === "projects" && sectionChanged) {
        triggerIronTailSplit(false);
      } else if (sectionChanged || now - lastScrollDash > 1100) {
        lastScrollDash = now;
        pickNextWaypoint(true);
        buddyState.restingUntil = 0;
        const flavor = sectionFlavor[activeId] || sectionFlavor.home;
        setBuddyMove(flavor.move === "idle" ? "quick-attack" : flavor.move, flavor.label);
      }
    }
  };

  window.addEventListener("scroll", () => updateScrollUI(true), { passive: true });
  window.addEventListener("resize", () => {
    buddyState.x = Math.min(buddyState.x, Math.max(56, window.innerWidth - 120));
    buddyState.y = Math.min(buddyState.y, Math.max(84, window.innerHeight - 108));
    updateScrollUI(false);
  });
  updateScrollUI(false);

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
      title: "BhajamISai",
      summary: "Built to make exploring and listening to devotional bhajans simple, clean, and easy to come back to.",
      steps: [
        { label: "01 / WHY I BUILT IT", text: "Wanted a straightforward personal project that solves something real for myself and family." },
        { label: "02 / WHAT'S NEXT", text: "Drop in your live demo link, GitHub repo URL, and tech stack right here in script.js." }
      ]
    },
    studyhub: {
      index: "02 / PRJ",
      title: "StudyHub",
      summary: "A student productivity hub designed to keep courses, notes, and focus sessions in one uncluttered place.",
      steps: [
        { label: "01 / THE IDEA", text: "Built around surviving first-year Waterloo Math/BBA coursework without tab overload." },
        { label: "02 / WHAT'S NEXT", text: "Add screenshots, repo link, and your favorite feature once you push it to GitHub." }
      ]
    },
    pokemon: {
      index: "03 / PRJ",
      title: "Pokémon Match Predictor",
      summary: "A machine learning project combining my love for AI and Pokémon to predict head-to-head battle winners.",
      steps: [
        { label: "01 / HOW IT WORKS", text: "Uses Pokémon stats, type advantages, and battle attributes to estimate match outcomes." },
        { label: "02 / WHAT'S NEXT", text: "Include model accuracy, dataset notes, and an interactive demo link." }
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
