// Anime le panneau de contact au chargement de la page
function animateContactPanel() {
    const panel = document.querySelector(".contact-panel");

    if (panel) {
        panel.classList.add("panel-visible");
    }
}

// Anime légèrement chaque réseau social au survol
function addSocialAnimation() {
    const socialLinks = document.querySelectorAll(".social-links a");

    socialLinks.forEach((link) => {
        link.addEventListener("mouseenter", () => {
            link.classList.add("social-active");
        });

        link.addEventListener("mouseleave", () => {
            link.classList.remove("social-active");
        });
    });
}

// Exécute les deux fonctions quand la page est prête
animateContactPanel();
addSocialAnimation();
