/* =========================================================
   Panorama (horizontal room tour)
   ========================================================= */

const tour = document.querySelector(".tour");
const progress = document.querySelector(".progress-track");
const progressFill = document.querySelector(".progress-fill");
const nextButton = document.querySelector(".next-button");

if (!(tour instanceof HTMLElement) || !(progress instanceof HTMLElement) || !(progressFill instanceof HTMLElement) || !(nextButton instanceof HTMLButtonElement)) {
  throw new Error("The panorama controls could not be initialized.");
}

const updateProgress = () => {
  const maxScroll = tour.scrollWidth - tour.clientWidth;
  const percentage = maxScroll > 0 ? (tour.scrollLeft / maxScroll) * 100 : 0;

  progressFill.style.width = `${percentage}%`;
  progress.setAttribute("aria-valuenow", String(Math.round(percentage)));
  nextButton.disabled = maxScroll === 0 || tour.scrollLeft >= maxScroll - 24;
  nextButton.setAttribute("aria-label", nextButton.disabled ? "End of the room tour" : "Scroll right to explore");
};

const scrollToScene = (target) => {
  const maxScroll = tour.scrollWidth - tour.clientWidth;
  const left = target === tour ? 0 : target.offsetLeft - (tour.clientWidth - target.clientWidth) / 2;

  tour.scrollTo({ left: Math.max(0, Math.min(left, maxScroll)), behavior: "smooth" });
};

document.querySelectorAll(".skip-link[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.getElementById(link.hash.slice(1));

    if (target !== tour && !(target instanceof HTMLElement && tour.contains(target))) {
      return;
    }

    event.preventDefault();
    scrollToScene(target);
    tour.focus({ preventScroll: true });
  });
});

tour.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);

/* Mouse wheel → fast, eased horizontal scroll */
const WHEEL_SPEED = 3.9;
let wheelTarget = null;
let wheelFrame = 0;

const wheelStep = () => {
  const diff = wheelTarget - tour.scrollLeft;
  if (Math.abs(diff) < 1) {
    tour.scrollLeft = wheelTarget;
    wheelTarget = null;
    wheelFrame = 0;
    return;
  }
  const before = tour.scrollLeft;
  tour.scrollLeft += diff * 0.26;
  if (tour.scrollLeft === before) {
    // could not move (edge reached) — stop
    wheelTarget = null;
    wheelFrame = 0;
    return;
  }
  wheelFrame = requestAnimationFrame(wheelStep);
};

tour.addEventListener("wheel", (event) => {
  if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? tour.clientWidth : 1;
  const maxScroll = tour.scrollWidth - tour.clientWidth;
  const from = wheelTarget ?? tour.scrollLeft;
  wheelTarget = Math.max(0, Math.min(maxScroll, from + event.deltaY * unit * WHEEL_SPEED));
  if (!wheelFrame) wheelFrame = requestAnimationFrame(wheelStep);
}, { passive: false });

tour.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    tour.scrollBy({
      left: event.key === "ArrowRight" ? tour.clientWidth * 0.9 : -tour.clientWidth * 0.9,
      behavior: "smooth",
    });
  }
});

nextButton.addEventListener("click", () => {
  tour.scrollBy({ left: tour.clientWidth * 0.9, behavior: "smooth" });
});

/* =========================================================
   Project data — add more projects here
   ========================================================= */

const PROJECTS = {
  bloom: {
    label: "bloom in your\nown season ♡", // "\n" = line break on the machine screen
    titleImage: "assets/works/bloom-title.png",
    title: "Bloom in your own season (2026) — an exhibition exploring social pressure and embracing our own pace of growth.",
    photos: [
      ["assets/works/bloom-01.jpg", "Immersive projection room with glowing flowers in vases"],
      ["assets/works/bloom-02.jpg", "The expected timeline wall in the exhibition"],
      ["assets/works/bloom-03.jpg", "Bloom in your own season stickers and printed matter"],
      ["assets/works/bloom-04.jpg", "Exhibition booth with posters, flowers and a laptop"],
      ["assets/works/bloom-05.jpg", "Table with prints, stickers and a flower vase"],
      ["assets/works/bloom-06.jpg", "Exhibition table with laptop, flowers and printed materials"],
      ["assets/works/bloom-07.jpg", "Sticker jars and a lamp on the exhibition table"],
      ["assets/works/bloom-08.jpg", "A visitor adding a flower to the interactive wall"],
    ],
  },
};

