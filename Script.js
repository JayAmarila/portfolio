const homeBtn = document.getElementById("home-btn");

homeBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});