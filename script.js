
// ======================================
// 1. CHANGER LE TEXTE DE BIENVENUE
// ======================================

function changerTexte() {
    const message = document.getElementById("message");

    if (message.innerText === "Bienvenue") {
        message.innerText = "Bienvenue sur notre site !";
    } else {
        message.innerText = "Bienvenue";
    }
}


// ======================================
// 2. AFFICHER ET MASQUER LE MENU
// ======================================

function toggleMenu() {
    const menu = document.getElementById("menu");

    if (menu.style.display === "none") {
        menu.style.display = "block";
    } else {
        menu.style.display = "none";
    }
}

// Fermer le menu après avoir cliqué sur un lien
document.querySelectorAll("#menu a").forEach(lien => {
    lien.addEventListener("click", function () {
        document.getElementById("menu").style.display = "none";
    });
});


// ======================================
// 3. VALIDATION DU FORMULAIRE
// ======================================

function validerFormulaire() {
    const nom = document.getElementById("nomChamp").value.trim();
    const email = document.getElementById("emailChamp").value.trim();
    const messageErreur = document.getElementById("messageErreur");

    messageErreur.style.color = "red";

    if (nom === "" || email === "") {
        messageErreur.innerText =
            "Merci de remplir le nom et l'e-mail.";
        return false;
    }

    // Vérification du format de l'e-mail
    const expressionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expressionEmail.test(email)) {
        messageErreur.innerText =
            "Veuillez entrer une adresse e-mail valide.";
        return false;
    }

    messageErreur.style.color = "green";
    messageErreur.innerText =
        "Merci " + nom + ", formulaire valide !";

    return false;
}


// ======================================
// 4. AGRANDIR ET RÉDUIRE LES IMAGES
// ======================================

// Création de la fenêtre d'agrandissement
const visionneuse = document.createElement("div");

visionneuse.id = "visionneuse";

visionneuse.innerHTML = `
    <span id="fermerImage">&times;</span>
    <img id="imageAgrandie" src="" alt="Image agrandie">
    <p id="legendeImage"></p>
`;

document.body.appendChild(visionneuse);

// Style de la visionneuse
visionneuse.style.cssText = `
    display: none;
    position: fixed;
    z-index: 1000;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.9);
    justify-content: center;
    align-items: center;
    flex-direction: column;
    padding: 20px;
    box-sizing: border-box;
`;

// Style de l'image agrandie
const imageAgrandie = document.getElementById("imageAgrandie");

imageAgrandie.style.cssText = `
    max-width: 90%;
    max-height: 80%;
    object-fit: contain;
    border-radius: 10px;
`;

// Style du bouton fermer
const fermerImage = document.getElementById("fermerImage");

fermerImage.style.cssText = `
    position: absolute;
    top: 20px;
    right: 35px;
    color: white;
    font-size: 45px;
    cursor: pointer;
`;

// Cliquer sur une image pour l'agrandir
document.querySelectorAll(".galerie img").forEach(image => {

    image.style.cursor = "zoom-in";

    image.addEventListener("click", function () {

        imageAgrandie.src = this.src;
        imageAgrandie.alt = this.alt;

        document.getElementById("legendeImage").innerText =
            this.alt;

        visionneuse.style.display = "flex";
    });

});

// Fermer avec la croix
fermerImage.addEventListener("click", function () {
    visionneuse.style.display = "none";
});

// Fermer en cliquant à côté de l'image
visionneuse.addEventListener("click", function (event) {
    if (event.target === visionneuse) {
        visionneuse.style.display = "none";
    }
});

// Fermer avec la touche Échap
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        visionneuse.style.display = "none";
    }
});


// ======================================
// 5. EFFET SUR LES CARTES DE SERVICES
// ======================================

document.querySelectorAll(".carte").forEach(carte => {

    carte.addEventListener("mouseenter", function () {
        this.style.transform = "translateY(-5px)";
        this.style.transition = "0.3s";
    });

    carte.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0)";
    });

});


// ======================================
// 6. DÉFILEMENT FLUIDE
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(lien => {

    lien.addEventListener("click", function (event) {

        const destination = document.querySelector(
            this.getAttribute("href")
        );

        if (destination) {
            event.preventDefault();

            destination.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ======================================
// 7. MESSAGE DE BIENVENUE AU CHARGEMENT
// ======================================

console.log("Bienvenue sur le site de l'Agence de voyages !");
console.log("JavaScript chargé avec succès.");