const projectFor = (id) => PROJECTS[id] ?? null;

/* =========================================================
   Overlays + hash router
   ========================================================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let instant = true; // first render (deep link) shows the page without animating
const motion = (ms) => (reduceMotion.matches || instant ? 0 : ms);

const overlays = {
  menu: document.getElementById("menu"),
  works: document.getElementById("works"),
  project: document.getElementById("project"),
  about: document.getElementById("about"),
  contact: document.getElementById("contact"),
};

Object.values(overlays).forEach((overlay) => overlay.setAttribute("tabindex", "-1"));

const hotspotWorks = document.getElementById("hotspot-works");
const hotspotAbout = document.getElementById("hotspot-about");
const hotspotContact = document.getElementById("hotspot-contact");
const roomLamp = document.getElementById("room-lamp");

const openSet = new Set();
const running = new Map();
let trigger = null;
let currentProject = null;

const parseRoute = (hash = window.location.hash) => {
  const value = hash.replace(/^#/, "");
  if (value === "menu" || value === "about" || value === "works" || value === "contact") {
    return { name: value };
  }
  if (value.startsWith("works/")) {
    return { name: "project", id: value.slice(6) };
  }
  return { name: "home" };
};

const layersFor = (route) => {
  if (route.name === "home") return [];
  if (route.name === "project") return ["works", "project"];
  return [route.name];
};

const visibleRect = (element) => {
  if (!element) return null;
  const rect = element.getBoundingClientRect();
  const onScreen = rect.width > 0 && rect.right > 0 && rect.left < window.innerWidth && rect.bottom > 0 && rect.top < window.innerHeight;
  return onScreen ? rect : null;
};

/** Scroll the room so that a piece of furniture sits in view (instantly). */
const revealInRoom = (element) => {
  if (!element) return;
  const rect = element.getBoundingClientRect();
  if (rect.left >= 0 && rect.right <= window.innerWidth) return;
  const previous = tour.style.scrollBehavior;
  tour.style.scrollBehavior = "auto";
  tour.scrollLeft += rect.left + rect.width / 2 - window.innerWidth / 2;
  tour.style.scrollBehavior = previous;
};

const homeAnchorFor = (name) => {
  if (name === "works") return hotspotWorks;
  if (name === "about") return hotspotAbout;
  if (name === "contact") return hotspotContact;
  if (name === "menu") return roomLamp;
  return null;
};

const zoomTargetFor = (name) => {
  if (name === "works") return overlays.works.querySelector(".works-stage");
  if (name === "about") return overlays.about.querySelector(".about-stage");
  if (name === "contact") return overlays.contact.querySelector(".contact-card");
  return null;
};

/** Transform that maps `to` (final layout box) onto `from` (source box). */
const flipTransform = (from, to) => {
  const scale = Math.max(0.05, Math.min(from.width / to.width, from.height / to.height));
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  return `translate(${dx}px, ${dy}px) scale(${scale})`;
};

const track = (name, animations) => {
  running.get(name)?.forEach((animation) => animation.cancel());
  running.set(name, animations);
  return Promise.all(animations.map((animation) => animation.finished.catch(() => null)));
};

/* ---------- open ---------- */

