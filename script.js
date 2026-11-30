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

    if (window.sync3DVoxelTheme) {
      window.sync3DVoxelTheme(effectiveTheme);
    }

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
     12. INTERACTIVE HERO GRASS BLOCK (3D CURSOR TILT & SPRING SPIN)
     -------------------------------------------------------------------------- */
  const initHeroGrassBlock = () => {
    const emblem = document.getElementById('mcHeroEmblem');
    const wrap = document.getElementById('mcHeroEmblemWrap');
    if (!emblem || !wrap) return;

    let isSpinning = false;

    if (!prefersReducedMotion && window.innerWidth >= 820) {
      const onMouseMove = (e) => {
        if (isSpinning) return;
        const rect = wrap.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = (e.clientX - centerX) / (rect.width * 1.5);
        const deltaY = (e.clientY - centerY) / (rect.height * 1.5);

        const clampedX = Math.max(-1, Math.min(1, deltaX));
        const clampedY = Math.max(-1, Math.min(1, deltaY));

        const tiltX = clampedY * -12;
        const tiltY = clampedX * 12;

        emblem.style.transform = `perspective(400px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(1.08)`;
      };

      const onMouseLeave = () => {
        if (isSpinning) return;
        emblem.style.transform = '';
      };

      wrap.addEventListener('mousemove', onMouseMove);
      wrap.addEventListener('mouseleave', onMouseLeave);
    }

    const triggerSpin = (e) => {
      isSpinning = true;
      emblem.style.transform = '';
      emblem.classList.remove('spinning');
      void emblem.offsetWidth; // force reflow
      emblem.classList.add('spinning');

      const rect = emblem.getBoundingClientRect();
      const burstX = e.clientX || (rect.left + rect.width / 2);
      const burstY = e.clientY || (rect.top + rect.height / 2);
      spawnXPBurst(burstX, burstY, 6);

      setTimeout(() => {
        isSpinning = false;
        emblem.classList.remove('spinning');
      }, 620);
    };

    emblem.addEventListener('click', triggerSpin);
    emblem.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerSpin(e);
      }
    });
  };

  /* --------------------------------------------------------------------------
     13. CLICK XP ORB BURST (5-7 GLOWING PIXEL ORBS)
     -------------------------------------------------------------------------- */
  const spawnXPBurst = (x, y, count) => {
    if (prefersReducedMotion) return;
    const numOrbs = count || (Math.floor(Math.random() * 3) + 5); // 5–7 orbs
    const colors = [
      { bg: '#4ADE80', glow: 'rgba(74, 222, 128, 0.9)' },
      { bg: '#22C55E', glow: 'rgba(34, 197, 94, 0.9)' },
      { bg: '#FACC15', glow: 'rgba(250, 204, 21, 0.9)' },
      { bg: '#FEF08A', glow: 'rgba(254, 240, 138, 0.95)' }
    ];

    for (let i = 0; i < numOrbs; i++) {
      const orb = document.createElement('div');
      orb.className = 'mc-xp-orb-particle';
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.floor(Math.random() * 4) + 6; // 6px to 9px

      const angle = (Math.PI * 2 * i) / numOrbs + (Math.random() - 0.5) * 0.6;
      const distance = Math.random() * 28 + 16;
      const txMid = Math.cos(angle) * distance;
      const tyMid = Math.sin(angle) * distance - (Math.random() * 18 + 12);

      const txEnd = txMid + (Math.random() - 0.5) * 24;
      const tyEnd = tyMid - (Math.random() * 50 + 35); // float upward

      orb.style.width = `${size}px`;
      orb.style.height = `${size}px`;
      orb.style.left = `${x}px`;
      orb.style.top = `${y}px`;
      orb.style.backgroundColor = color.bg;
      orb.style.boxShadow = `0 0 8px ${color.glow}, inset 0 0 2px #FFFFFF`;
      orb.style.setProperty('--tx-mid', `${txMid.toFixed(1)}px`);
      orb.style.setProperty('--ty-mid', `${tyMid.toFixed(1)}px`);
      orb.style.setProperty('--tx-end', `${txEnd.toFixed(1)}px`);
      orb.style.setProperty('--ty-end', `${tyEnd.toFixed(1)}px`);

      document.body.appendChild(orb);

      setTimeout(() => {
        orb.remove();
      }, 720);
    }
  };

  const initClickXPBurst = () => {
    document.addEventListener('click', (e) => {
      const target = e.target.closest(
        'a[target="_blank"], .mc-btn, .mc-project-btn, .mc-skill-link-pill, .mc-achieve-link, .mc-deployed-link, .mc-contact-card'
      );
      if (!target) return;

      let clickX = e.clientX;
      let clickY = e.clientY;

      if (!clickX && !clickY) {
        const rect = target.getBoundingClientRect();
        clickX = rect.left + rect.width / 2;
        clickY = rect.top + rect.height / 2;
      }

      spawnXPBurst(clickX, clickY);
    }, { passive: true });
  };

  /* --------------------------------------------------------------------------
     14. LIVE STATUS CYCLER PILL (CROSS-FADES EVERY 3.5S)
     -------------------------------------------------------------------------- */
  const initStatusCycler = () => {
    const statusText = document.getElementById('mcStatusText');
    if (!statusText) return;

    const statuses = [
      'Founding Intern @ Kixar',
      '10 Verified S&AI PRs',
      'Building AI & Full-Stack Apps'
    ];

    let currentIndex = 0;

    setInterval(() => {
      if (document.hidden) return;
      currentIndex = (currentIndex + 1) % statuses.length;
      const nextStatus = statuses[currentIndex];

      if (prefersReducedMotion) {
        statusText.textContent = nextStatus;
        return;
      }

      statusText.classList.add('fading-out');

      setTimeout(() => {
        statusText.textContent = nextStatus;
        statusText.classList.remove('fading-out');
        statusText.classList.add('fading-in-prep');

        void statusText.offsetWidth; // trigger reflow
        statusText.classList.remove('fading-in-prep');
      }, 350);
    }, 3500);
  };

  /* --------------------------------------------------------------------------
     15. THREE.JS 3D MINECRAFT VOXEL WORLD ENGINE & FLYTHROUGH
     -------------------------------------------------------------------------- */
  const init3DVoxelEngine = () => {
    const canvas = document.getElementById('mc3dCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    // 1. Scene, Camera, Renderer Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 260);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (e) {
      console.warn('WebGL initialization failed:', e);
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    // 2. Scene Fog & Lighting (Daylight-Cycle Synced)
    const fog = new THREE.FogExp2(0x93C5FD, 0.013);
    scene.fog = fog;

    const ambientLight = new THREE.AmbientLight(0xE0F2FE, 0.72);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xFFFBEB, 1.25);
    dirLight.position.set(35, 65, -30);
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x7ED348, 0.35);
    rimLight.position.set(-30, 20, 30);
    scene.add(rimLight);

    // 3. Block Geometry & Materials
    const blockSize = 1.6;
    const boxGeom = new THREE.BoxGeometry(blockSize, blockSize, blockSize);

    const grassMat = new THREE.MeshLambertMaterial({ color: 0x5E9D34 });
    const dirtMat = new THREE.MeshLambertMaterial({ color: 0x5C4033 });
    const stoneMat = new THREE.MeshLambertMaterial({ color: 0x5A5D64 });
    const oreMat = new THREE.MeshLambertMaterial({
      color: 0x3F4349,
      emissive: 0x10B981,
      emissiveIntensity: 0.55
    });
    const woodMat = new THREE.MeshLambertMaterial({ color: 0x5D3E24 });
    const leavesMat = new THREE.MeshLambertMaterial({ color: 0x38761D });
    const lanternMat = new THREE.MeshLambertMaterial({
      color: 0xF59E0B,
      emissive: 0xF59E0B,
      emissiveIntensity: 1.6
    });
    const cloudMat = new THREE.MeshLambertMaterial({
      color: 0xFFFFFF,
      transparent: true,
      opacity: 0.85
    });

    // Positions collections
    const grassPos = [];
    const dirtPos = [];
    const stonePos = [];
    const orePos = [];
    const woodPos = [];
    const leavesPos = [];
    const cloudPos = [];
    const lanternPos = [];

    // 4. Procedural Voxel Terrain Generation (Valley & Hills)
    for (let x = -15; x <= 15; x += 1) {
      for (let z = -50; z <= 50; z += 1.6) {
        const valleyCenter = Math.sin(z * 0.08) * 6.5;
        const dist = Math.abs(x - valleyCenter);
        let h = Math.sin(x * 0.22) * 2.6 + Math.cos(z * 0.1) * 3.0 + Math.sin((x + z) * 0.12) * 1.8;
        if (dist < 5.5) h -= (5.5 - dist) * 0.8;
        const by = Math.round(h);

        grassPos.push({ x: x * blockSize, y: by * blockSize, z: z * blockSize });
        dirtPos.push({ x: x * blockSize, y: (by - 1) * blockSize, z: z * blockSize });

        if (dist > 6 && by > 1) {
          if ((x + Math.floor(z) * 7) % 19 === 0) {
            orePos.push({ x: x * blockSize, y: (by - 2) * blockSize, z: z * blockSize });
          } else {
            stonePos.push({ x: x * blockSize, y: (by - 2) * blockSize, z: z * blockSize });
          }
        }

        // Hilltop Oak Trees
        if (dist > 7.2 && by >= 3 && ((x * 13 + Math.floor(z) * 17) % 35 === 0)) {
          const tx = x * blockSize;
          const ty = by * blockSize;
          const tz = z * blockSize;
          for (let tyOffset = 1; tyOffset <= 4; tyOffset++) {
            woodPos.push({ x: tx, y: ty + tyOffset * blockSize, z: tz });
          }
          for (let lx = -1; lx <= 1; lx++) {
            for (let lz = -1; lz <= 1; lz++) {
              for (let ly = 4; ly <= 5; ly++) {
                if (ly === 5 && (Math.abs(lx) === 1 && Math.abs(lz) === 1)) continue;
                leavesPos.push({ x: tx + lx * blockSize, y: ty + ly * blockSize, z: tz + lz * blockSize });
              }
            }
          }
        }
      }
    }

    // 5. Floating Sky Islands
    const islands = [
      { cx: -13, cy: 11, cz: -35, r: 3, hasTree: true },
      { cx: 14, cy: 15, cz: -12, r: 3.5, hasLantern: true },
      { cx: -15, cy: 17, cz: 16, r: 3, hasTree: true },
      { cx: 12, cy: 13, cz: 42, r: 3.5, hasLantern: true },
      { cx: 0, cy: 20, cz: -65, r: 4, hasOre: true }
    ];

    islands.forEach(isl => {
      const { cx, cy, cz, r, hasTree, hasLantern, hasOre } = isl;
      const radBlocks = Math.round(r);
      for (let ix = -radBlocks; ix <= radBlocks; ix++) {
        for (let iz = -radBlocks; iz <= radBlocks; iz++) {
          if (ix * ix + iz * iz <= r * r) {
            grassPos.push({ x: (cx + ix) * blockSize, y: cy * blockSize, z: (cz + iz) * blockSize });
          }
        }
      }
      const rSub1 = r - 1;
      for (let ix = -radBlocks; ix <= radBlocks; ix++) {
        for (let iz = -radBlocks; iz <= radBlocks; iz++) {
          if (ix * ix + iz * iz <= rSub1 * rSub1) {
            dirtPos.push({ x: (cx + ix) * blockSize, y: (cy - 1) * blockSize, z: (cz + iz) * blockSize });
          }
        }
      }
      const rSub2 = r - 1.8;
      for (let ix = -radBlocks; ix <= radBlocks; ix++) {
        for (let iz = -radBlocks; iz <= radBlocks; iz++) {
          if (ix * ix + iz * iz <= rSub2 * rSub2) {
            if (hasOre && (ix + iz) % 2 === 0) {
              orePos.push({ x: (cx + ix) * blockSize, y: (cy - 2) * blockSize, z: (cz + iz) * blockSize });
            } else {
              stonePos.push({ x: (cx + ix) * blockSize, y: (cy - 2) * blockSize, z: (cz + iz) * blockSize });
            }
          }
        }
      }
      stonePos.push({ x: cx * blockSize, y: (cy - 3) * blockSize, z: cz * blockSize });

      if (hasTree) {
        for (let ty = 1; ty <= 3; ty++) {
          woodPos.push({ x: cx * blockSize, y: (cy + ty) * blockSize, z: cz * blockSize });
        }
        for (let lx = -1; lx <= 1; lx++) {
          for (let lz = -1; lz <= 1; lz++) {
            for (let ly = 3; ly <= 4; ly++) {
              if (ly === 4 && (Math.abs(lx) === 1 && Math.abs(lz) === 1)) continue;
              leavesPos.push({ x: (cx + lx) * blockSize, y: (cy + ly) * blockSize, z: (cz + lz) * blockSize });
            }
          }
        }
      }
      if (hasLantern) {
        woodPos.push({ x: cx * blockSize, y: (cy + 1) * blockSize, z: cz * blockSize });
        lanternPos.push({ x: cx * blockSize, y: (cy + 2) * blockSize, z: cz * blockSize });
      }
    });

    // 6. Stepped 3D Voxel Clouds
    const cloudDefs = [
      { cx: -18, cy: 26, cz: -40, w: 6, d: 3 },
      { cx: 12, cy: 28, cz: -20, w: 7, d: 4 },
      { cx: -10, cy: 25, cz: 5, w: 5, d: 3 },
      { cx: 16, cy: 29, cz: 28, w: 8, d: 4 },
      { cx: -4, cy: 27, cz: 52, w: 6, d: 3 }
    ];

    cloudDefs.forEach(c => {
      for (let ix = -Math.floor(c.w / 2); ix <= Math.floor(c.w / 2); ix++) {
        for (let iz = -Math.floor(c.d / 2); iz <= Math.floor(c.d / 2); iz++) {
          cloudPos.push({ x: (c.cx + ix) * blockSize, y: c.cy * blockSize, z: (c.cz + iz) * blockSize });
        }
      }
    });

    // Helper: Build InstancedMesh
    const dummy = new THREE.Object3D();
    const createInstancedMesh = (positions, material) => {
      if (!positions.length) return null;
      const mesh = new THREE.InstancedMesh(boxGeom, material, positions.length);
      for (let i = 0; i < positions.length; i++) {
        dummy.position.set(positions[i].x, positions[i].y, positions[i].z);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      scene.add(mesh);
      return mesh;
    };

    createInstancedMesh(grassPos, grassMat);
    createInstancedMesh(dirtPos, dirtMat);
    createInstancedMesh(stonePos, stoneMat);
    createInstancedMesh(orePos, oreMat);
    createInstancedMesh(woodPos, woodMat);
    createInstancedMesh(leavesPos, leavesMat);
    createInstancedMesh(lanternPos, lanternMat);
    const cloudMesh = createInstancedMesh(cloudPos, cloudMat);

    // 7. Firefly & XP Particles (Glowing points around floating islands)
    const particleCount = 70;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const baseParticleCoords = [];

    const pColor1 = new THREE.Color(0x34D399); // Emerald
    const pColor2 = new THREE.Color(0xFBBF24); // Gold

    for (let i = 0; i < particleCount; i++) {
      const isl = islands[i % islands.length];
      const px = (isl.cx + (Math.random() - 0.5) * 8) * blockSize;
      const py = (isl.cy + Math.random() * 5 + 1) * blockSize;
      const pz = (isl.cz + (Math.random() - 0.5) * 8) * blockSize;

      particlePositions[i * 3] = px;
      particlePositions[i * 3 + 1] = py;
      particlePositions[i * 3 + 2] = pz;
      baseParticleCoords.push({ x: px, y: py, z: pz });

      const c = Math.random() > 0.5 ? pColor1 : pColor2;
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeom.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const particleSystem = new THREE.Points(particleGeom, particleMat);
    scene.add(particleSystem);

    // 8. Flight Path Spline (Winding gentle valley flight)
    const flightSpline = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 10, -75),
      new THREE.Vector3(-10, 14, -40),
      new THREE.Vector3(8, 16, -10),
      new THREE.Vector3(12, 13, 20),
      new THREE.Vector3(-6, 17, 50),
      new THREE.Vector3(0, 14, 80)
    ]);

    // 9. Interactive Flight State
    let isFlyMode = false;
    let flyT = 0;
    let flySpeed = 1.0;
    let mouseX = 0;
    let mouseY = 0;
    let targetPitch = 0;
    let targetYaw = 0;
    let currentPitch = 0;
    let currentYaw = 0;

    const currentCamPos = new THREE.Vector3();
    const currentLookAt = new THREE.Vector3();
    flightSpline.getPointAt(0, currentCamPos);
    flightSpline.getPointAt(0.08, currentLookAt);
    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookAt);

    // Mouse listener for parallax look-at and fly steering
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      if (isFlyMode) {
        targetYaw = -mouseX * 0.55;
        targetPitch = mouseY * 0.40;
      }
    }, { passive: true });

    // 10. Daylight Cycle Synchronizer
    window.sync3DVoxelTheme = (theme) => {
      if (!theme) return;
      if (theme === 'day' || theme === 'morning' || theme === 'noon' || theme === 'afternoon') {
        fog.color.set(0x93C5FD);
        ambientLight.color.set(0xE0F2FE);
        ambientLight.intensity = 0.75;
        dirLight.color.set(0xFFFBEB);
        dirLight.intensity = 1.25;
        dirLight.position.set(35, 65, -30);
        rimLight.color.set(0x7ED348);
        rimLight.intensity = 0.35;
        lanternMat.emissive.set(0x78350F);
        lanternMat.emissiveIntensity = 0.2;
        oreMat.emissive.set(0x10B981);
        oreMat.emissiveIntensity = 0.4;
        particleMat.opacity = 0.2;
        cloudMat.opacity = 0.85;
      } else if (theme === 'sunset' || theme === 'dusk') {
        fog.color.set(0xEA580C);
        ambientLight.color.set(0x9A3412);
        ambientLight.intensity = 0.60;
        dirLight.color.set(0xFB923C);
        dirLight.intensity = 1.35;
        dirLight.position.set(50, 25, -45);
        rimLight.color.set(0xF59E0B);
        rimLight.intensity = 0.5;
        lanternMat.emissive.set(0xF59E0B);
        lanternMat.emissiveIntensity = 1.8;
        oreMat.emissive.set(0x10B981);
        oreMat.emissiveIntensity = 0.7;
        particleMat.opacity = 0.5;
        cloudMat.opacity = 0.65;
      } else if (theme === 'night' || theme === 'midnight') {
        fog.color.set(0x06080F);
        ambientLight.color.set(0x0F172A);
        ambientLight.intensity = 0.35;
        dirLight.color.set(0x60A5FA);
        dirLight.intensity = 0.65;
        dirLight.position.set(-35, 55, 35);
        rimLight.color.set(0x3B82F6);
        rimLight.intensity = 0.25;
        lanternMat.emissive.set(0xFBBF24);
        lanternMat.emissiveIntensity = 2.4;
        oreMat.emissive.set(0x34D399);
        oreMat.emissiveIntensity = 1.8;
        particleMat.opacity = 0.9;
        cloudMat.opacity = 0.12;
      }
    };

    // Apply current theme on load
    const activeTheme = document.documentElement.getAttribute('data-theme') || 'day';
    window.sync3DVoxelTheme(activeTheme);

    // 11. Interactive 3D Fly Mode Controls
    const flyBtn = document.getElementById('mcFlyBtn');
    const flyExitBtn = document.getElementById('mcFlyExitBtn');

    const enterFlyMode = () => {
      isFlyMode = true;
      document.body.classList.add('mc-fly-active');
      const flyHud = document.getElementById('mcFlyHud');
      if (flyHud) flyHud.setAttribute('aria-hidden', 'false');
      if (flyBtn) flyBtn.setAttribute('aria-expanded', 'true');
    };

    const exitFlyMode = () => {
      isFlyMode = false;
      document.body.classList.remove('mc-fly-active');
      const flyHud = document.getElementById('mcFlyHud');
      if (flyHud) flyHud.setAttribute('aria-hidden', 'true');
      if (flyBtn) flyBtn.setAttribute('aria-expanded', 'false');
      targetPitch = 0;
      targetYaw = 0;
    };

    if (flyBtn) flyBtn.addEventListener('click', enterFlyMode);
    if (flyExitBtn) flyExitBtn.addEventListener('click', exitFlyMode);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isFlyMode) {
        exitFlyMode();
      }
    });

    window.addEventListener('wheel', (e) => {
      if (!isFlyMode) return;
      flySpeed = Math.max(0.2, Math.min(3.0, flySpeed + (e.deltaY < 0 ? 0.25 : -0.25)));
    }, { passive: true });

    // 12. Animation & Render Loop (60fps)
    let clock = new THREE.Clock();
    const posTarget = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      requestAnimationFrame(animate);

      if (prefersReducedMotion && !isFlyMode) {
        // If reduced motion is requested and not in fly mode, render static/scroll only
        renderer.render(scene, camera);
        return;
      }

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Cloud drift
      if (cloudMesh) {
        cloudMesh.position.x = Math.sin(time * 0.05) * 4;
      }

      // Fireflies bobbing
      const posAttr = particleGeom.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        const base = baseParticleCoords[i];
        posAttr.setY(i, base.y + Math.sin(time * 1.5 + i) * 0.5);
      }
      posAttr.needsUpdate = true;

      if (!isFlyMode) {
        // Normal Scroll Mode: Camera tracks flight spline based on page scroll
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const scrollT = Math.min(1, Math.max(0, scrollY / maxScroll));

        flightSpline.getPointAt(scrollT, posTarget);
        flightSpline.getPointAt(Math.min(1, scrollT + 0.08), lookTarget);

        // Add subtle mouse-parallax look-at tilt
        lookTarget.x += mouseX * 3.5;
        lookTarget.y += mouseY * 2.2;

        currentCamPos.lerp(posTarget, 0.07);
        currentLookAt.lerp(lookTarget, 0.07);

        camera.position.copy(currentCamPos);
        camera.lookAt(currentLookAt);
      } else {
        // Interactive 3D Fly Mode: Auto-glide along curve + interactive mouse steering
        flyT = (flyT + delta * 0.035 * flySpeed) % 1.0;

        flightSpline.getPointAt(flyT, posTarget);
        flightSpline.getPointAt(Math.min(1, (flyT + 0.08) % 1.0), lookTarget);

        currentPitch += (targetPitch - currentPitch) * 0.08;
        currentYaw += (targetYaw - currentYaw) * 0.08;

        currentCamPos.lerp(posTarget, 0.08);
        camera.position.copy(currentCamPos);

        camera.lookAt(lookTarget);
        camera.rotation.y += currentYaw;
        camera.rotation.x += currentPitch;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 13. Window Resize Handler
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    }, { passive: true });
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
  initHeroGrassBlock();
  initClickXPBurst();
  initStatusCycler();
  init3DVoxelEngine();
});
