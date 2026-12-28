# To-do list avec localStorage

Ce document décrit le **plan de construction par petites étapes** d'une to-do list qui mémorise ses données dans `localStorage`.

> **Règle d'or :** une étape = un test. Ne passez à l'étape suivante que si la précédente est validée.

---

## Notions de base

| Notion | Explication simple |
|--------|--------------------|
| **DOM** | Représentation de la page HTML que JavaScript peut lire et modifier. |
| **Événement** | Action utilisateur (clic, frappe au clavier, chargement) à laquelle le code peut réagir. |
| **localStorage** | Espace de stockage du navigateur, lié à l'adresse du site. Les données survivent à la fermeture de l'onglet. |
| **Clé / Valeur** | `localStorage` fonctionne comme un dictionnaire : on stocke une donnée sous un nom (clé) pour la retrouver plus tard. |
| **JSON** | Format texte pour représenter des listes ou objets. Nécessaire car `localStorage` ne stocke que des chaînes de caractères. |

---

## Plan par étapes

### Étape 1 — Créer le squelette HTML

**Notion :** structure d'une page web (conteneur, champ de saisie, bouton, liste vide).

**Objectif :** préparer un fichier HTML contenant :
- un `<input>` pour écrire une nouvelle tâche,
- un bouton « Ajouter »,
- une liste vide (`<ul>`) qui accueillera les tâches,
- éventuellement un emplacement pour un message d'information.

**Comment tester :**
- Ouvrir la page dans le navigateur.
- Vérifier que le champ, le bouton et la liste sont bien visibles à l'écran.

### Étape 2 — Relier le bouton « Ajouter » à une action

**Notion :** sélection d'éléments dans le DOM et écoute d'un événement de clic.

**Objectif :** repérer le bouton et le champ dans la page, puis attacher une réaction au clic sur le bouton.

**Comment tester :**
- Cliquer sur « Ajouter » sans rien écrire.
- Vérifier dans la console du navigateur qu'une réaction a lieu (ou confirmer qu'aucun comportement inattendu ne se produit). À ce stade, il n'y a pas encore d'ajout visuel, on valide juste que le clic est détecté.

### Étape 3 — Ajouter une tâche visuellement

**Notion :** création d'un élément HTML (`<li>`) et insertion dans la liste.

**Objectif :**
- Lire ce qui est écrit dans le champ.
- Si ce n'est pas vide, fabriquer une ligne de liste (`<li>`) contenant le texte de la tâche.
- Ajouter cette ligne à la liste (`<ul>`).
- Vider le champ après l'ajout.

**Comment tester :**
- Écrire « Acheter du pain » dans le champ.
- Cliquer sur « Ajouter ».
- Vérifier qu'une nouvelle ligne apparaît dans la liste avec ce texte.
- Vérifier que le champ redevient vide.

### Étape 4 — Supprimer une tâche

**Notion :** suppression d'un élément du DOM, événement sur un élément dynamique.

**Objectif :**
- Ajouter à chaque tâche un bouton ou une icône « Supprimer ».
- Quand on clique dessus, retirer la ligne correspondante de la liste.

**Comment tester :**
- Ajouter deux ou trois tâches.
- Cliquer sur « Supprimer » sous la deuxième tâche.
- Vérifier que seule cette ligne disparaît et que les autres restent.

### Étape 5 — Marquer une tâche comme terminée

**Notion :** modification d'une classe CSS ou d'un attribut pour changer l'apparence (barré, grisé, coche…).

**Objectif :**
- Ajouter une case à cocher (`<input type="checkbox">`) devant chaque tâche.
- Quand la case est cochée, appliquer un style visuel de « terminée » (par exemple texte barré).

**Comment tester :**
- Ajouter une tâche.
- Cocher sa case.
- Vérifier que le texte change d'apparence (barré ou grisé).
- Décocher : vérifier que l'apparence redevient normale.

### Étape 6 — Découvrir localStorage avec une donnée simple

**Notion :** API `window.localStorage`, méthodes `setItem` et `getItem`, stockage uniquement sous forme de texte.

