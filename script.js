// script.js

// Configuration Object matching React values
const textConfig = {
  landing: {
    lastLine: "Ready for your birthday surprise?"
  },
  letter: {
    signature: "Forever yours 💕"
  },
  cake: {
    congratulations: "Perfect Cut! 🎉",
    celebrationMessage: "May this year bring you everything your heart desires! ✨"
  },
  chill: {
    tracks: [
      { id: 1, title: "Dil Ka Jo Haal Hai", caption: "Here's to making this year unforgettable 🌟", src: "music/music1.mp3", cover: "musiccover/music1.jpg" },
      { id: 2, title: "Dil Cheeze Tujhe Dedi", caption: "Because today is all about YOU, queen! 👑", src: "music/music2.mp3", cover: "musiccover/music2.jpg" },
      { id: 3, title: "If the world was ending...", caption: "Every beat celebrates your beautiful heart 💖", src: "music/music3.mp3", cover: "musiccover/music3.jpg" }
    ]
  },
  final: {
    signature: "Forever Yours, Happy Birthday! 💕🎂"
  }
};

// Routing pages
let currentPageIndex = 0;
const pages = ['page-landing', 'page-activity', 'page-cake', 'page-chill', 'page-cards', 'page-final'];

// Audio system
let activeTrack = null;
let isPlaying = false;
let audioEl = null;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  initLanding();
  initActivity();
  initCakeCutting();
  initChillZone();
  initCardsSection();
  initFinalLetter();
});

