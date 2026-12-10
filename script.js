const themeButton = document.getElementById("theme-toggle");
const helloButton = document.getElementById("hello-button");
const toast = document.getElementById("toast");
const worldWord = document.querySelector(".world-word");
const themeColor = document.querySelector('meta[name="theme-color"]');

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("hello-theme");
} catch (error) {
  // The site also works when browser storage is unavailable.
}

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.setAttribute("aria-pressed", String(dark));
  themeColor.setAttribute("content", dark ? "#19171f" : "#f8f7f4");
}

setTheme(savedTheme === "dark");

themeButton.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  try {
    localStorage.setItem("hello-theme", dark ? "dark" : "light");
  } catch (error) {
    // Theme switching does not depend on storage.
  }
});

const greetings = [
  { word: "friend", message: "Hello, friend! So glad you’re here. 👋" },
  { word: "dreamer", message: "Hello, dreamer. Your next big idea starts here. ✨" },
  { word: "creator", message: "Hello, creator. Go make something wonderful. 🎨" },
  { word: "world", message: "Hello, world! A little kindness goes a long way. 🌍" }
];

let greetingIndex = 0;
let toastTimeout;

helloButton.addEventListener("click", () => {
  const greeting = greetings[greetingIndex];
  worldWord.replaceChildren(document.createTextNode(greeting.word));
  const period = document.createElement("span");
  period.className = "period";
  period.textContent = ".";
  worldWord.append(period);

  // Keep longer greetings comfortably inside the hero.
  worldWord.style.fontSize = greeting.word.length > 6 ? "0.75em" : "";

  toast.textContent = greeting.message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 4200);
  greetingIndex = (greetingIndex + 1) % greetings.length;
});