**Objectif :** faire un petit test isolé : enregistrer une phrase sous une clé et la relire. Rafraîchir la page : vérifier que la phrase est toujours là.

**Comment tester :**
- Ouvrir la console du navigateur.
- Tenter d'écrire et relire une valeur.
- Vérifier dans l'onglet « Application » > « Local Storage » du navigateur que la clé apparaît.

### Étape 7 — Comprendre la sérialisation JSON

**Notion :** `localStorage` ne peut stocker que des chaînes. Pour sauvegarder une liste de tâches, il faut transformer le tableau en texte (`JSON.stringify`) et, à la lecture, retransformer ce texte en tableau (`JSON.parse`).

**Objectif :** créer un tableau fictif de tâches, le convertir en chaîne, le stocker, le relire et le reconvertir en tableau. Vérifier qu'on récupère bien les mêmes données.

**Comment tester :**
- Dans la console, stocker un tableau d'objets, rafraîchir, relire, et confirmer que le tableau est intact.

### Étape 8 — Sauvegarder les tâches dans localStorage à chaque modification

**Notion :** persistance automatique. À chaque ajout, suppression ou changement de statut, on réécrit toute la liste dans `localStorage`.

**Objectif :** quand une tâche est ajoutée, supprimée ou cochée/décochée, mettre à jour la valeur stockée sous une clé dédiée (par exemple `"taches"`).

**Comment tester :**
- Ajouter une tâche.
- Fermer l'onglet ou rafraîchir la page.
- Vérifier que la tâche est toujours présente dans la liste après rechargement.
- Ouvrir l'onglet « Application » du navigateur pour voir la clé et sa valeur.

### Étape 9 — Charger les tâches au démarrage

**Notion :** initialisation de la page à partir des données enregistrées.

**Objectif :** quand la page se charge, lire `localStorage`. S'il y a des tâches enregistrées, les afficher dans la liste. S'il n'y en a pas (première visite), afficher une liste vide.

**Comment tester :**
- Ouvrir une fenêtre de navigation privée (pour partir de zéro) : la liste doit être vide.
- Ajouter des tâches, recharger : elles doivent réapparaître.
- Vider `localStorage` depuis les outils de développement, recharger : la liste redevient vide.

### Étape 10 — Gérer les cas limites et nettoyer

**Notion :** robustesse (éviter les entrées vides, gérer les doublons si souhaité, éviter les erreurs si `localStorage` est indisponible).

**Objectif :**
- Empêcher d'ajouter une tâche si le champ est vide (afficher un message ou ne rien faire).
- Optionnel : interdire d'ajouter deux fois exactement la même tâche.
- Prévoir un bouton « Tout supprimer » qui vide la liste à l'écran et dans `localStorage`.

**Comment tester :**
- Cliquer sur « Ajouter » avec un champ vide : rien ne doit se passer.
- Ajouter la même tâche deux fois : vérifier le comportement choisi (accepter ou refuser le doublon).
- Cliquer sur « Tout supprimer » : la liste se vide et, après rechargement, reste vide.

### Étape 11 — Test complet final

**Notion :** validation utilisateur du flux entier.

**Comment tester :**
1. Ouvrir la page (liste vide ou restaurée depuis une session précédente).
2. Ajouter plusieurs tâches.
3. Cocher certaines, en supprimer d'autres.
4. Fermer l'onglet / rafraîchir.
5. Vérifier que l'état exact est retrouvé (quelles tâches restent, lesquelles sont cochées).
6. Vider la liste, rafraîchir : elle reste vide.

---

## Comment procéder concrètement

1. Réalisez **une étape à la fois**.
2. Testez immédiatement après chaque étape avant de passer à la suivante.
3. Utilisez les **outils de développement du navigateur** (F12 > onglets *Console*, *Elements*, *Application / Storage*) pour voir ce qui se passe dans le DOM et dans `localStorage`.

Une fois toutes les étapes validées, vous aurez une to-do list fonctionnelle qui conserve ses données même après fermeture du navigateur.