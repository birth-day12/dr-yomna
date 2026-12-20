document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const isMobile = window.innerWidth < 768;
  const isLowEnd = (window.navigator.hardwareConcurrency || 4) <= 4;

  /* --- Custom Cursor Logic --- */
  const cursor = document.querySelector(".custom-cursor");
  const cursorDot = document.querySelector(".custom-cursor-dot");

  if (!isMobile && cursor && cursorDot) {
    document.addEventListener("mousemove", (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
      gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.02 });
    });

    document.querySelectorAll("button, a, #volume-slider").forEach((elem) => {
      elem.addEventListener("mouseenter", () => cursor.classList.add("hover"));
      elem.addEventListener("mouseleave", () =>
        cursor.classList.remove("hover"),
      );
    });
  } else {
    if (cursor) cursor.style.display = "none";
    if (cursorDot) cursorDot.style.display = "none";
  }

  /* --- Scroll Progress Bar --- */
  const scrollProgress = document.querySelector(".scroll-progress");
  window.addEventListener("scroll", () => {
    if (!scrollProgress) return;
    const winScroll =
      document.body.scrollTop || document.documentElement.scrollTop;
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    scrollProgress.style.width = scrolled + "%";
  });

  /* --- Age & Birthday Helper --- */
  const birthDate = new Date(2005, 11, 21); // 21 December 2005
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const hasHadBirthday =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());
  if (!hasHadBirthday) age--;

  const isBirthdayToday =
    today.getMonth() === birthDate.getMonth() &&
    today.getDate() === birthDate.getDate();

  const ageLabel = isBirthdayToday
    ? `${age} years old today`
    : `Turning ${age + 1}`;

  const birthdayMeta = document.getElementById("birthday-meta");
  if (birthdayMeta) {
    birthdayMeta.textContent = `21 / 12 / 2005 · ${ageLabel}`;
  }

  /* --- Typewriter Module --- */
  const stringsArray = [
    "21 / 12 / 2005",
    ageLabel,
    "Happy Birthday, Dr. Yomna!",
    "Celebrating your achievements and the remarkable person you are.",
    "Here's to another year of making a difference.",
    "Wishing you a year full of health and success.",
  ];
  let arrayIdx = 0;
  let charIdx = 0;
  let currentStr = "";
  let isDeleting = false;
  const typewriterElement = document.getElementById("typewriter-text");

  function processTypewriter() {
    if (!typewriterElement) return;
    const fullStr = stringsArray[arrayIdx];
    if (isDeleting) {
      currentStr = fullStr.substring(0, charIdx - 1);
      charIdx--;
    } else {
      currentStr = fullStr.substring(0, charIdx + 1);
      charIdx++;
    }
    typewriterElement.textContent = currentStr;

    let dynamicTypingSpeed = isDeleting ? 30 : 75;

    if (!isDeleting && currentStr === fullStr) {
      dynamicTypingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && currentStr === "") {
      isDeleting = false;
      arrayIdx = (arrayIdx + 1) % stringsArray.length;
      dynamicTypingSpeed = 400;
    }
    setTimeout(processTypewriter, dynamicTypingSpeed);
  }
  setTimeout(processTypewriter, 1000);

  /* --- Ambient Canvas Particle Network Engine --- */
  const partCanvas = document.getElementById("particle-canvas");
  const pCtx = partCanvas ? partCanvas.getContext("2d") : null;
  let particlePool = [];

  function resizeParticleCanvas() {
    if (!partCanvas) return;
    partCanvas.width = window.innerWidth;
    partCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeParticleCanvas);
  resizeParticleCanvas();

  class AmbientParticle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * partCanvas.width;
      this.y = Math.random() * partCanvas.height + partCanvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedY = Math.random() * 0.8 + 0.2;
      this.speedX = Math.sin(Math.random() * 2) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.2;
      this.rotation = Math.random() * 360;
      this.spin = (Math.random() - 0.5) * 4;
      const roll = Math.random();
      this.kind = roll > 0.9 ? "star" : roll > 0.75 ? "confetti" : "dot";
      this.confettiColor = ["#ffd60a", "#7b2ff7", "#3a86ff"][
        Math.floor(Math.random() * 3)
      ];
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.rotation += this.spin;
      if (this.y < -20) this.reset();
    }
    draw() {
      if (this.kind === "star") {
        pCtx.fillStyle = `rgba(255, 214, 10, ${this.opacity})`;
        pCtx.font = `${this.size * 3}px Montserrat`;
        pCtx.fillText("✨", this.x, this.y);
      } else if (this.kind === "confetti") {
        pCtx.save();
        pCtx.translate(this.x, this.y);
        pCtx.rotate((this.rotation * Math.PI) / 180);
        pCtx.fillStyle = this.confettiColor;
        pCtx.globalAlpha = this.opacity;
        pCtx.fillRect(-this.size, -this.size / 2, this.size * 2, this.size);
        pCtx.restore();
      } else {
        pCtx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        pCtx.beginPath();
        pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        pCtx.fill();
      }
    }
  }

  if (partCanvas && pCtx) {
    const calculatedCapacity = isMobile || isLowEnd ? 40 : 120;
    for (let i = 0; i < calculatedCapacity; i++) {
      particlePool.push(new AmbientParticle());
    }

    function animateAmbientParticles() {
      pCtx.clearRect(0, 0, partCanvas.width, partCanvas.height);
      particlePool.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animateAmbientParticles);
    }
    animateAmbientParticles();
  }

  /* --- Core GSAP Content Scroll Animations --- */
  const startStoryBtn = document.getElementById("start-story-btn");
  if (startStoryBtn) {
    startStoryBtn.addEventListener("click", (e) => {
      e.preventDefault();
      document
        .getElementById("journey")
        ?.scrollIntoView({ behavior: "smooth" });
    });
  }

  gsap.utils.toArray(".timeline-item").forEach((item) => {
    gsap.fromTo(
      item.querySelector(".timeline-content"),
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      },
    );
    gsap.fromTo(
      item.querySelector(".timeline-dot"),
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        scrollTrigger: { trigger: item, start: "top 80%" },
      },
    );
  });

  gsap.fromTo(
    ".glass-card",
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.15,
      scrollTrigger: { trigger: ".glass-grid", start: "top 75%" },
    },
  );

  /* --- Scrolling Typist Letter Driver --- */
  const letterText = `Dear Dr. Yomna,

Happy Birthday! I hope you have a wonderful day. Wishing you continued fulfillment in your work, good health, and every success you are aiming for. Here's to another year of making a real difference.

Warm regards,
.......................

Happy Birthday, Dr. Yomna 🎉`;

  let letterIdx = 0;
  let hasLetterStarted = false;
  const targets = document.querySelector(".typed-letter-body");

  function typeLetter() {
    if (!targets) return;
    if (letterIdx < letterText.length) {
      targets.textContent += letterText.charAt(letterIdx);
      letterIdx++;
      setTimeout(typeLetter, isMobile ? 25 : 45);
    }
  }

  ScrollTrigger.create({
    trigger: "#scroll-letter-target",
    start: "top 70%",
    onEnter: () => {
      if (!hasLetterStarted) {
        hasLetterStarted = true;
        typeLetter();
      }
    },
  });

  /* --- High Performance Canvas Fireworks Module --- */
  const fireworkCanvas = document.getElementById("fireworks-canvas");
  const fCtx = fireworkCanvas ? fireworkCanvas.getContext("2d") : null;
  let explosionPool = [];

  function resizeFireworkCanvas() {
    if (!fireworkCanvas) return;
    fireworkCanvas.width = window.innerWidth;
    fireworkCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeFireworkCanvas);
  resizeFireworkCanvas();

  class FireworkParticle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.radius = Math.random() * 3 + 1;
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 6 + 2;
      this.vx = Math.cos(angle) * velocity;
      this.vy = Math.sin(angle) * velocity;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.01;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.04;
      this.alpha -= this.decay;
    }
    draw() {
      fCtx.save();
      fCtx.globalAlpha = this.alpha;
      fCtx.beginPath();
      fCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      fCtx.fillStyle = this.color;
      fCtx.fill();
      fCtx.restore();
    }
  }

  function generateExplosionCluster(x, y) {
    if (!fCtx) return;
    const palette = [
      "#3a86ff",
      "#7b2ff7",
      "#ffd60a",
      "#a06cf9",
      "#ffffff",
      "#4361ee",
    ];
    const particleCount = isMobile ? 35 : 80;
    for (let i = 0; i < particleCount; i++) {
      const chosenColor = palette[Math.floor(Math.random() * palette.length)];
      explosionPool.push(new FireworkParticle(x, y, chosenColor));
    }
  }

  if (fireworkCanvas && fCtx) {
    function runFireworkEngineLoop() {
      if (explosionPool.length > 0) {
        fCtx.fillStyle = "rgba(10, 5, 13, 0.2)";
        fCtx.fillRect(0, 0, fireworkCanvas.width, fireworkCanvas.height);

        explosionPool = explosionPool.filter((p) => p.alpha > 0);
        explosionPool.forEach((p) => {
          p.update();
          p.draw();
        });
      } else {
        fCtx.clearRect(0, 0, fireworkCanvas.width, fireworkCanvas.height);
      }
      requestAnimationFrame(runFireworkEngineLoop);
    }
    runFireworkEngineLoop();
  }

  /* --- Enhanced Activation Surprise Mechanism --- */
  const surpriseBtn = document.getElementById("surprise-btn");
  const revealBox = document.getElementById("reveal-box");

  if (surpriseBtn && revealBox) {
    surpriseBtn.addEventListener("click", () => {
      const duration = 5000;
      const end = Date.now() + duration;

      (function frame() {
        confetti({
          particleCount: 5,
          spread: 80,
          origin: { x: 0 },
        });

        confetti({
          particleCount: 5,
          spread: 80,
          origin: { x: 1 },
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
      surpriseBtn.style.pointerEvents = "none";

      gsap.to(surpriseBtn, {
        opacity: 0,
        scale: 0.7,
        duration: 0.5,
        onComplete() {
          surpriseBtn.remove();

          revealBox.classList.add("active");

          const tl = gsap.timeline();

          tl.fromTo(
            ".photo-wrapper",
            {
              opacity: 0,
              y: 350,
              scale: 0.4,
              filter: "blur(25px)",
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 1.5,
              ease: "power4.out",
            },
          )
            .fromTo(
              ".reveal-title",
              {
                opacity: 0,
                y: 30,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
              },
              "-=0.5",
            )
            .fromTo(
              ".reveal-message",
              {
                opacity: 0,
                y: 30,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
              },
              "-=0.4",
            );

          if (fireworkCanvas) {
            let setsCount = 0;
            const interval = setInterval(() => {
              const rx = Math.random() * fireworkCanvas.width;
              const ry = Math.random() * fireworkCanvas.height * 0.55;
              generateExplosionCluster(rx, ry);
              setsCount++;
              if (setsCount > 18) clearInterval(interval);
            }, 220);
          }
        },
      });
    });
  }

  /* --- Finale Section Reveal Animation --- */
  gsap.fromTo(
    ".final-main-text",
    { opacity: 0, scale: 0.8, filter: "blur(10px)" },
    {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      duration: 1.5,
      scrollTrigger: { trigger: ".final-section", start: "top 60%" },
    },
  );

  /* --- Audio Controls (Autoplay Enabled) --- */
  const bgMusic = document.getElementById("bg-music");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const volSlider = document.getElementById("volume-slider");
  const visualizer = document.querySelector(".visualizer");

  function setAudioPlayingUI() {
    if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    visualizer?.classList.add("playing");
  }

  function setAudioPausedUI() {
    if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    visualizer?.classList.remove("playing");
  }

  if (bgMusic) {
    if (volSlider) bgMusic.volume = Number(volSlider.value);

    bgMusic.addEventListener("play", setAudioPlayingUI);
    bgMusic.addEventListener("pause", setAudioPausedUI);

    bgMusic
      .play()
      .then(() => {
        setAudioPlayingUI();
      })
      .catch(() => {
        const playOnInteraction = () => {
          bgMusic
            .play()
            .then(() => {
              setAudioPlayingUI();
              window.removeEventListener("click", playOnInteraction);
              window.removeEventListener("touchstart", playOnInteraction);
            })
            .catch((err) => console.log("Audio play blocked:", err));
        };

        window.addEventListener("click", playOnInteraction);
        window.addEventListener("touchstart", playOnInteraction);
      });

    playPauseBtn?.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic.play().catch((err) => console.log(err));
      } else {
        bgMusic.pause();
      }
    });

    volSlider?.addEventListener("input", (e) => {
      bgMusic.volume = Number(e.target.value);
    });
  }
});