const openMenu = () => {
  const overlay = overlays.menu;
  const lamp = overlay.querySelector(".menu-lamp");
  const beam = overlay.querySelector(".menu-beam");
  const items = [...overlay.querySelectorAll(".menu-item")];

  return track("menu", [
    overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: motion(260), easing: "ease-out" }),
    lamp.animate(
      [
        { transform: "translateY(-105%) rotate(0deg)" },
        { transform: "translateY(4%) rotate(5deg)", offset: 0.55 },
        { transform: "translateY(0) rotate(-3deg)", offset: 0.75 },
        { transform: "translateY(0) rotate(0deg)" },
      ],
      { duration: motion(700), easing: "ease-out" },
    ),
    // the light flickers on
    beam.animate(
      [
        { opacity: 0, transform: "scaleY(0.15)" },
        { opacity: 0, transform: "scaleY(0.15)", offset: 0.35 },
        { opacity: 0.85, transform: "scaleY(1)", offset: 0.5 },
        { opacity: 0.15, offset: 0.6 },
        { opacity: 1, offset: 0.7 },
        { opacity: 0.45, offset: 0.78 },
        { opacity: 1, transform: "scaleY(1)" },
      ],
      { duration: motion(1100), easing: "ease-out" },
    ),
    ...items.map((item, index) =>
      item.animate(
        [
          { opacity: 0, transform: "scale(0.3) rotate(-12deg)" },
          { opacity: 1, transform: "scale(1) rotate(0deg)" },
        ],
        { duration: motion(480), delay: motion(760 + index * 90), easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", fill: "backwards" },
      ),
    ),
  ]);
};

const openZoom = (name, sourceRect) => {
  const overlay = overlays[name];
  const target = zoomTargetFor(name);
  const animations = [];

  if (name === "works") {
    // the whole machine (incl. its pink walls) grows out of the arcade in the room
    const finalRect = target.getBoundingClientRect();
    const from = sourceRect ? flipTransform(sourceRect, finalRect) : "scale(0.85)";
    overlay.style.transformOrigin = `${finalRect.left + finalRect.width / 2}px ${finalRect.top + finalRect.height / 2}px`;
    animations.push(
      overlay.animate(
        [
          { transform: from, opacity: sourceRect ? 0.4 : 0, borderRadius: "40px" },
          { transform: "none", opacity: 1, borderRadius: "0px" },
        ],
        { duration: motion(720), easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      ),
    );
  } else {
    const finalRect = target.getBoundingClientRect();
    const from = sourceRect ? flipTransform(sourceRect, finalRect) : "scale(0.85)";
    animations.push(
      overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: motion(380), easing: "ease-out" }),
      target.animate(
        [
          { transform: from, opacity: 0.3 },
          { transform: "none", opacity: 1 },
        ],
        { duration: motion(680), easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      ),
    );
  }

  return track(name, animations);
};

