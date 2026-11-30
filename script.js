"use strict";

const requestedPath = window.location.pathname + window.location.search + window.location.hash;
const pathForDisplay = requestedPath.length > 110 ? `${requestedPath.slice(0, 107)}...` : requestedPath;
const pathForTag = requestedPath.length > 60 ? `${requestedPath.slice(0, 57)}...` : requestedPath;
const storageKey = "lltb_found";
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const storyOptions = [
  "It took the scenic route and fell asleep on a bench.",
  "It followed a butterfly and forgot the way back.",
  "It stopped to help another lost page.",
  "It joined a tiny parade and missed its turn.",
  "It was delivering a very important crumb.",
  "It mistook a cloud for a comfy pillow.",
  "It is practising its hide-and-seek skills.",
  "It popped out to borrow a teacup. Long story."
];
const stickerOptions = [
  "FRAGILE - LITTLE PAGE",
  "THIS WAY UP (PROBABLY)",
  "HANDLE WITH GIGGLES",
  "CONTAINS ONE PAGE",
  "OPEN GENTLY"
];
const stampColors = ["#f1c5bd", "#d4e5d0", "#d9d3ef", "#f4dda9", "#bcdce1", "#e8c9da", "#c7dfd5", "#efc9a8"];
const parcelPaths = [
  "/lost/umbrella",
  "/misplaced/sock",
  "/where/did/the/key/go",
  "/tea-time-page",
  "/follow/the/butterfly",
  "/nothing/to/see/here",
  "/page/on/holiday",
  "/a/very/lost/page",
  "/oops/wrong/turn",
  "/snack/break"
];
const formattedToday = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
  year: "numeric"
}).format(new Date());

function hashString(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) | 0;
  }
  return hash >>> 0;
}

function pathnameFromSavedPath(path) {
  return path.split(/[?#]/, 1)[0] || "/";
}

const pathnameHash = hashString(window.location.pathname);
document.title = `Parcel for ${window.location.pathname} - Little Lost Things Bureau`;
document.getElementById("requested-path").textContent = pathForTag;
document.getElementById("note-path").textContent = pathForDisplay;
document.getElementById("postmark-date").textContent = formattedToday;
document.getElementById("missing-story").textContent = storyOptions[pathnameHash % storyOptions.length];
document.getElementById("sticker-text").textContent = stickerOptions[pathnameHash % stickerOptions.length];

const homeHint = document.getElementById("home-hint");
if (/(^|[\/._-])(home|index|main|start)(?=$|[\/._-])/i.test(window.location.pathname)) {
  homeHint.hidden = false;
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
      const pathname = pathnameFromSavedPath(path);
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
    const alreadyFound = paths.some((foundPath) => pathnameFromSavedPath(foundPath) === window.location.pathname);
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
  const emptyMessage = document.getElementById("stamp-book-empty");
  const filledMessage = document.getElementById("stamp-book-filled");
  const achievement = document.getElementById("chief-finder");
  const visiblePaths = paths.slice(0, 8);

  count.textContent = String(paths.length);
  emptyMessage.hidden = paths.length > 0;
  filledMessage.hidden = paths.length === 0;
  achievement.hidden = paths.length < 3;
  list.replaceChildren();

  for (let index = 0; index < 8; index += 1) {
    const item = document.createElement("li");
    item.classList.add("stamp-slot");

    if (index < visiblePaths.length) {
      const path = visiblePaths[index];
      const hash = hashString(pathnameFromSavedPath(path));
      const stampNumber = document.createElement("span");
      const stampPath = document.createElement("span");
      const stampMark = document.createElement("span");

      item.classList.add("is-filled");
      item.style.setProperty("--stamp-paper", stampColors[hash % stampColors.length]);
      item.style.setProperty("--stamp-rotation", `${((hash % 7) - 3) * 0.7}deg`);
      item.setAttribute("aria-label", `Found stamp for ${path}`);
      item.title = path;

      stampNumber.className = "stamp-number";
      stampNumber.textContent = `NO. ${index + 1}`;
      stampPath.className = "stamp-path";
      stampPath.textContent = path;
      stampMark.className = "stamp-mark";
      stampMark.textContent = "FOUND";
      item.append(stampNumber, stampPath, stampMark);
    } else {
      const question = document.createElement("span");
      const caption = document.createElement("span");

      item.classList.add("is-empty");
      question.className = "empty-question";
      question.setAttribute("aria-hidden", "true");
      question.textContent = "?";
      caption.className = "empty-caption";
      caption.textContent = "Lost thing waiting to be found";
      item.append(question, caption);
    }

    list.appendChild(item);
  }

  if (paths.length > 8) {
    const more = document.createElement("li");
    more.className = "stamp-more";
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
const pipWrap = document.getElementById("pip-wrap");
const belly = document.getElementById("pip-belly");
const speech = document.getElementById("pip-speech");

inspectButton.addEventListener("click", () => {
  if (scene.classList.contains("is-open")) {
    const nextPaths = parcelPaths.filter((path) => path !== window.location.pathname);
    const nextPath = nextPaths[Math.floor(Math.random() * nextPaths.length)];
    window.location.assign(nextPath);
    return;
  }

  if (motionPreference.matches) {
    document.documentElement.classList.add("reduce-motion");
  }

  scene.classList.add("is-open");
  note.hidden = false;
  stamp.hidden = false;
  belly.hidden = false;
  date.textContent = formattedToday;
  renderStampBook(recordFoundPath(requestedPath));
  inspectButton.textContent = "Send me another parcel";
});

belly.addEventListener("click", () => {
  speech.hidden = !speech.hidden;
  pipWrap.classList.toggle("is-giggling", !speech.hidden);
});
