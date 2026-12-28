// Étape 2 — Relier le bouton « Ajouter » à une action
// Étape 3 — Ajouter une tâche visuellement
// Étape 4 — Supprimer une tâche
// Étape 5 — Marquer une tâche comme terminée
// Nouvelle fonctionnalité — Modifier une tâche (double-clic ou bouton « Modifier »)

// Sélection des éléments du DOM
const form = document.getElementById('form-todo');
const inputTache = document.getElementById('input-tache');
const listeTaches = document.getElementById('liste-taches');

// Fonction pour créer un bouton « Supprimer » associé à une tâche
function creerBoutonSupprimer(li) {
  const btn = document.createElement('button');
  btn.textContent = 'Supprimer';
  btn.type = 'button'; // important : ne pas soumettre le formulaire
  btn.className = 'btn-supprimer';

  btn.addEventListener('click', function () {
    // Étape 4 : retirer la ligne correspondante de la liste
    li.remove();
  });

  return btn;
}

// Passe le texte d'une tâche en mode édition (remplace le span par un input)
function activerEdition(spanTexte) {
  const texteActuel = spanTexte.textContent;

  const input = document.createElement('input');
  input.type = 'text';
  input.value = texteActuel;
  input.className = 'input-edition';
  input.style.flex = '1';

  // Remplacer le span par l'input
  spanTexte.parentNode.replaceChild(input, spanTexte);
  input.focus();

  // Fonction pour valider la modification
  function validerModification() {
    const nouveauTexte = input.value.trim();

    // Recréer le span avec le nouveau texte (ou garder l'ancien si vide)
    const nouveauSpan = document.createElement('span');
    nouveauSpan.textContent = nouveauTexte === '' ? texteActuel : nouveauTexte;

    // Rétablir les événements de double-clic sur le nouveau span
    nouveauSpan.addEventListener('dblclick', function () {
      activerEdition(nouveauSpan);
    });

    input.parentNode.replaceChild(nouveauSpan, input);

    if (nouveauTexte !== '') {
      console.log('Tâche modifiée :', nouveauTexte);
    }
  }

  // Valider sur Entrée
  input.addEventListener('keydown', function (evenement) {
    if (evenement.key === 'Enter') {
      validerModification();
    }
  });

  // Valider quand on quitte l'input
  input.addEventListener('blur', validerModification);
}

// Écoute de l'événement de soumission du formulaire
form.addEventListener('submit', function (evenement) {
  evenement.preventDefault();

  const texte = inputTache.value.trim();

  if (texte === '') {
    console.log('Champ vide : aucune action.');
    return;
  }

  // Étape 3 : fabriquer une ligne de liste (<li>) contenant le texte de la tâche
  const li = document.createElement('li');

  // Étape 5 : ajouter une case à cocher devant le texte
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', function () {
    li.classList.toggle('terminee', checkbox.checked);
  });
  li.appendChild(checkbox);

  // Conteneur du texte (pour cibler le style « terminé » uniquement sur le texte)
  const spanTexte = document.createElement('span');
  spanTexte.textContent = texte;
  li.appendChild(spanTexte);

  // Double-clic sur le texte pour le modifier
  spanTexte.addEventListener('dblclick', function () {
    activerEdition(spanTexte);
  });

  // Ajouter le bouton « Supprimer » à cette ligne
  const btnSupprimer = creerBoutonSupprimer(li);
  li.appendChild(btnSupprimer);

  // Insérer la ligne dans la liste (<ul>)
  listeTaches.appendChild(li);

  console.log('Tâche ajoutée :', texte);

  // Nettoyage du champ pour préparer la prochaine saisie
  inputTache.value = '';
  inputTache.focus();
});

// --- Étapes 6 et 7 — Tests à copier-coller dans la console du navigateur ---

// Étape 6 : test simple de localStorage (clé / valeur texte)
// localStorage.setItem('test', 'Bonjour localStorage');
// console.log(localStorage.getItem('test')); // "Bonjour localStorage"
// localStorage.removeItem('test');

// Étape 7 : sérialisation JSON (tableau -> texte -> tableau)
// const taches = [
//   { id: 1, texte: 'Acheter du pain', terminee: false },
//   { id: 2, texte: 'Faire du sport', terminee: true }
// ];
// localStorage.setItem('taches-demo', JSON.stringify(taches));
// const lues = JSON.parse(localStorage.getItem('taches-demo'));
// console.log(lues); // tableau récupéré intact
// localStorage.removeItem('taches-demo');