const openProject = () => {
  const overlay = overlays.project;
  const panel = overlay.querySelector(".project-panel");
  const strip = overlay.querySelector(".project-strip");
  const photos = [...strip.children];

  return track("project", [
    overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: motion(300), easing: "ease-out" }),
    panel.animate(
      [
        { transform: "translateX(110vw) rotate(4deg)" },
        { transform: "translateX(-2.5vw) rotate(-0.6deg)", offset: 0.75 },
        { transform: "translateX(0) rotate(0deg)" },
      ],
      { duration: motion(760), easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    ),
    ...photos.slice(0, 6).map((photo, index) =>
      photo.animate(
        [
          { opacity: 0, transform: "translateX(60px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: motion(460), delay: motion(420 + index * 80), easing: "ease-out", fill: "backwards" },
      ),
    ),
  ]);
};

/* ---------- close ---------- */

const closeOverlay = async (name, { toRoom }) => {
  const overlay = overlays[name];
  let animations;

  if (name === "project") {
    const panel = overlay.querySelector(".project-panel");
    animations = [
      overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: motion(380), easing: "ease-in", fill: "forwards" }),
      panel.animate([{ transform: "none" }, { transform: "translateX(110vw) rotate(4deg)" }], { duration: motion(420), easing: "cubic-bezier(0.55, 0, 0.75, 0.2)", fill: "forwards" }),
    ];
  } else if (toRoom && (name === "works" || name === "about" || name === "contact")) {
    // shrink back into the furniture it came from
    const anchor = homeAnchorFor(name);
    revealInRoom(anchor);
    const anchorRect = visibleRect(anchor);
    const target = zoomTargetFor(name);
    const finalRect = target.getBoundingClientRect();
    const to = anchorRect ? flipTransform(anchorRect, finalRect) : "scale(0.85)";

    if (name === "works") {
      overlay.style.transformOrigin = `${finalRect.left + finalRect.width / 2}px ${finalRect.top + finalRect.height / 2}px`;
      animations = [
        overlay.animate(
          [
            { transform: "none", opacity: 1 },
            { transform: to, opacity: 0.85, offset: 0.8 },
            { transform: to, opacity: 0 },
          ],
          { duration: motion(620), easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
        ),
      ];
    } else {
      animations = [
        overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: motion(520), easing: "ease-in", fill: "forwards" }),
        target.animate(
          [
            { transform: "none", opacity: 1 },
            { transform: to, opacity: 0.6 },
          ],
          { duration: motion(560), easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
        ),
      ];
    }
  } else if (name === "menu") {
    animations = [
      overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: motion(320), easing: "ease-in", fill: "forwards" }),
      overlay.querySelector(".menu-beam").animate([{ opacity: 1 }, { opacity: 0.2 }, { opacity: 0.8 }, { opacity: 0 }], { duration: motion(320), fill: "forwards" }),
    ];
  } else {
    const target = zoomTargetFor(name);
    animations = [overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: motion(320), easing: "ease-in", fill: "forwards" })];
    if (target) {
      animations.push(target.animate([{ transform: "none" }, { transform: "scale(0.92)" }], { duration: motion(320), easing: "ease-in", fill: "forwards" }));
    }
  }

  await track(name, animations);
  if (!openSet.has(name)) {
    overlay.hidden = true;
    animations.forEach((animation) => animation.cancel());
  }
};

/* ---------- render ---------- */

const render = () => {
  const route = parseRoute();
  const wanted = layersFor(route);
  const toRoom = wanted.length === 0;
  const sourceElement = trigger;
  trigger = null;

  if (route.name === "project") {
    fillProject(route.id);
  }

  // close layers that are no longer wanted (top-most first)
  ["project", "contact", "about", "works", "menu"].forEach((name) => {
    if (openSet.has(name) && !wanted.includes(name)) {
      openSet.delete(name);
      closeOverlay(name, { toRoom });
    }
  });

  // open new layers
  wanted.forEach((name) => {
    if (openSet.has(name)) {
      if (name === "project" && route.id !== currentProject) {
        openProject();
      }
      return;
    }

    openSet.add(name);
    const overlay = overlays[name];
    overlay.hidden = false;
    overlay.style.transformOrigin = "";

    const sourceRect = visibleRect(sourceElement) ?? (name === "project" ? null : visibleRect(homeAnchorFor(name)));

    if (name === "menu") openMenu();
    else if (name === "project") openProject();
    else openZoom(name, sourceRect);
  });

  if (route.name === "project") {
    currentProject = route.id;
  } else {
    currentProject = null;
  }

  const anyOpen = wanted.length > 0;
  tour.inert = anyOpen;
  roomLamp.inert = anyOpen;
  overlays.works.inert = openSet.has("project");

  const top = wanted[wanted.length - 1];
  if (top) {
    overlays[top].focus({ preventScroll: true });
  } else if (document.activeElement && document.activeElement !== document.body && !tour.contains(document.activeElement)) {
    tour.focus({ preventScroll: true });
  }

  claw.sync();
};

const navigate = (name, sourceElement = null) => {
  trigger = sourceElement;
  const url = name === "home" ? window.location.pathname + window.location.search : `#${name}`;
  if (name === "home" ? window.location.hash !== "" : window.location.hash !== `#${name}`) {
    window.history.pushState(null, "", url);
  }
  render();
};