// Particles
function initParticles() {
  const container = document.getElementById("particles-container");
  if (!container) return;
  const count = 15;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${Math.random() * 100}%`;
    p.style.animationDelay = `${Math.random() * 20}s`;
    p.style.animationDuration = `${15 + Math.random() * 10}s`;
    container.appendChild(p);
  }
}

// Navigation
function goToPage(targetIndex) {
  if (targetIndex < 0 || targetIndex >= pages.length) return;
  
  const container = document.getElementById("page-container");
  if (!container) return;
  
  container.classList.add("transitioning");
  
  setTimeout(() => {
    // Hide all pages
    pages.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add("hidden");
    });
    
    // Show target page
    const targetEl = document.getElementById(pages[targetIndex]);
    if (targetEl) targetEl.classList.remove("hidden");
    
    currentPageIndex = targetIndex;
    container.classList.remove("transitioning");
    
    // Specific page load triggers
    if (pages[targetIndex] === 'page-landing') {
      resetEverything();
    }
  }, 500);
}

function resetEverything() {
  stopAllAudio();
  
  // Reset Envelope & Letter
  const flap = document.getElementById("envelope-interactive-flap");
  const wrapper = document.getElementById("envelope-interactive");
  const seal = document.getElementById("envelope-interactive-seal");
  const peek = document.getElementById("envelope-interactive-peek");
  const caption = document.getElementById("envelope-caption-instructions");
  const letterBlock = document.getElementById("letter-container");
  const sigText = document.getElementById("letter-signature-text");
  const continueBlock = document.getElementById("letter-continue-block");
  
  if (flap) { flap.style.transform = ""; flap.style.zIndex = ""; }
  if (wrapper) wrapper.classList.remove("opened");
  if (seal) { seal.style.opacity = ""; seal.classList.add("animate-pulse"); }
  if (peek) peek.classList.add("hidden");
  if (caption) caption.classList.remove("hidden");
  if (letterBlock) letterBlock.classList.add("hidden");
  if (sigText) sigText.textContent = "";
  if (continueBlock) continueBlock.classList.add("hidden");
  
  // Reset Cake
  const cuttingStage = document.getElementById("cake-cutting-stage");
  const wishStage = document.getElementById("cake-wish-stage");
  const progressBadge = document.getElementById("cake-progress-badge");
  const overlay = document.getElementById("cake-cut-success-card");
  
  if (cuttingStage) cuttingStage.classList.remove("hidden");
  if (wishStage) wishStage.classList.add("hidden");
  if (progressBadge) progressBadge.classList.add("hidden");
  if (overlay) overlay.classList.add("hidden");
  
  // Reset Cards
  const cards = document.querySelectorAll(".flip-card-outer-item");
  cards.forEach(c => c.classList.remove("flipped"));
  updateCardsProgress();
  
  // Reset Final Letter
  const unsealed = document.getElementById("final-unsealed-content-card");
  const sealed = document.getElementById("final-sealed-content-card");
  const sealedSig = document.getElementById("final-sealed-sig-text");
  
  if (unsealed) unsealed.classList.remove("hidden");
  if (sealed) sealed.classList.add("hidden");
  if (sealedSig) sealedSig.textContent = "";
}

// LANDING
function initLanding() {
  const btn = document.getElementById("btn-enter");
  if (btn) btn.addEventListener("click", () => goToPage(1));
  
  const text = textConfig.landing.lastLine;
  const target = document.getElementById("landing-typewriter");
  if (target) {
    let idx = 0;
    const typeTimer = setInterval(() => {
      target.textContent = text.slice(0, idx);
      idx++;
      if (idx > text.length) clearInterval(typeTimer);
    }, 40);
  }
  
  generateConfetti("landing-confetti", 8);
}

function generateConfetti(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  
  const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ff3838', '#70a1ff', '#5352ed'];
  for (let i = 0; i < count; i++) {
    const wrap = document.createElement("div");
    wrap.className = "confetti-piece-wrapper";
    wrap.style.left = `${Math.random() * 100}%`;
    wrap.style.top = "-10px";
    wrap.style.animationDelay = `${Math.random() * 4}s`;
    wrap.style.animationDuration = `${2.5 + Math.random() * 1.5}s`;
    
    const inner = document.createElement("div");
    inner.className = "confetti-piece-inner";
    inner.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    const size = 8 + Math.random() * 6;
    inner.style.width = `${size}px`;
    inner.style.height = `${size}px`;
    
    wrap.appendChild(inner);
    container.appendChild(wrap);
  }
}

// ACTIVITY / LETTER
function initActivity() {
  const envelope = document.getElementById("envelope-interactive");
  const flap = document.getElementById("envelope-interactive-flap");
  const seal = document.getElementById("envelope-interactive-seal");
  const peek = document.getElementById("envelope-interactive-peek");
  const caption = document.getElementById("envelope-caption-instructions");
  const letterBlock = document.getElementById("letter-container");
  const signatureText = document.getElementById("letter-signature-text");
  const continueBlock = document.getElementById("letter-continue-block");
  
  // Insert Stamp
  const stampHolder = document.getElementById("letter-stamp-holder");
  const stampTemplate = document.getElementById("stamp-svg-template");
  if (stampHolder && stampTemplate) {
    stampHolder.innerHTML = stampTemplate.innerHTML;
  }

  if (envelope) {
    envelope.addEventListener("mousemove", (e) => {
      if (envelope.classList.contains("opened")) return;
      if (Math.random() > 0.15) return;
      
      const rect = envelope.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const spark = document.createElement("div");
      spark.className = "envelope-sparkle";
      spark.textContent = "✨";
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      envelope.appendChild(spark);
      
      setTimeout(() => spark.remove(), 1000);
    });

    envelope.addEventListener("click", () => {
      if (envelope.classList.contains("opened")) return;
      
      envelope.classList.add("opened");
      if (flap) {
        flap.style.transform = "rotateX(180deg) translateY(-2px)";
        flap.style.zIndex = "1";
      }
      if (seal) {
        seal.style.opacity = "0";
        seal.classList.remove("animate-pulse");
      }
      if (peek) peek.classList.remove("hidden");
      
      setTimeout(() => {
        if (caption) caption.classList.add("hidden");
        if (letterBlock) letterBlock.classList.remove("hidden");
        
        // Type signature
        setTimeout(() => {
          typeSignatureText(signatureText, textConfig.letter.signature, () => {
            if (continueBlock) continueBlock.classList.remove("hidden");
          });
        }, 500);
      }, 800);
    });
  }

  const btnNext = document.getElementById("btn-activity-next");
  if (btnNext) btnNext.addEventListener("click", () => goToPage(2));
}

function typeSignatureText(targetEl, text, callback) {
  if (!targetEl) return;
  let idx = 0;
  const timer = setInterval(() => {
    targetEl.textContent = text.slice(0, idx);
    idx++;
    if (idx > text.length) {
      clearInterval(timer);
      if (callback) callback();
    }
  }, 50);
}

// CAKE CUTTING
function initCakeCutting() {
  const board = document.getElementById("cake-interactive-board");
  const pathLine = document.getElementById("cake-drawing-path");
  const progressBadge = document.getElementById("cake-progress-badge");
  const percentText = document.getElementById("cake-progress-percent");
  const overlay = document.getElementById("cake-cut-success-card");
  const candle = document.getElementById("cake-candle-body");
  
  let isDragging = false;
  let points = [];
  let isCutCompleted = false;
  
  if (board) {
    board.addEventListener("pointerdown", (e) => {
      if (isCutCompleted) return;
      
      const rect = board.getBoundingClientRect();
      const y = e.clientY - rect.top;
      
      // middle zone check
      const zoneTop = rect.height * 0.35;
      const zoneBottom = rect.height * 0.55;
      
      if (y >= zoneTop && y <= zoneBottom) {
        isDragging = true;
        const x = e.clientX - rect.left;
        points = [{ x, y }];
        if (progressBadge) progressBadge.classList.remove("hidden");
        spawnCakeSparkle(x, y, board);
      }
    });

    board.addEventListener("pointermove", (e) => {
      if (!isDragging || isCutCompleted) return;
      
      const rect = board.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      points.push({ x, y });
      
      if (pathLine) {
        pathLine.setAttribute("d", `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`);
      }
      
      const minX = Math.min(...points.map(p => p.x));
      const maxX = Math.max(...points.map(p => p.x));
      const progress = (maxX - minX) / rect.width;
      
      const percent = Math.min(Math.round(progress * 100), 100);
      if (percentText) percentText.textContent = percent;
      spawnCakeSparkle(x, y, board);
      
      if (progress > 0.75) {
        isCutCompleted = true;
        isDragging = false;
        
        // Complete cut!
        if (overlay) overlay.classList.remove("hidden");
        if (candle) {
          const flame = candle.querySelector(".flame");
          if (flame) flame.remove(); // blow out candle
        }
        
        generateConfetti("cake-confetti-container", 20);
        setTimeout(() => {
          const cutStage = document.getElementById("cake-cutting-stage");
          const wishStage = document.getElementById("cake-wish-stage");
          if (cutStage) cutStage.classList.add("hidden");
          if (wishStage) wishStage.classList.remove("hidden");
          
          const conf = document.getElementById("cake-confetti-container");
          if (conf) conf.innerHTML = "";
        }, 2000);
      }
    });

    const resetDrag = () => {
      if (isDragging && !isCutCompleted) {
        isDragging = false;
        points = [];
        if (pathLine) pathLine.setAttribute("d", "");
        if (percentText) percentText.textContent = "0";
      }
    };
    
    board.addEventListener("pointerup", resetDrag);
    board.addEventListener("pointerleave", resetDrag);
  }

  // Make wish button trigger
  const btnWish = document.getElementById("btn-make-wish");
  if (btnWish) {
    btnWish.addEventListener("click", () => {
      btnWish.disabled = true;
      btnWish.style.background = "#cbd5e1";
      btnWish.textContent = "Wish Complete! 🎉";
      generateConfetti("cake-confetti-container", 30);
      setTimeout(() => goToPage(3), 2000);
    });
  }
}

function spawnCakeSparkle(x, y, board) {
  if (Math.random() > 0.3) return;
  const rect = board.getBoundingClientRect();
  const spark = document.createElement("div");
  spark.className = "cake-cut-sparkle text-yellow-400 text-2xl font-bold";
  spark.textContent = ['✨', '🌟', '💫'][Math.floor(Math.random() * 3)];
  spark.style.left = `${(x / rect.width) * 100}%`;
  spark.style.top = `${(y / rect.height) * 100}%`;
  board.appendChild(spark);
  setTimeout(() => spark.remove(), 1000);
}

// CHILL ZONE
function initChillZone() {
  const trackItems = document.querySelectorAll(".playlist-carousel-track-item");
  trackItems.forEach(item => {
    item.addEventListener("click", () => {
      const idx = parseInt(item.getAttribute("data-index"));
      const track = textConfig.chill.tracks[idx];
      if (track) playTrackById(track, item);
    });
  });

  const arrowLeft = document.getElementById("playlist-carousel-arrow-left");
  const arrowRight = document.getElementById("playlist-carousel-arrow-right");
  const slider = document.getElementById("playlist-carousel-track-slider");
  
  if (slider) {
    slider.addEventListener("scroll", () => {
      if (arrowLeft) arrowLeft.disabled = slider.scrollLeft <= 0;
      if (arrowRight) arrowRight.disabled = slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 10;
    });
  }

  if (arrowLeft) {
    arrowLeft.addEventListener("click", () => {
      slider.scrollBy({ left: -240, behavior: "smooth" });
    });
  }
  if (arrowRight) {
    arrowRight.addEventListener("click", () => {
      slider.scrollBy({ left: 240, behavior: "smooth" });
    });
  }

  // Play pause trigger
  const btnToggle = document.getElementById("audio-btn-play-pause");
  if (btnToggle) {
    btnToggle.addEventListener("click", () => {
      togglePlayState();
    });
  }

  // Seeking timelines slider
  const seekSlider = document.getElementById("audio-timeline-seek");
  if (seekSlider) {
    seekSlider.addEventListener("input", (e) => {
      if (audioEl && audioEl.duration) {
        audioEl.currentTime = (parseFloat(e.target.value) / 100) * audioEl.duration;
      }
    });
  }

  // Next page
  const btnChillNext = document.getElementById("btn-chill-next");
  if (btnChillNext) btnChillNext.addEventListener("click", () => goToPage(4));
}

function playTrackById(track, trackItem) {
  const isDiff = !activeTrack || activeTrack.id !== track.id;
  
  if (isDiff) {
    stopAllAudio();
    activeTrack = track;
    audioEl = document.getElementById(`audio-file-${track.id}`);
    audioEl.currentTime = 0;
    
    if (!audioEl.dataset.listened) {
      audioEl.dataset.listened = "true";
      
      audioEl.addEventListener("timeupdate", () => {
        if (activeTrack && activeTrack.id === track.id) {
          updateAudioTimelines();
        }
      });
      
      audioEl.addEventListener("ended", () => {
        isPlaying = false;
        renderPlayerState();
      });
    }
  }
  
  togglePlayState();
}

function togglePlayState() {
  if (!audioEl || !activeTrack) return;
  
  if (isPlaying) {
    audioEl.pause();
    isPlaying = false;
  } else {
    audioEl.play().catch(err => console.log("Blocked:", err));
    isPlaying = true;
  }
  
  renderPlayerState();
}

function updateAudioTimelines() {
  if (!audioEl) return;
  const seek = document.getElementById("audio-timeline-seek");
  const currentLabel = document.getElementById("audio-timer-current");
  const durationLabel = document.getElementById("audio-timer-duration");
  
  const cur = audioEl.currentTime || 0;
  const dur = audioEl.duration || 0;
  
  if (currentLabel) currentLabel.textContent = formatSecs(cur);
  if (durationLabel) durationLabel.textContent = formatSecs(dur);
  
  if (seek && dur) {
    seek.value = Math.round((cur / dur) * 100);
  }
}

function formatSecs(sec) {
  if (!isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function renderPlayerState() {
  const placeholder = document.getElementById("audio-placeholder-label");
  const controlsRow = document.getElementById("audio-player-controls-row");
  const art = document.getElementById("audio-player-album-cover");
  const title = document.getElementById("audio-player-track-title");
  const caption = document.getElementById("audio-player-track-caption");
  const toggleIcon = document.getElementById("audio-toggle-svg-icon");
  
  if (!activeTrack) {
    if (placeholder) placeholder.classList.remove("hidden");
    if (controlsRow) controlsRow.classList.add("hidden");
    return;
  }
  
  if (placeholder) placeholder.classList.add("hidden");
  if (controlsRow) controlsRow.classList.remove("hidden");
  
  if (art) art.src = activeTrack.cover;
  if (title) title.textContent = activeTrack.title;
  if (caption) caption.textContent = activeTrack.caption;
  
  if (toggleIcon) {
    if (isPlaying) {
      toggleIcon.innerHTML = `<g fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="2"></rect><rect x="14" y="4" width="4" height="16" rx="2"></rect></g>`;
    } else {
      toggleIcon.innerHTML = `<path d="M8 5v14l11-7z" fill="currentColor"/>`;
    }
  }

  // Update track lists styles
  const items = document.querySelectorAll(".playlist-carousel-track-item");
  items.forEach((item, idx) => {
    const track = textConfig.chill.tracks[idx];
    const card = item.querySelector(".track-card-outline");
    const wave = item.querySelector(".mini-wave-bar");
    
    if (track.id === activeTrack.id) {
      if (card) {
        card.classList.add("border-pink-300", "shadow-pink-200/50", "bg-pink-50/80");
        card.classList.remove("border-pink-100");
      }
      if (wave) {
        if (isPlaying) wave.classList.remove("hidden");
        else wave.classList.add("hidden");
      }
    } else {
      if (card) {
        card.classList.remove("border-pink-300", "shadow-pink-200/50", "bg-pink-50/80");
        card.classList.add("border-pink-100");
      }
      if (wave) wave.classList.add("hidden");
    }
  });
}

function stopAllAudio() {
  for (let i = 1; i <= 3; i++) {
    const audio = document.getElementById(`audio-file-${i}`);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }
  isPlaying = false;
  activeTrack = null;
  renderPlayerState();
}

// CARDS SECTION
function initCardsSection() {
  const cards = document.querySelectorAll(".flip-card-outer-item");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
      updateCardsProgress();
    });
  });

  const btnStay = document.getElementById("btn-popup-stay");
  if (btnStay) {
    btnStay.addEventListener("click", () => {
      const modal = document.getElementById("cards-success-modal-backdrop");
      if (modal) modal.classList.add("hidden");
    });
  }

  const btnProceed = document.getElementById("btn-popup-proceed");
  if (btnProceed) {
    btnProceed.addEventListener("click", () => {
      const modal = document.getElementById("cards-success-modal-backdrop");
      if (modal) modal.classList.add("hidden");
      goToPage(5);
    });
  }
}

function updateCardsProgress() {
  const cards = document.querySelectorAll(".flip-card-outer-item");
  const flipped = document.querySelectorAll(".flip-card-outer-item.flipped");
  const label = document.getElementById("cards-wishes-label");
  const fill = document.getElementById("cards-wishes-fill");
  
  const total = cards.length;
  const count = flipped.length;
  
  if (fill) fill.style.width = `${(count / total) * 100}%`;
  
  if (label) {
    if (count === 0) {
      label.textContent = "Start discovering your birthday surprises ✨";
    } else if (count === total) {
      label.textContent = "Amazing! All birthday wishes revealed! 🎂✨";
      setTimeout(() => {
        const modal = document.getElementById("cards-success-modal-backdrop");
        if (modal) modal.classList.remove("hidden");
      }, 800);
    } else {
      label.textContent = `${count} of ${total} birthday wishes unlocked! Keep going 🎉`;
    }
  }
}

// FINAL LETTER
function initFinalLetter() {
  const btnSeal = document.getElementById("btn-final-seal");
  const loader = document.getElementById("final-sealing-loader-overlay");
  const unsealed = document.getElementById("final-unsealed-content-card");
  const sealed = document.getElementById("final-sealed-content-card");
  
  if (btnSeal) {
    btnSeal.addEventListener("click", () => {
      if (loader) loader.classList.remove("hidden");
      
      setTimeout(() => {
        if (loader) loader.classList.add("hidden");
        if (unsealed) unsealed.classList.add("hidden");
        if (sealed) sealed.classList.remove("hidden");
        
        // Dynamic Pulse hearts
        generateSealedHearts();
        
        // Type signature
        const sigText = document.getElementById("final-sealed-sig-text");
        const sigCursor = document.getElementById("final-sealed-sig-cursor");
        typeSignatureText(sigText, textConfig.final.signature, () => {
          if (sigCursor) sigCursor.style.display = 'none';
        });
        
        // Date formatting
        const dateLabel = document.getElementById("final-sealed-date-label");
        if (dateLabel) {
          const dateOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
          dateLabel.textContent = new Date().toLocaleDateString("en-US", dateOptions);
        }
      }, 1400);
    });
  }

  const btnRestartUnsealed = document.getElementById("btn-final-restart-unsealed");
  const btnRestartSealed = document.getElementById("btn-final-restart-sealed");
  if (btnRestartUnsealed) btnRestartUnsealed.addEventListener("click", () => goToPage(0));
  if (btnRestartSealed) btnRestartSealed.addEventListener("click", () => goToPage(0));

  const btnKisses = document.getElementById("btn-final-send-kisses");
  if (btnKisses) {
    btnKisses.addEventListener("click", () => {
      emitKissesFlow();
    });
  }
}

function generateSealedHearts() {
  const container = document.getElementById("final-sealed-pulse-hearts");
  if (!container) return;
  container.innerHTML = "";
  
  const count = 7;
  for (let i = 0; i < count; i++) {
    const wrapper = document.createElement("div");
    wrapper.className = "flex items-center justify-center";
    wrapper.innerHTML = `
      <svg class="text-[#ffb6c1] animate-pulse-heart" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="animation-delay: ${i * 140}ms">
        <path d="M12 21s-6-4.35-8.5-6.5C1.85 12.73 3 9 6 8c2.28-.75 3.5 1 6 1s3.72-1.75 6-1c3 1 4.15 4.73 2.5 6.5C18 16.65 12 21 12 21z" />
      </svg>
    `;
    container.appendChild(wrapper);
  }
}

function emitKissesFlow() {
  const container = document.getElementById("final-kisses-overlay");
  if (!container) return;
  
  const count = 10;
  for (let i = 0; i < count; i++) {
    const kiss = document.createElement("div");
    kiss.className = "kiss-particle";
    
    const emoji = document.createElement("span");
    emoji.textContent = "💋";
    kiss.appendChild(emoji);
    
    const spark = document.createElement("span");
    spark.className = "sparkle";
    kiss.appendChild(spark);
    
    const size = 18 + Math.round(Math.random() * 18);
    const left = 8 + Math.random() * 84;
    const rotation = -20 + Math.random() * 40;
    const delay = i * 80 + Math.random() * 120;
    const driftX = -40 + Math.random() * 80;
    
    kiss.style.fontSize = `${size}px`;
    kiss.style.left = `${left}%`;
    kiss.style.bottom = "12px";
    kiss.style.transform = `translateX(-50%) rotate(${rotation}deg)`;
    kiss.style.animationDelay = `${delay}ms`;
    
    kiss.style.setProperty('--driftX', `${driftX}px`);
    kiss.style.setProperty('--rot', `${rotation}deg`);
    
    container.appendChild(kiss);
    
    setTimeout(() => {
      kiss.remove();
    }, 2200 + delay);
  }
}
