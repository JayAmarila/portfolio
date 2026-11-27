const homeBtn = document.getElementById("home-btn");
const aboutBtn = document.getElementById("about-btn");
const aboutSection = document.getElementById("about");

homeBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

aboutBtn.addEventListener("click", () => {
    aboutSection.scrollIntoView({ behavior: "smooth" });
});