const goUp = () => {
  const route = parseRoute();
  if (route.name === "project") navigate("works");
  else if (route.name !== "home") navigate("home");
};

document.addEventListener("click", (event) => {
  const link = event.target instanceof Element ? event.target.closest("a[href^='#'], a[data-route]") : null;
  if (!link || link.classList.contains("skip-link")) return;

  const href = link.getAttribute("href") ?? "";
  const name = link.dataset.route ?? href.slice(1);
  event.preventDefault();

  if (link.classList.contains("plushie")) {
    claw.grab(link).then(() => navigate(name, link));
    return;
  }

  navigate(name || "home", link);
});

// Clicking the blurred backdrop closes the layer.
["menu", "project", "about", "contact"].forEach((name) => {
  overlays[name].addEventListener("click", (event) => {
    if (event.target === overlays[name] || event.target.classList.contains("menu-stage")) {
      goUp();
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") goUp();
});

window.addEventListener("popstate", render);
window.addEventListener("hashchange", render);

/* =========================================================
   Project panel content
   ========================================================= */

const projectTitle = overlays.project.querySelector(".project-title");
const projectStrip = overlays.project.querySelector(".project-strip");

function fillProject(id) {
  if (id === currentProject) return;
  const project = projectFor(id);
  projectTitle.replaceChildren();
  projectStrip.replaceChildren();
  projectStrip.scrollLeft = 0;

  if (project) {
    const titleImage = new Image();
    titleImage.src = project.titleImage;
    titleImage.alt = project.title;
    titleImage.draggable = false;
    projectTitle.append(titleImage);

    project.photos.forEach(([src, alt]) => {
      const photo = new Image();
      photo.src = src;
      photo.alt = alt;
      photo.draggable = false;
      photo.decoding = "async";
      projectStrip.append(photo);
    });
  } else {
    const soon = document.createElement("span");
    soon.className = "soon";
    soon.textContent = "coming soon ♡";
    projectTitle.append(soon);

    const note = document.createElement("p");
    note.className = "soon-note";
    note.textContent = "This little friend is still working on a new project. Come back soon!";
    projectStrip.append(note);
  }
  requestAnimationFrame(updateStripEdges);
}

// fade the edge only where there are more photos to scroll to
const updateStripEdges = () => {
  const max = projectStrip.scrollWidth - projectStrip.clientWidth;
  projectStrip.classList.toggle("has-more-left", projectStrip.scrollLeft > 2);
  projectStrip.classList.toggle("has-more-right", projectStrip.scrollLeft < max - 2);
};
projectStrip.addEventListener("scroll", updateStripEdges, { passive: true });
window.addEventListener("resize", updateStripEdges);
projectStrip.addEventListener("load", updateStripEdges, true);

// vertical wheel → horizontal scroll
projectStrip.addEventListener("wheel", (event) => {
  if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
    event.preventDefault();
    projectStrip.scrollLeft += event.deltaY * 3;
  }
}, { passive: false });

// drag to scroll
let drag = null;
projectStrip.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "mouse") return;
  drag = { x: event.clientX, left: projectStrip.scrollLeft };
  projectStrip.setPointerCapture(event.pointerId);
  projectStrip.classList.add("is-dragging");
});
projectStrip.addEventListener("pointermove", (event) => {
  if (!drag) return;
  projectStrip.scrollLeft = drag.left - (event.clientX - drag.x);
});
const endDrag = () => {
  drag = null;
  projectStrip.classList.remove("is-dragging");
};
projectStrip.addEventListener("pointerup", endDrag);
projectStrip.addEventListener("pointercancel", endDrag);

projectStrip.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    event.stopPropagation();
    projectStrip.scrollBy({ left: (event.key === "ArrowRight" ? 1 : -1) * projectStrip.clientWidth * 0.6, behavior: "smooth" });
  }
});

/* =========================================================
   Claw machine: the claw patrols left/right, follows the
   hovered friend, and dips down to grab the one you pick.
   ========================================================= */

