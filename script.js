// Étape 2 — Relier le bouton « Ajouter » à une action
// Étape 3 — Ajouter une tâche visuellement
// Étape 4 — Supprimer une tâche
// Étape 5 — Marquer une tâche comme terminée
// Nouvelle fonctionnalité — Modifier une tâche (double-clic)
// Étape 8 — Sauvegarder dans localStorage à chaque modification
// Étape 9 — Charger les tâches au démarrage

const STORAGE_KEY = 'taches_liste';

// Sélection des éléments du DOM
const form = document.getElementById('form-todo');
const inputTache = document.getElementById('input-tache');
const listeTaches = document.getElementById('liste-taches');
const messageErreur = document.getElementById('message-erreur');
const btnToutSupprimer = document.getElementById('btn-tout-supprimer');

// Fonction pour afficher/masquer un message d'erreur temporaire
// (le minuteur est mémorisé pour qu'un ancien message n'efface pas le nouveau)
let minuteur;

function afficherErreur(texte) {
  clearTimeout(minuteur);
  messageErreur.textContent = texte;
  messageErreur.classList.add('visible');

  minuteur = setTimeout(function () {
    messageErreur.classList.remove('visible');
    messageErreur.textContent = '';
  }, 3000);
}

// Fonction pour créer un bouton « Supprimer » associé à une tâche
function creerBoutonSupprimer(li) {
  const btn = document.createElement('button');
  btn.textContent = 'Supprimer';
  btn.type = 'button'; // important : ne pas soumettre le formulaire
  btn.className = 'btn-supprimer';

  btn.addEventListener('click', function () {
    li.remove();
    sauvegarder(); // Étape 8 : sauvegarder après suppression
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

  // Remplacer le span par l'input
  spanTexte.parentNode.replaceChild(input, spanTexte);
  input.focus();

  // Évite de valider deux fois (Entrée puis blur)
  let termine = false;

  // Fonction pour valider la modification
  function validerModification() {
    if (termine) return;
    termine = true;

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
    sauvegarder(); // Étape 8 : sauvegarder après modification
  }

  // Entrée : valider. Échap : annuler (on remet l'ancien texte puis on valide)
  input.addEventListener('keydown', function (evenement) {
    if (evenement.key === 'Enter') {
      validerModification();
    }
    if (evenement.key === 'Escape') {
      input.value = texteActuel;
      validerModification();
    }
  });

  // Valider quand on quitte l'input
  input.addEventListener('blur', validerModification);
}

// Crée un élément <li> complet pour une tâche
function creerElementTache(texte, terminee) {
  const li = document.createElement('li');
  if (terminee) {
    li.classList.add('terminee');
  }

  // Case à cocher (étape 5)
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = terminee;
  checkbox.addEventListener('change', function () {
    li.classList.toggle('terminee', checkbox.checked);
    sauvegarder(); // Étape 8 : sauvegarder après changement de statut
  });
  li.appendChild(checkbox);

  // Texte de la tâche (modifiable en double-clic)
  const spanTexte = document.createElement('span');
  spanTexte.textContent = texte;
  li.appendChild(spanTexte);

  // Double-clic sur le texte pour le modifier
  spanTexte.addEventListener('dblclick', function () {
    activerEdition(spanTexte);
  });

  // Bouton « Supprimer » (étape 4)
  const btnSupprimer = creerBoutonSupprimer(li);
  li.appendChild(btnSupprimer);

  return li;
}

// Étape 8 : sauvegarder toutes les tâches dans localStorage
function sauvegarder() {
  const taches = [];

  // Parcourir chaque <li> de la liste
  listeTaches.querySelectorAll('li').forEach(function (li) {
    const span = li.querySelector('span');
    const checkbox = li.querySelector('input[type="checkbox"]');

    taches.push({
      texte: span ? span.textContent : '',
      terminee: checkbox ? checkbox.checked : false
    });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(taches));
}

// Étape 9 : charger les tâches depuis localStorage au démarrage
function chargerTaches() {
  const donnees = localStorage.getItem(STORAGE_KEY);

  if (!donnees) {
    return; // aucune donnée enregistrée
  }

  try {
    const taches = JSON.parse(donnees);

    taches.forEach(function (tache) {
      const li = creerElementTache(tache.texte, tache.terminee);
      listeTaches.appendChild(li);
    });
  } catch (e) {
    console.error('Erreur lors de la lecture de localStorage :', e);
  }
}

// Étape 10 : supprimer toutes les tâches (écran + localStorage)
function toutSupprimer() {
  listeTaches.innerHTML = '';
  sauvegarder();
  console.log('Toutes les tâches ont été supprimées.');
}

// Écoute de l'événement de soumission du formulaire
form.addEventListener('submit', function (evenement) {
  evenement.preventDefault();

  const texte = inputTache.value.trim();

  // Étape 10 : champ vide — afficher une erreur visuelle
  if (texte === '') {
    afficherErreur('Veuillez écrire une tâche avant d’ajouter.');
    inputTache.focus();
    return;
  }

  // Étape 10 : interdire les doublons (optionnel — commentez le bloc suivant pour autoriser)
  const dejaPresent = Array.from(listeTaches.querySelectorAll('li span')).some(function (span) {
    return span.textContent.toLowerCase() === texte.toLowerCase();
  });
  if (dejaPresent) {
    afficherErreur('Cette tâche existe déjà.');
    inputTache.focus();
    return;
  }

  // Étape 3 : fabriquer une ligne de liste (<li>) contenant le texte de la tâche
  const li = creerElementTache(texte, false);

  // Insérer la ligne dans la liste (<ul>)
  listeTaches.appendChild(li);

  console.log('Tâche ajoutée :', texte);

  // Étape 8 : sauvegarder après ajout
  sauvegarder();

  // Nettoyage du champ pour préparer la prochaine saisie
  inputTache.value = '';
  inputTache.focus();
});

// Étape 10 : clic sur « Tout supprimer » (avec confirmation)
btnToutSupprimer.addEventListener('click', function () {
  if (listeTaches.children.length === 0) {
    afficherErreur('La liste est déjà vide.');
    return;
  }
  if (!confirm('Supprimer toutes les tâches ?')) return;
  toutSupprimer();
});

// Étape 9 : charger les tâches enregistrées quand la page se charge
document.addEventListener('DOMContentLoaded', function () {
  chargerTaches();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js');
  });
}
