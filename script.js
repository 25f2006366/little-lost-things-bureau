"use strict";

const requestedPath = window.location.pathname + window.location.search + window.location.hash;
const pathForDisplay = requestedPath.length > 110 ? `${requestedPath.slice(0, 107)}...` : requestedPath;
const pathForTag = requestedPath.length > 60 ? `${requestedPath.slice(0, 57)}...` : requestedPath;
const storageKey = "lltb_found";
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

document.getElementById("requested-path").textContent = pathForTag;
document.getElementById("note-path").textContent = pathForDisplay;

const homeHint = document.getElementById("home-hint");
if (/(^|[\/._-])(home|index|main|start)(?=$|[\/._-])/i.test(window.location.pathname)) {
  homeHint.hidden = false;
}

const backLink = document.getElementById("back-link");
if (window.history.length <= 1) {
  backLink.hidden = true;
} else {
  backLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.history.back();
  });
}

function getFoundPaths() {
  try {
    const saved = window.localStorage.getItem(storageKey);
    const paths = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(paths)) {
      return [];
    }

    const uniquePaths = new Map();
    paths.filter((path) => typeof path === "string").forEach((path) => {
      const pathname = path.split(/[?#]/, 1)[0] || "/";
      if (!uniquePaths.has(pathname)) {
        uniquePaths.set(pathname, path);
      }
    });
    return Array.from(uniquePaths.values());
  } catch {
    return [];
  }
}

function recordFoundPath(path) {
  try {
    const paths = getFoundPaths();
    const alreadyFound = paths.some((foundPath) => foundPath.split(/[?#]/, 1)[0] === window.location.pathname);
    if (!alreadyFound) {
      paths.push(path);
    }
    window.localStorage.setItem(storageKey, JSON.stringify(paths));
    return paths;
  } catch {
    return [path];
  }
}

function renderStampBook(paths) {
  const list = document.getElementById("stamp-list");
  const count = document.getElementById("found-count");
  const visiblePaths = paths.slice(0, 8);

  count.textContent = String(paths.length);
  list.replaceChildren();

  visiblePaths.forEach((path) => {
    const item = document.createElement("li");
    item.textContent = path;
    list.appendChild(item);
  });

  if (paths.length > 8) {
    const more = document.createElement("li");
    more.textContent = `+${paths.length - 8} more`;
    list.appendChild(more);
  }
}

renderStampBook(getFoundPaths());

const scene = document.getElementById("parcel-scene");
const inspectButton = document.getElementById("inspect-button");
const note = document.getElementById("revealed-note");
const stamp = document.getElementById("found-stamp");
const date = document.getElementById("found-date");
const belly = document.getElementById("pip-belly");
const speech = document.getElementById("pip-speech");

inspectButton.addEventListener("click", () => {
  if (motionPreference.matches) {
    document.documentElement.classList.add("reduce-motion");
  }

  scene.classList.add("is-open");
  note.hidden = false;
  stamp.hidden = false;
  belly.hidden = false;
  date.textContent = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date());
  renderStampBook(recordFoundPath(requestedPath));
  inspectButton.textContent = "Parcel inspected";
});

belly.addEventListener("click", () => {
  speech.hidden = !speech.hidden;
});
