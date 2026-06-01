// ======================================
// ENTER WEBSITE
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  const enterBtn = document.getElementById("enter-btn");
  const loadingScreen = document.getElementById("loading-screen");
  const mainSite = document.getElementById("main-site");
  const music = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-btn");

  enterBtn.addEventListener("click", () => {
    loadingScreen.style.opacity = "0";

    setTimeout(() => {
      loadingScreen.style.display = "none";

      mainSite.classList.remove("hidden");

      setTimeout(() => {
        mainSite.classList.add("visible");
      }, 100);

    }, 800);

    music.play().catch(() => {});
    musicBtn.classList.add("playing");
  });

  // ======================================
  // MUSIC BUTTON
  // ======================================

  musicBtn.addEventListener("click", () => {
    if (music.paused) {
      music.play();
      musicBtn.classList.add("playing");
    } else {
      music.pause();
      musicBtn.classList.remove("playing");
    }
  });

  // ======================================
  // TIMELINE
  // ======================================

  document.querySelectorAll(".timeline-card").forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("open");
    });
  });

  // ======================================
  // FLIP CARD
  // ======================================

  document.querySelectorAll(".flip-card").forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });
  });

  // ======================================
  // SCROLL REVEAL
  // ======================================

  const revealElements = document.querySelectorAll(
    ".reveal-up, .reveal-left, .reveal-right"
  );

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ======================================
  // SCROLL PROGRESS BAR
  // ======================================

  const progressBar = document.getElementById("scroll-progress");

  window.addEventListener("scroll", () => {
    const totalHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const progress =
      (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";
  });

  // ======================================
  // GALLERY LIGHTBOX
  // ======================================

  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  const closeBtn = document.querySelector(".lightbox-close");
  const prevBtn = document.querySelector(".lightbox-prev");
  const nextBtn = document.querySelector(".lightbox-next");

  let currentIndex = 0;

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      currentIndex = index;

      lightboxImg.src = item.dataset.src;

      lightbox.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    });
  });

  function updateLightbox() {
    lightboxImg.src =
      galleryItems[currentIndex].dataset.src;
  }

  nextBtn?.addEventListener("click", () => {
    currentIndex =
      (currentIndex + 1) % galleryItems.length;

    updateLightbox();
  });

  prevBtn?.addEventListener("click", () => {
    currentIndex =
      (currentIndex - 1 + galleryItems.length) %
      galleryItems.length;

    updateLightbox();
  });

  closeBtn?.addEventListener("click", () => {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  });

  // ======================================
  // VIDEO MODAL
  // ======================================

  const videoCards = document.querySelectorAll(".video-card");
  const videoModal = document.getElementById("video-modal");
  const modalVideo = document.getElementById("modal-video");
  const videoClose = document.querySelector(".video-modal-close");

  videoCards.forEach(card => {
    card.addEventListener("click", () => {
      modalVideo.src = card.dataset.video;

      videoModal.classList.remove("hidden");

      modalVideo.play().catch(() => {});
    });
  });

  videoClose?.addEventListener("click", () => {
    modalVideo.pause();
    modalVideo.src = "";

    videoModal.classList.add("hidden");
  });

  // ======================================
  // ESC CLOSE MODALS
  // ======================================

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      lightbox?.classList.add("hidden");

      modalVideo.pause();
      modalVideo.src = "";

      videoModal?.classList.add("hidden");

      document.body.style.overflow = "";
    }
  });
});