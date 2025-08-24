//      SCRIPT : Mode sombre et clair
const theme = localStorage.getItem("theme");
if (theme === "dark") document.body.classList.add("dark");
const themenav = localStorage.getItem("themenav");
if (themenav === "dark") document.getElementById("navbar").classList.add("dark");

function toggleTheme() {
  document.body.classList.toggle("dark");
  document.getElementById("navbar").classList.toggle("dark");
  const newTheme = document.body.classList.contains("dark") ? "dark" : "light";
  const newThemeNav = document.getElementById("navbar").classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", newTheme);
  localStorage.setItem("themenav", newThemeNav);
}

//SCRIPT : Formaation 
// Gestion du slide 
document.addEventListener("DOMContentLoaded", () => {
  // ======================================================
  // 1. OUVERTURE DES SLIDES AU CLIC SUR UNE "FORMATION-CARD"
  // ======================================================
  document.querySelectorAll(".formation-card").forEach(card => {
    card.addEventListener("click", (e) => {
      // Empêche que le clic soit pris pour un "clic extérieur"
      e.stopPropagation();

      // Récupère l'ID de la slide à ouvrir (ex: "slide-iut")
      const targetId = card.getAttribute("data-target");

      // Ferme toutes les slides avant d'en ouvrir une nouvelle
      document.querySelectorAll(".slide-page").forEach(slide => {
        slide.classList.remove("open");
      });

      // Ouvre uniquement la slide correspondante
      document.getElementById(targetId).classList.add("open");
    });
  });

  // ======================================================
  // 2. FERMETURE DES SLIDES AVEC LE BOUTON "✕"
  // ======================================================
  document.querySelectorAll(".close-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      // Empêche que le clic soit pris pour un "clic extérieur"
      e.stopPropagation();

      // Récupère l'ID de la slide à fermer
      const targetId = btn.getAttribute("data-close");

      // Ferme la slide correspondante
      document.getElementById(targetId).classList.remove("open");
    });
  });

  // ======================================================
  // 3. FERMETURE AUTOMATIQUE SI CLIC EN DEHORS DE LA SLIDE
  // ======================================================
  document.addEventListener("click", (e) => {
    // Vérifie s'il y a une slide actuellement ouverte
    const openSlide = document.querySelector(".slide-page.open");

    // Si une slide est ouverte ET que le clic ne s'est pas fait à l'intérieur de cette slide
    if (openSlide && !openSlide.contains(e.target)) {
      // Alors on ferme la slide
      openSlide.classList.remove("open");
    }
  });
});

//    SCRIPT : expérience 
const btnTech = document.getElementById('btn-tech');
const btnHuman = document.getElementById('btn-human');
const btnLang = document.getElementById('btn-lang');
const techContent = document.getElementById('tech');
const humanContent = document.getElementById('human');
const langContent = document.getElementById('lang');
const techBlocks = document.querySelectorAll('.tech-block');
const techText = document.getElementById('tech-text');

// Affichage des sections selon bouton
btnTech.addEventListener('click', () => {
  techContent.classList.add('active');
  humanContent.classList.remove('active');
  langContent.classList.remove('active');
});
btnHuman.addEventListener('click', () => {
  humanContent.classList.add('active');
  techContent.classList.remove('active');
  langContent.classList.remove('active');
  techText.innerText = ''; // Reset texte technique
});
btnLang.addEventListener('click', () => {
  langContent.classList.add('active');
  techContent.classList.remove('active');
  humanContent.classList.remove('active');
  techText.innerText = ''; // Reset texte technique
});
// Interaction blocs techniques
techBlocks.forEach(block => {
  block.addEventListener('click', () => {
    techText.innerHTML = block.getAttribute('data-text');
  });
});
//    SCRIPT : Projet
function Accueil() {
  window.location.href = 'index.html#projets';
}
// Portfolio 
function Avaya() {
  window.location.href = 'Avaya.html';
}
// Projet integratif
function Web() {
  window.location.href = 'integratif.html'
}
// Pentest
function Pentest() {
  window.location.href = 'pentest.html'
}
// Application SAE34
function Nexus() {
  window.location.href = 'nexus.html'
}

//    SCRIPT : Divers 
// Boutons
const btnLivre = document.getElementById('btn-livre');
const btnHB = document.getElementById('btn-hb');
const btnCuisine = document.getElementById('btn-cuisine');

// Contenu
const livreContent = document.getElementById('livre');
const hbContent = document.getElementById('hb');
const cuisineContent = document.getElementById('cuisine');

// Blocs livre
const livreBlocks = document.querySelectorAll('.divers-block');
const livreText = document.getElementById('livre-text');

// Affichage des sections selon bouton
btnLivre.addEventListener('click', () => {
  livreContent.classList.add('active');
  hbContent.classList.remove('active');
  cuisineContent.classList.remove('active');
});

btnHB.addEventListener('click', () => {
  hbContent.classList.add('active');
  livreContent.classList.remove('active');
  cuisineContent.classList.remove('active');
  livreText.innerText = '';
});

btnCuisine.addEventListener('click', () => {
  cuisineContent.classList.add('active');
  livreContent.classList.remove('active');
  hbContent.classList.remove('active');
  livreText.innerText = '';
});

// Interaction blocs Livre
livreBlocks.forEach(block => {
  block.addEventListener('click', () => {
    livreText.innerHTML = block.getAttribute('data-text');
  });
});

//BACK TO TOP
document.addEventListener("DOMContentLoaded", () => {
  const backToTopBtn = document.getElementById("backToTop");

  // Afficher / cacher le bouton selon le scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) { // seuil : 200px de défilement
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  // Action du bouton : retour en haut smooth
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" // défilement fluide
    });
  });
});