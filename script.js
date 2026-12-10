const themeButton = document.getElementById("theme-toggle");
const helloButton = document.getElementById("hello-button");
const startButton = document.getElementById("start-button");
const toast = document.getElementById("toast");
const worldWord = document.querySelector(".world-word");
const heroArt = document.querySelector(".hero-art");
const themeColor = document.querySelector('meta[name="theme-color"]');
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("hello-theme");
} catch (error) {
  // Theme preferences are optional when storage is unavailable.
}

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
  themeColor.setAttribute("content", dark ? "#17141e" : "#f8f7fc");
}

setTheme(savedTheme ? savedTheme === "dark" : systemTheme.matches);

themeButton.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  savedTheme = dark ? "dark" : "light";
  setTheme(dark);
  try {
    localStorage.setItem("hello-theme", savedTheme);
  } catch (error) {
    // Switching themes still works without storage.
  }
});

systemTheme.addEventListener("change", (event) => {
  if (!savedTheme) setTheme(event.matches);
});

const greetings = [
  { word: "friend", message: "Hello, friend! This corner of the internet is better with you. 👋" },
  { word: "dreamer", message: "Hello, dreamer. Make a little room for that big idea. ✨" },
  { word: "creator", message: "Hello, creator. The world could use a little of your magic. 🎨" },
  { word: "world", message: "Hello, world! Here’s to small beginnings and wonderful things. 🌍" }
];

let greetingIndex = 0;
let toastTimeout;
let celebrationTimeout;

function sayHello() {
  const greeting = greetings[greetingIndex];
  worldWord.replaceChildren(document.createTextNode(greeting.word));
  const period = document.createElement("span");
  period.className = "period";
  period.textContent = ".";
  worldWord.append(period);
  worldWord.style.fontSize = greeting.word.length > 6 ? "0.76em" : greeting.word.length > 5 ? "0.88em" : "";

  worldWord.classList.remove("changing");
  heroArt.classList.remove("celebrate");
  void worldWord.offsetWidth;
  worldWord.classList.add("changing");
  heroArt.classList.add("celebrate");

  toast.textContent = greeting.message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  clearTimeout(celebrationTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 4500);
  celebrationTimeout = setTimeout(() => {
    heroArt.classList.remove("celebrate");
    worldWord.classList.remove("changing");
  }, 800);
  greetingIndex = (greetingIndex + 1) % greetings.length;
}

helloButton.addEventListener("click", sayHello);
startButton.addEventListener("click", () => {
  document.getElementById("hello").scrollIntoView({
    behavior: reducedMotion.matches ? "instant" : "smooth",
    block: "start"
  });
  sayHello();
  helloButton.focus({ preventScroll: true });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    toast.classList.remove("visible");
    clearTimeout(toastTimeout);
  }
});