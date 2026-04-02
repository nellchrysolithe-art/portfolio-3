/* ===============================
   JavaScript - Niveau débutant
   =============================== */

// Récupération du formulaire
const form = document.getElementById("contactForm");

// Récupération de l'année actuelle
const yearSpan = document.getElementById("year");

// Afficher automatiquement l'année en cours
yearSpan.textContent = new Date().getFullYear();

// Événement lors de l'envoi du formulaire
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Empêche l'envoi réel du formulaire

    // Récupération des champs
    const nom = form.querySelector("input[type='text']").value;
    const email = form.querySelector("input[type='email']").value;
    const message = form.querySelector("textarea").value;

    // Vérification simple
    if (nom === "" || email === "" || message === "") {
        alert("Veuillez remplir tous les champs.");
    } else {
        alert("Message envoyé avec succès !");

        // Réinitialiser le formulaire
        form.reset();
    }
});
