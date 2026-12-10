(function () {
  const gallery = document.querySelector(".visit-gallery");
  if (!gallery) return;

  const sets = Array.from(gallery.querySelectorAll(".visit-gallery__set"));
  const viewport = gallery.querySelector(".visit-gallery__viewport");
  const controls = gallery.querySelector(".visit-gallery__controls");
  const status = gallery.querySelector(".visit-gallery__status");
  const viewer = gallery.querySelector("dialog");
  const enlargedPhoto = viewer.querySelector("img");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover)");
  let visible = false;
  let current = 0;
  let timer;
  let finishSlide;

  function schedule() {
    window.clearTimeout(timer);
    if (!visible || document.hidden || viewer.open) return;

    const activeSet = sets[current];
    const hovering = canHover.matches && viewport.matches(":hover");
    if (reducedMotion.matches || hovering || activeSet.contains(document.activeElement)) return;

    timer = window.setTimeout(() => showSet(1), 3000);
  }

  function showSet(direction, announce = false) {
    finishSlide?.();
    const outgoing = sets[current];
    current = (current + direction + sets.length) % sets.length;
    const incoming = sets[current];
    incoming.hidden = false;

    if (reducedMotion.matches) {
      outgoing.hidden = true;
    } else {
      outgoing.inert = true;
      const gap = window.getComputedStyle(incoming).columnGap;
      const offset = `calc(${direction * 100}% + ${direction} * ${gap})`;
      const reverseOffset = `calc(${-direction * 100}% - ${direction} * ${gap})`;
      const timing = { duration: 480, easing: "cubic-bezier(.25, .65, .3, 1)", fill: "both" };
      const enter = incoming.animate([{ transform: `translateX(${offset})` }, { transform: "translateX(0)" }], timing);
      const exit = outgoing.animate([{ transform: "translateX(0)" }, { transform: `translateX(${reverseOffset})` }], timing);
      finishSlide = () => {
        enter.onfinish = null;
        outgoing.hidden = true;
        outgoing.inert = false;
        enter.cancel();
        exit.cancel();
        finishSlide = undefined;
      };
      enter.onfinish = finishSlide;
    }

    if (announce) status.textContent = `Showing photo set ${current + 1} of ${sets.length}.`;
    schedule();
  }

  controls.querySelector("[data-visit-prev]").addEventListener("click", () => showSet(-1, true));
  controls.querySelector("[data-visit-next]").addEventListener("click", () => showSet(1, true));
  viewport.addEventListener("pointerenter", schedule);
  viewport.addEventListener("pointerleave", schedule);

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
  reducedMotion.addEventListener("change", () => {
    finishSlide?.();
    schedule();
  });
  controls.hidden = false;

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) gallery.querySelectorAll(".visit-gallery__photo img").forEach((photo) => { photo.loading = "eager"; });
    schedule();
  });
  observer.observe(gallery);
})();
