(function () {
  const gallery = document.querySelector(".visit-gallery");
  if (!gallery) return;

  const sets = Array.from(gallery.querySelectorAll(".visit-gallery__set"));
  const controls = gallery.querySelector(".visit-gallery__controls");
  const status = gallery.querySelector(".visit-gallery__status");
  const viewer = gallery.querySelector("dialog");
  const enlargedPhoto = viewer.querySelector("img");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover)");
  let visible = false;
  let current = 0;
  let timer;

  function schedule() {
    window.clearTimeout(timer);
    if (!visible || document.hidden || viewer.open) return;

    const activeSet = sets[current];
    const hovering = canHover.matches && activeSet.matches(":hover");
    if (reducedMotion.matches || hovering || activeSet.contains(document.activeElement)) return;

    timer = window.setTimeout(() => showSet(current + 1), 3000);
  }

  function showSet(index, announce = false) {
    sets[current].hidden = true;
    current = (index + sets.length) % sets.length;
    sets[current].hidden = false;
    if (announce) status.textContent = `Showing photo set ${current + 1} of ${sets.length}.`;
    schedule();
  }

  controls.querySelector("[data-visit-prev]").addEventListener("click", () => showSet(current - 1, true));
  controls.querySelector("[data-visit-next]").addEventListener("click", () => showSet(current + 1, true));

  sets.forEach((set) => {
    set.addEventListener("pointerenter", schedule);
    set.addEventListener("pointerleave", schedule);
  });

  gallery.addEventListener("click", (event) => {
    const link = event.target.closest(".visit-gallery__photo");
    if (!link || typeof viewer.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    enlargedPhoto.src = link.href;
    enlargedPhoto.alt = link.querySelector("img").alt;
    viewer.showModal();
    schedule();
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", schedule);
  gallery.addEventListener("focusin", schedule);
  gallery.addEventListener("focusout", () => window.requestAnimationFrame(schedule));
  document.addEventListener("visibilitychange", schedule);
  reducedMotion.addEventListener("change", schedule);
  controls.hidden = false;

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) gallery.querySelectorAll(".visit-gallery__photo img").forEach((photo) => { photo.loading = "eager"; });
    schedule();
  });
  observer.observe(gallery);
})();
