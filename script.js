document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");
    const body = document.body;

    menuToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        navbar.classList.toggle("active");
        menuToggle.classList.toggle("active");
        body.classList.toggle("menu-open");
    });

    // Ferme le menu en cliquant ailleurs
    document.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuToggle.classList.remove("active");
        body.classList.remove("menu-open");
    });

    // Empêche la fermeture quand on clique dans le menu
    navbar.addEventListener("click", function (e) {
        e.stopPropagation();
    });
});