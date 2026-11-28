const homeBtn = document.getElementById("home-btn");
const aboutBtn = document.getElementById("about-btn");
const projectsBtn = document.getElementById("projects-btn");

const aboutSection = document.getElementById("about");
const projectsSection = document.getElementById("projects");

homeBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

aboutBtn.addEventListener("click", () => {
    aboutSection.scrollIntoView({ behavior: "smooth" });
});

projectsBtn.addEventListener("click", () => {
    projectsSection.scrollIntoView({ behavior: "smooth" });
});