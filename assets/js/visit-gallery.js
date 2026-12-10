(function () {
  const gallery = document.querySelector(".visit-gallery");
  if (!gallery) return;

  const slides = Array.from(gallery.querySelectorAll(".visit-gallery__slide"));
  const controls = gallery.querySelector(".visit-gallery__controls");
  const toggle = controls.querySelector("[data-visit-toggle]");
  const count = controls.querySelector("[data-visit-count]");
  const status = controls.querySelector("[data-visit-status]");
  const viewer = gallery.querySelector("dialog");
  const enlargedPhoto = viewer.querySelector("img");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let playing = !reducedMotion.matches;
  let visible = false;
  let hovering = false;
  let current = 0;
  let timer;

  function schedule() {
    window.clearTimeout(timer);
    if (!visible || document.hidden) return;

    slides[(current + 1) % slides.length].querySelector("img").loading = "eager";
    const focused = slides[current].contains(document.activeElement);
    if (playing && !hovering && !focused && !viewer.open) {
      timer = window.setTimeout(() => showPhoto(current + 1), 3000);
    }
  }

  function showPhoto(index, announce = false) {
    slides[current].hidden = true;
    current = (index + slides.length) % slides.length;
    slides[current].hidden = false;
    count.textContent = `${current + 1} / ${slides.length}`;
    if (announce) {
      const caption = slides[current].querySelector("figcaption").textContent;
      status.textContent = `Photo ${current + 1} of ${slides.length}. ${caption}.`;
    }
    schedule();
  }

  function setPlaying(value) {
    playing = value;
    toggle.textContent = playing ? "Pause" : "Play";
    schedule();
  }

  controls.querySelector("[data-visit-prev]").addEventListener("click", () => showPhoto(current - 1, true));
  controls.querySelector("[data-visit-next]").addEventListener("click", () => showPhoto(current + 1, true));
  toggle.addEventListener("click", () => setPlaying(!playing));
  reducedMotion.addEventListener("change", (event) => setPlaying(!event.matches));

  slides.forEach((slide) => {
    const link = slide.querySelector("a");
    link.addEventListener("click", (event) => {
      if (typeof viewer.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      enlargedPhoto.src = link.href;
      enlargedPhoto.alt = link.querySelector("img").alt;
      viewer.showModal();
      schedule();
    });
    link.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      hovering = true;
      schedule();
    });
    link.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse") return;
      hovering = false;
      schedule();
    });
  });

  gallery.addEventListener("focusin", schedule);
  gallery.addEventListener("focusout", () => window.requestAnimationFrame(schedule));
  viewer.addEventListener("close", schedule);
  document.addEventListener("visibilitychange", schedule);
  controls.hidden = false;
  setPlaying(playing);

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  observer.observe(gallery);
})();
