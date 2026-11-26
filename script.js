/**
 * ============================================================================
 * ATHARAV BALOTRA — PERSONAL DEVELOPER PORTFOLIO
 * SCRIPT.JS: Continuous Daylight Cycle Engine & Voxel Motion Architecture
 * 
 * Modules:
 *   1. Continuous Minecraft Daylight Cycle Engine (Auto-Theme by Local Time)
 *   2. Dynamic Time-Based Greeting & Live Digital World-Clock
 *   3. Falling Pixel Oak/Azalea Leaves & Twinkling Stars Canvas
 *   4. Block-Pop Voxel Scroll Reveals (IntersectionObserver)
 *   5. Procedural Minecraft Sound Effects (Web Audio API)
 *   6. Folder Tabs Scrollspy for Top HUD
 *   7. 1-Click Email Copy with "Item Acquired!" HUD Toast Notification
 *   8. Mobile Drawer Navigation
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. CONTINUOUS MINECRAFT DAYLIGHT CYCLE ENGINE & GREETING
     -------------------------------------------------------------------------- */
  const themeBtn = document.getElementById('mcThemeBtn');
  const themeIcon = document.getElementById('mcThemeIcon');
  const themeLabel = document.getElementById('mcThemeLabel');
  const greetingText = document.getElementById('mcGreetingText');
  const worldClockText = document.getElementById('mcWorldClockText');

  // SVG Icons for Theme Phases
  const icons = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    noon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    sunset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="23" y2="18"/><line x1="19.78" y1="11.64" x2="18.36" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };

  // Determine daylight cycle phase from local time
  const getDaylightPhase = (date = new Date()) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const timeVal = hours + minutes / 60;

    // 06:00 – 11:59 (Morning)
    if (timeVal >= 6 && timeVal < 12) {
      return { theme: 'day', key: 'SUN', name: 'OVERWORLD MORNING', icon: icons.sun };
    }
    // 12:00 – 16:59 (Afternoon High-Noon)
    if (timeVal >= 12 && timeVal < 17) {
      return { theme: 'noon', key: 'NOON', name: 'GOLDEN HIGH-NOON', icon: icons.noon };
    }
    // 17:00 – 19:59 (Sunset / Dusk)
    if (timeVal >= 17 && timeVal < 20) {
      return { theme: 'sunset', key: 'DUSK', name: 'SUNSET DUSK', icon: icons.sunset };
    }
    // 20:00 – 05:59 (Night)
    return { theme: 'night', key: 'NIGHT', name: 'NETHER MIDNIGHT', icon: icons.moon };
  };

  // Determine dynamic time-based greeting text
  const getGreetingText = (date = new Date()) => {
    const hours = date.getHours();
    if (hours >= 5 && hours < 12) {
      return "GOOD MORNING, EXPLORER — WELCOME TO ATHARAV'S WORLD";
    }
    if (hours >= 12 && hours < 17) {
      return "GOOD AFTERNOON, EXPLORER — WELCOME TO ATHARAV'S WORLD";
    }
    if (hours >= 17 && hours < 21) {
      return "GOOD EVENING, EXPLORER — WELCOME TO ATHARAV'S WORLD";
    }
    return "GOOD NIGHT, EXPLORER — WELCOME TO ATHARAV'S WORLD";
  };

  // Current active mode: 'auto' | 'day' | 'sunset' | 'night'
  let currentMode = 'auto';
  try {
    const saved = localStorage.getItem('mc_theme_mode');
    if (saved && ['auto', 'day', 'sunset', 'night'].includes(saved)) {
      currentMode = saved;
    }
  } catch (e) {}

  // Apply theme and update HUD elements
  const applyDaylightTheme = (mode, persist = false) => {
    currentMode = mode;
    if (persist) {
      try {
        localStorage.setItem('mc_theme_mode', mode);
      } catch (e) {}
    }

    const now = new Date();
    const autoPhase = getDaylightPhase(now);

    let effectiveTheme = 'day';
    let btnLabel = '';
    let btnIcon = icons.sun;

    if (mode === 'auto') {
      effectiveTheme = autoPhase.theme;
      btnLabel = `AUTO (${autoPhase.key})`;
      btnIcon = autoPhase.icon;
    } else if (mode === 'day') {
      effectiveTheme = 'day';
      btnLabel = 'MANUAL (DAY)';
      btnIcon = icons.sun;
    } else if (mode === 'sunset') {
      effectiveTheme = 'sunset';
      btnLabel = 'MANUAL (DUSK)';
      btnIcon = icons.sunset;
    } else if (mode === 'night') {
      effectiveTheme = 'night';
      btnLabel = 'MANUAL (NIGHT)';
      btnIcon = icons.moon;
    }

    document.documentElement.setAttribute('data-theme', effectiveTheme);
    document.documentElement.setAttribute('data-theme-mode', mode);

    // Celestial Sun, Volumetric Sunlight Rays, and Moon Real-Time Arc Engine
    const timeVal = now.getHours() + now.getMinutes() / 60;
    if (mode === 'auto') {
      if (timeVal >= 6 && timeVal < 12) {
        // Morning arc (06:00 – 11:59): Rising golden-white Sun in upper-left sky
        const t = (timeVal - 6) / 6;
        const sunX = 12 + t * 26; // 12% -> 38%
        const sunY = 22 - t * 11; // 22% -> 11%
        const raysAngle = 35 + t * 30; // 35deg -> 65deg
        document.documentElement.style.setProperty('--sun-x', `${sunX}%`);
        document.documentElement.style.setProperty('--sun-y', `${sunY}%`);
        document.documentElement.style.setProperty('--rays-angle', `${raysAngle}deg`);
        document.documentElement.style.removeProperty('--moon-x');
        document.documentElement.style.removeProperty('--moon-y');
      } else if (timeVal >= 12 && timeVal < 17) {
        // Afternoon high-noon arc (12:00 – 16:59): Overhead radiant Sun
        const t = (timeVal - 12) / 5;
        const sunX = 38 + t * 26; // 38% -> 64%
        const sunY = 11 + t * 15; // 11% -> 26%
        const raysAngle = 65 + t * 35; // 65deg -> 100deg
        document.documentElement.style.setProperty('--sun-x', `${sunX}%`);
        document.documentElement.style.setProperty('--sun-y', `${sunY}%`);
        document.documentElement.style.setProperty('--rays-angle', `${raysAngle}deg`);
        document.documentElement.style.removeProperty('--moon-x');
        document.documentElement.style.removeProperty('--moon-y');
      } else if (timeVal >= 17 && timeVal < 20) {
        // Sunset low-hanging arc (17:00 – 19:59): Low amber-orange Sun near horizon
        const t = (timeVal - 17) / 3;
        const sunX = 64 + t * 14; // 64% -> 78%
        const sunY = 26 + t * 24; // 26% -> 50%
        const raysAngle = -30 - t * 20; // -30deg -> -50deg
        document.documentElement.style.setProperty('--sun-x', `${sunX}%`);
        document.documentElement.style.setProperty('--sun-y', `${sunY}%`);
        document.documentElement.style.setProperty('--rays-angle', `${raysAngle}deg`);
        document.documentElement.style.removeProperty('--moon-x');
        document.documentElement.style.removeProperty('--moon-y');
      } else {
        // Night (20:00 – 05:59): Silver Moon traversing upper sky with stars
        const t = timeVal >= 20 ? (timeVal - 20) / 10 : (timeVal + 4) / 10;
        const moonX = 68 + t * 16; // 68% -> 84%
        const moonY = 20 - Math.sin(t * Math.PI) * 8; // 20% -> 12% -> 20%
        document.documentElement.style.removeProperty('--sun-x');
        document.documentElement.style.removeProperty('--sun-y');
        document.documentElement.style.removeProperty('--rays-angle');
        document.documentElement.style.setProperty('--moon-x', `${moonX}%`);
        document.documentElement.style.setProperty('--moon-y', `${moonY}%`);
      }
    } else {
      // Manual preview override: clear inline overrides so CSS variables take effect smoothly (0.6s)
      document.documentElement.style.removeProperty('--sun-x');
      document.documentElement.style.removeProperty('--sun-y');
      document.documentElement.style.removeProperty('--rays-angle');
      document.documentElement.style.removeProperty('--moon-x');
      document.documentElement.style.removeProperty('--moon-y');
    }

    if (themeIcon) themeIcon.innerHTML = btnIcon;
    if (themeLabel) themeLabel.textContent = btnLabel;

    // Update greeting & world-clock
    if (greetingText) {
      greetingText.textContent = getGreetingText(now);
    }
    if (worldClockText) {
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      worldClockText.textContent = `LOCAL TIME: ${hh}:${mm} · ${autoPhase.name}`;
    }
  };

  // Initialize theme
  applyDaylightTheme(currentMode, false);

  // Cycle mode on theme button click: AUTO -> DAY -> SUNSET -> NIGHT -> AUTO
  if (themeBtn) {
    themeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const cycle = ['auto', 'day', 'sunset', 'night'];
      const nextIndex = (cycle.indexOf(currentMode) + 1) % cycle.length;
      applyDaylightTheme(cycle[nextIndex], true);
    });
  }

  // Update clock & auto-theme smoothly every minute
  setInterval(() => {
    const now = new Date();
    if (greetingText) greetingText.textContent = getGreetingText(now);
    const autoPhase = getDaylightPhase(now);
    if (worldClockText) {
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      worldClockText.textContent = `LOCAL TIME: ${hh}:${mm} · ${autoPhase.name}`;
    }
    if (currentMode === 'auto') {
      applyDaylightTheme('auto', false);
    }
  }, 60000);

  /* --------------------------------------------------------------------------
     2. AMBIENT OVERWORLD PARTICLES (DAY & NIGHT REACTIVE CANVAS)
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('mcLeavesCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    // 1. Falling Pixel Oak/Azalea Leaves (Flutter with 3D contraction)
    const leafCount = 18;
    const leaves = [];
    for (let i = 0; i < leafCount; i++) {
      leaves.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        size: Math.random() > 0.5 ? 7 : 9,
        speedY: 0.7 + Math.random() * 0.7,
        swayAmp: 20 + Math.random() * 25,
        swaySpeed: 0.02 + Math.random() * 0.02,
        swayOffset: Math.random() * Math.PI * 2,
        flipAngle: Math.random() * Math.PI * 2,
        flipSpeed: 0.025 + Math.random() * 0.03,
        rotStep: Math.floor(Math.random() * 4),
        rotTimer: Math.random() * 120,
        colorIndex: Math.floor(Math.random() * 5)
      });
    }

    // 2. Daytime Sunlit Dust Motes
    const moteCount = 16;
    const motes = [];
    for (let i = 0; i < moteCount; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 1.5 + Math.random() * 2,
        speedY: 0.15 + Math.random() * 0.35,
        driftSpeed: 0.01 + Math.random() * 0.015,
        driftOffset: Math.random() * Math.PI * 2,
        opacity: 0.2 + Math.random() * 0.4
      });
    }

    // 3. Sunset Rising Ember Sparks
    const emberCount = 20;
    const embers = [];
    for (let i = 0; i < emberCount; i++) {
      embers.push({
        x: Math.random() * width,
        y: height + Math.random() * 80,
        size: 2 + Math.random() * 2,
        speedY: -(0.6 + Math.random() * 0.8),
        driftSpeed: 0.03 + Math.random() * 0.03,
        driftOffset: Math.random() * Math.PI * 2,
        flickerOffset: Math.random() * 10,
        colorIndex: Math.random() > 0.4 ? 0 : 1
      });
    }

    // 4. Night Minecraft XP Orbs & Fireflies
    const orbCount = 22;
    const orbs = [];
    for (let i = 0; i < orbCount; i++) {
      orbs.push({
        x: Math.random() * width,
        y: height + Math.random() * 100,
        size: 3 + Math.random() * 2,
        speedY: -(0.35 + Math.random() * 0.55),
        driftSpeed: 0.02 + Math.random() * 0.02,
        driftOffset: Math.random() * Math.PI * 2,
        pulseSpeed: 0.04 + Math.random() * 0.03,
        pulsePhase: Math.random() * Math.PI * 2,
        isEmerald: Math.random() > 0.4
      });
    }

    // 5. Night Background Stars (45 stars in canvas + 42 in CSS stars vault)
    const starCount = 45;
    const stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * (height * 0.6),
        size: Math.random() > 0.7 ? 3 : 2,
        opacity: Math.random(),
        twinkleSpeed: 0.01 + Math.random() * 0.02
      });
    }

    let isPaused = false;
    document.addEventListener('visibilitychange', () => {
      isPaused = document.hidden;
    });

    // Draw pixel leaf with 3D horizontal flutter
    const drawPixelLeaf = (x, y, size, color, rotStep, flipScale) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(Math.max(0.15, flipScale), 1); // 3D flutter contraction
      ctx.rotate((rotStep * Math.PI) / 2);

      ctx.fillStyle = color;
      ctx.fillRect(-size / 2, -size / 2, size, size);

      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(-size / 2, size / 2 - 2, size, 2);
      ctx.fillRect(size / 2 - 2, -size / 2, 2, size);

      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fillRect(-size / 2, -size / 2, 2, 2);

      ctx.restore();
    };

    // Draw pulsing Minecraft XP orb with radial glow
    const drawXPOrb = (x, y, size, isEmerald, opacity) => {
      ctx.save();
      const coreColor = isEmerald ? '#4ADE80' : '#FACC15';
      const glowColor = isEmerald ? 'rgba(74, 222, 128, ' : 'rgba(250, 204, 21, ';

      // Soft radial glow aura
      const grad = ctx.createRadialGradient(x, y, 0, x, y, size * 2.8);
      grad.addColorStop(0, glowColor + (opacity * 0.5) + ')');
      grad.addColorStop(1, glowColor + '0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, size * 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Pixel square core
      ctx.fillStyle = coreColor;
      ctx.globalAlpha = Math.min(1, opacity + 0.2);
      ctx.fillRect(x - size / 2, y - size / 2, size, size);

      // Bright center glint
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x - 1, y - 1, 2, 2);

      ctx.restore();
    };

    let tick = 0;
    const animateParticles = () => {
      if (!isPaused) {
        tick++;
        ctx.clearRect(0, 0, width, height);

        const currentTheme = document.documentElement.getAttribute('data-theme') || 'day';

        // ----------------- NIGHT PHASE -----------------
        if (currentTheme === 'night') {
          // Twinkling pixel stars
          stars.forEach((star) => {
            star.opacity += star.twinkleSpeed;
            if (star.opacity > 1 || star.opacity < 0.15) {
              star.twinkleSpeed = -star.twinkleSpeed;
            }
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, Math.min(1, star.opacity))})`;
            ctx.fillRect(star.x, star.y, star.size, star.size);
          });

          // Softly pulsing emerald/gold XP orbs & fireflies drifting upward
          orbs.forEach((orb) => {
            orb.y += orb.speedY;
            orb.driftOffset += orb.driftSpeed;
            orb.pulsePhase += orb.pulseSpeed;

            const currentX = orb.x + Math.sin(orb.driftOffset) * 16;
            const currentOpacity = 0.35 + 0.45 * Math.sin(orb.pulsePhase);

            drawXPOrb(currentX, orb.y, orb.size, orb.isEmerald, currentOpacity);

            // Reset orb when off top
            if (orb.y < -30) {
              orb.y = height + 20;
              orb.x = Math.random() * width;
            }
          });

        // ----------------- SUNSET PHASE -----------------
        } else if (currentTheme === 'sunset') {
          const sunsetPalette = ['#D97706', '#EA580C', '#F59E0B', '#B45309', '#92400E'];

          // Golden autumn leaves
          leaves.forEach((leaf) => {
            leaf.y += leaf.speedY;
            leaf.swayOffset += leaf.swaySpeed;
            leaf.flipAngle += leaf.flipSpeed;
            const currentX = leaf.x + Math.sin(leaf.swayOffset) * leaf.swayAmp;
            const flipScale = Math.abs(Math.cos(leaf.flipAngle));

            leaf.rotTimer += 1;
            if (leaf.rotTimer > 120) {
              leaf.rotStep = (leaf.rotStep + 1) % 4;
              leaf.rotTimer = 0;
            }

            const color = sunsetPalette[leaf.colorIndex % sunsetPalette.length];
            drawPixelLeaf(currentX, leaf.y, leaf.size, color, leaf.rotStep, flipScale);

            if (leaf.y > height + 20) {
              leaf.y = -20;
              leaf.x = Math.random() * width;
            }
          });

          // Rising ember sparks
          embers.forEach((ember) => {
            ember.y += ember.speedY;
            ember.driftOffset += ember.driftSpeed;
            const currentX = ember.x + Math.sin(ember.driftOffset) * 14;
            const flicker = 0.4 + 0.5 * Math.sin(tick * 0.1 + ember.flickerOffset);

            ctx.fillStyle = ember.colorIndex === 0
              ? `rgba(249, 115, 22, ${Math.max(0, flicker)})`
              : `rgba(251, 191, 36, ${Math.max(0, flicker)})`;
            ctx.fillRect(currentX, ember.y, ember.size, ember.size);

            if (ember.y < -20) {
              ember.y = height + 10;
              ember.x = Math.random() * width;
            }
          });

        // ----------------- DAY & AFTERNOON PHASE -----------------
        } else {
          const dayPalette = ['#3C8527', '#5E9D34', '#7ED348', '#4BA232', '#65A30D'];

          // Falling oak leaves with 3D flutter
          leaves.forEach((leaf) => {
            leaf.y += leaf.speedY;
            leaf.swayOffset += leaf.swaySpeed;
            leaf.flipAngle += leaf.flipSpeed;
            const currentX = leaf.x + Math.sin(leaf.swayOffset) * leaf.swayAmp;
            const flipScale = Math.abs(Math.cos(leaf.flipAngle));

            leaf.rotTimer += 1;
            if (leaf.rotTimer > 120) {
              leaf.rotStep = (leaf.rotStep + 1) % 4;
              leaf.rotTimer = 0;
            }

            const color = dayPalette[leaf.colorIndex % dayPalette.length];
            drawPixelLeaf(currentX, leaf.y, leaf.size, color, leaf.rotStep, flipScale);

            if (leaf.y > height + 20) {
              leaf.y = -20;
              leaf.x = Math.random() * width;
            }
          });

          // Drifting sunlit dust motes
          motes.forEach((mote) => {
            mote.y += mote.speedY;
            mote.driftOffset += mote.driftSpeed;
            const currentX = mote.x + Math.sin(mote.driftOffset) * 12;

            ctx.fillStyle = `rgba(254, 240, 138, ${mote.opacity})`;
            ctx.fillRect(currentX, mote.y, mote.size, mote.size);

            if (mote.y > height + 10) {
              mote.y = -10;
              mote.x = Math.random() * width;
            }
          });
        }
      }

      requestAnimationFrame(animateParticles);
    };

    requestAnimationFrame(animateParticles);
  }

  /* --------------------------------------------------------------------------
     3. STAGGERED 60ms VOXEL CASCADE SCROLL REVEALS
     -------------------------------------------------------------------------- */
  const initScrollReveals = () => {
    const popElements = document.querySelectorAll('.mc-reveal-pop');
    if (!popElements.length) return;

    if (prefersReducedMotion) {
      popElements.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const sections = document.querySelectorAll('.mc-section, .mc-container');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.mc-reveal-pop:not(.in-view)');
          cards.forEach((card, idx) => {
            setTimeout(() => {
              card.classList.add('in-view');
            }, idx * 60); // Staggered 60ms rhythmic spring entrance
          });
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.05
    });

    sections.forEach((sec) => observer.observe(sec));
  };

  /* --------------------------------------------------------------------------
     4. PROCEDURAL MINECRAFT SOUND EFFECTS (WEB AUDIO API)
     -------------------------------------------------------------------------- */
  let audioCtx = null;

  const getAudioContext = () => {
    if (!audioCtx) {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (AudioCtxClass) audioCtx = new AudioCtxClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  };

  const playClickSound = () => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      const now = ctx.currentTime;
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(35, now + 0.035);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch (e) {}
  };

  const playLevelUpSound = () => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const notes = [587.33, 880];

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        const start = now + (i * 0.08);
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.18, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + 0.18);
      });
    } catch (e) {}
  };

  const initAudioTriggers = () => {
    const interactiveElements = document.querySelectorAll(
      '.mc-btn, .mc-hud-tab-link, .mc-theme-btn, .mc-slot[role="button"], .mc-mobile-drawer-link'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('click', () => {
        playClickSound();
      });
    });
  };

  /* --------------------------------------------------------------------------
     5. FOLDER TABS SCROLLSPY & SMOOTH SLIDING ACTIVE PILL
     -------------------------------------------------------------------------- */
  const initScrollspy = () => {
    const sections = document.querySelectorAll('.mc-section');
    const desktopLinks = document.querySelectorAll('.mc-hud-tab-link');
    const mobileLinks = document.querySelectorAll('.mc-mobile-drawer-link');
    const indicator = document.getElementById('mcNavIndicator');
    const tabsList = document.getElementById('hudTabsList');

    if (!sections.length || !desktopLinks.length) return;

    const updateIndicator = (activeEl) => {
      if (!indicator || !tabsList || !activeEl) return;
      const tabsRect = tabsList.getBoundingClientRect();
      const linkRect = activeEl.getBoundingClientRect();
      const left = linkRect.left - tabsRect.left;

      indicator.style.transform = `translateX(${left}px)`;
      indicator.style.width = `${linkRect.width}px`;
      indicator.style.opacity = '1';
    };

    const onScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const triggerThreshold = scrollY + 160;

      let activeId = '';

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (triggerThreshold >= top && triggerThreshold < top + height) {
          activeId = section.getAttribute('id');
        }
      });

      if (!activeId && scrollY < 200) {
        activeId = 'about';
      }

      if (activeId) {
        let activeEl = null;
        desktopLinks.forEach((link) => {
          if (link.getAttribute('data-section') === activeId) {
            link.classList.add('active');
            activeEl = link;
          } else {
            link.classList.remove('active');
          }
        });

        if (activeEl) {
          updateIndicator(activeEl);
        }

        mobileLinks.forEach((link) => {
          const href = link.getAttribute('href');
          if (href === `#${activeId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      const currentActive = tabsList.querySelector('.mc-hud-tab-link.active');
      if (currentActive) updateIndicator(currentActive);
    }, { passive: true });

    onScroll();
  };

  /* --------------------------------------------------------------------------
     6. TOP HUD XP SCROLL PROGRESS BAR & MULTI-LAYER PARALLAX
     -------------------------------------------------------------------------- */
  const initScrollLinkedXPBarAndParallax = () => {
    const scrollBar = document.getElementById('mcNavScrollBar');
    let ticking = false;

    const updateScrollMetrics = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;

      if (scrollBar) {
        scrollBar.style.width = `${Math.min(100, Math.max(0, scrollPercent))}%`;
      }

      if (!prefersReducedMotion) {
        document.documentElement.style.setProperty('--scroll', scrollY);
      }

      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollMetrics);
        ticking = true;
      }
    }, { passive: true });

    updateScrollMetrics();
  };

  /* --------------------------------------------------------------------------
     7. INTERACTIVE SKILL XP BAR FILL (VIEWPORT TRIGGERED)
     -------------------------------------------------------------------------- */
  const initSkillXPBarAnimation = () => {
    const skillsSec = document.getElementById('skills');
    const xpFill = document.querySelector('.mc-xp-fill');
    if (!skillsSec || !xpFill) return;

    if (prefersReducedMotion) {
      xpFill.classList.add('animated');
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          xpFill.classList.add('animated');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    observer.observe(skillsSec);
  };

  /* --------------------------------------------------------------------------
     8. 3D CURSOR-TRACKING SPECULAR SHEEN & SUBTLE TILT
     -------------------------------------------------------------------------- */
  const init3DCardTilt = () => {
    if (prefersReducedMotion || window.innerWidth < 820) return;

    const tiltCards = document.querySelectorAll(
      '.mc-pr-card, .mc-project-card, .mc-skill-card, .mc-hero-card, .mc-edu-card, .mc-deployed-card'
    );

    tiltCards.forEach((card) => {
      let isHovered = false;

      card.addEventListener('mouseenter', () => {
        isHovered = true;
      });

      card.addEventListener('mousemove', (e) => {
        if (!isHovered) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        // Subtle, restrained ±2.5deg tilt
        const tiltX = (y - 0.5) * -5;
        const tiltY = (x - 0.5) * 5;

        card.style.setProperty('--mouse-x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--mouse-y', `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(800px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener('mouseleave', () => {
        isHovered = false;
        card.style.transform = '';
      });
    });
  };

  /* --------------------------------------------------------------------------
     9. TACTILE BUTTON MICRO-INTERACTIONS (ARROW WRAPPER)
     -------------------------------------------------------------------------- */
  const initButtonMicroInteractions = () => {
    document.querySelectorAll('.mc-btn').forEach((btn) => {
      if (!btn.querySelector('.mc-arrow')) {
        btn.innerHTML = btn.innerHTML.replace(/([↗→↓])(\s*)$/, '<span class="mc-arrow">$1</span>$2');
      }
    });
  };

  /* --------------------------------------------------------------------------
     10. 1-CLICK EMAIL COPY WITH MINECRAFT TOAST
     -------------------------------------------------------------------------- */
  const initCopyEmail = () => {
    const copyCard = document.getElementById('copyEmailCard');
    const toast = document.getElementById('mcToast');
    const toastMsg = document.getElementById('mcToastMsg');

    if (!copyCard || !toast) return;

    const email = 'atharavbalotra08@gmail.com';
    let toastTimeout = null;

    copyCard.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const textArea = document.createElement('textarea');
          textArea.value = email;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
        }

        playLevelUpSound();

        if (toastMsg) {
          toastMsg.textContent = 'ITEM ACQUIRED: Email copied to clipboard!';
        }
        toast.classList.add('show');

        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
          toast.classList.remove('show');
        }, 3200);

      } catch (err) {
        window.location.href = `mailto:${email}`;
      }
    });

    copyCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        copyCard.click();
      }
    });
  };

  /* --------------------------------------------------------------------------
     11. MOBILE DRAWER NAVIGATION
     -------------------------------------------------------------------------- */
  const initMobileDrawer = () => {
    const menuBtn = document.getElementById('mcMobileMenuBtn');
    const drawer = document.getElementById('mcMobileDrawer');
    const mobileLinks = document.querySelectorAll('.mc-mobile-drawer-link');

    if (!menuBtn || !drawer) return;

    const toggle = () => {
      const isOpen = drawer.classList.contains('open');
      if (isOpen) {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        menuBtn.setAttribute('aria-expanded', 'false');
      } else {
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    };

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle();
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && !menuBtn.contains(e.target)) {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  };

  /* --------------------------------------------------------------------------
     INITIALIZE ALL MODULES
     -------------------------------------------------------------------------- */
  initAudioTriggers();
  initButtonMicroInteractions();
  initScrollspy();
  initScrollLinkedXPBarAndParallax();
  initScrollReveals();
  initSkillXPBarAnimation();
  init3DCardTilt();
  initCopyEmail();
  initMobileDrawer();
});
