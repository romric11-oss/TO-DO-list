// Étape 2 — Relier le bouton « Ajouter » à une action
// Sélection des éléments du DOM
const form = document.getElementById('form-todo');
const inputTache = document.getElementById('input-tache');

// Écoute de l'événement de soumission du formulaire (clic sur "Ajouter" ou touche Entrée)
form.addEventListener('submit', function (evenement) {
  // Empêche le rechargement de la page par défaut du formulaire
  evenement.preventDefault();

  // Lecture de ce qui est écrit dans le champ
  const texte = inputTache.value.trim();

  // Validation : le champ ne doit pas être vide
  if (texte === '') {
    console.log('Champ vide : aucune action.');
    return;
  }

  // À ce stade (étape 2), on valide juste que l'action est détectée
  console.log('Bouton "Ajouter" détecté. Texte saisi :', texte);

  // Nettoyage du champ pour préparer la prochaine saisie
  inputTache.value = '';
  inputTache.focus();
});
