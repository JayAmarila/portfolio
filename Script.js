const homeBtn = document.getElementById("home-btn");
const aboutBtn = document.getElementById("about-btn");
const projectsBtn = document.getElementById("projects-btn");
const contactBtn = document.getElementById("contact-btn");

const aboutSection = document.getElementById("about");
const projectsSection = document.getElementById("projects");
const contactSection = document.getElementById("contact");

const themeOptions = document.querySelectorAll(".theme-option");
const validThemes = ["dark", "purple", "light"];

function applyTheme(themeName) {
  const activeTheme = validThemes.includes(themeName) ? themeName : "purple";
  document.documentElement.setAttribute("data-theme", activeTheme);
  localStorage.setItem("portfolio-theme", activeTheme);

  themeOptions.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.themeValue === activeTheme);
  });
}

applyTheme(localStorage.getItem("portfolio-theme") || "purple");

themeOptions.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTheme(btn.dataset.themeValue);
  });
});

homeBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

aboutBtn.addEventListener("click", () => {
  aboutSection.scrollIntoView({
    behavior: "smooth"
  });
});

projectsBtn.addEventListener("click", () => {
  projectsSection.scrollIntoView({
    behavior: "smooth"
  });
});

contactBtn.addEventListener("click", () => {
  contactSection.scrollIntoView({
    behavior: "smooth"
  });
});