const claw = (() => {
  const stage = overlays.works.querySelector(".works-stage");
  const clawEl = overlays.works.querySelector(".claw");
  const clawImg = clawEl.querySelector("img");
  const screen = overlays.works.querySelector(".machine-screen");
  const plushies = [...overlays.works.querySelectorAll(".plushie")];
  // left edge of the claw, as a fraction of the frame width (inside the glass)
  const MIN = 0.14;
  const MAX = 0.76;
  const DEFAULT_TEXT = "pick a friend ♡";

  let x = 0.3;
  let direction = 1;
  let hovered = null;
  let grabbing = false;
  let frame = 0;
  let last = 0;

  const centreOf = (plushie) => {
    const stageRect = stage.getBoundingClientRect();
    const rect = plushie.getBoundingClientRect();
    const clawWidth = clawEl.getBoundingClientRect().width;
    return (rect.left + rect.width / 2 - clawWidth / 2 - stageRect.left) / stageRect.width;
  };

  const place = () => {
    clawEl.style.transform = `translateX(${(x * stage.clientWidth).toFixed(1)}px)`;
  };

  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;

    if (!grabbing) {
      if (hovered) {
        const target = centreOf(hovered);
        x += (target - x) * Math.min(1, dt * 7);
      } else if (!reduceMotion.matches) {
        x += direction * dt * 0.12;
        if (x > MAX) { x = MAX; direction = -1; }
        if (x < MIN) { x = MIN; direction = 1; }
      }
      place();
    }
    frame = requestAnimationFrame(tick);
  };

  const sync = () => {
    const active = openSet.has("works") && !openSet.has("project");
    if (active && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    if (!openSet.has("project")) {
      plushies.forEach((plushie) => plushie.classList.remove("is-grabbed"));
      clawEl.getAnimations().forEach((animation) => animation.cancel());
      grabbing = false;
    }
  };

  const labelFor = (plushie) => projectFor(plushie.dataset.project)?.label ?? "coming soon ♡";

  plushies.forEach((plushie) => {
    const enter = () => {
      hovered = plushie;
      screen.textContent = labelFor(plushie);
    };
    const leave = () => {
      if (hovered === plushie) hovered = null;
      screen.textContent = DEFAULT_TEXT;
    };
    plushie.addEventListener("pointerenter", enter);
    plushie.addEventListener("pointerleave", leave);
    plushie.addEventListener("focus", enter);
    plushie.addEventListener("blur", leave);
  });

  const grab = async (plushie) => {
    if (grabbing || reduceMotion.matches) return;
    grabbing = true;
    hovered = plushie;
    x = centreOf(plushie);
    place();

    // the rod extends: grow the claw box downwards (the claw image is pinned to its bottom)
    const clawRect = clawImg.getBoundingClientRect();
    const plushieRect = plushie.getBoundingClientRect();
    const drop = Math.max(0, plushieRect.top + plushieRect.height * 0.25 - clawRect.bottom);
    const height = clawEl.getBoundingClientRect().height;

    const down = clawEl.animate(
      [{ height: `${height}px` }, { height: `${height + drop}px` }],
      { duration: 420, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" },
    );
    await down.finished.catch(() => null);
    plushie.classList.add("is-grabbed");
    clawEl.animate(
      [{ height: `${height + drop}px` }, { height: `${height}px` }],
      { duration: 460, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    );
    await new Promise((resolve) => setTimeout(resolve, 220));
  };

  window.addEventListener("resize", place);

  return { sync, grab };
})();

/* =========================================================
   Start
   ========================================================= */

const initialScene = document.getElementById(window.location.hash.slice(1));
if (initialScene instanceof HTMLElement && tour.contains(initialScene)) {
  const maxScroll = tour.scrollWidth - tour.clientWidth;
  const left = initialScene.offsetLeft - (tour.clientWidth - initialScene.clientWidth) / 2;
  tour.scrollLeft = Math.max(0, Math.min(left, maxScroll));
}

updateProgress();
render();
instant = false;
