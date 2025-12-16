# Chunky Monkey Algorithm

## Description du projet

**Chunky Monkey** est un mini-projet d’algorithmique développé en JavaScript.
Il a pour objectif de découper un tableau en plusieurs sous-tableaux de taille fixe à l’aide d’une fonction dédiée.

Ce projet constitue un excellent exercice pour comprendre la manipulation des tableaux, les boucles et la gestion des cas limites en JavaScript.


---

## Objectifs du projet

Ce projet permet de développer les compétences suivantes :

- Manipulation avancée des tableaux
- Découpage de données en sous-ensembles
- Écriture de fonctions pures et réutilisables
- Gestion des cas où le tableau ne se divise pas exactement
- Lecture et compréhension de spécifications fonctionnelles
- Vérification des résultats via des tests simples


---


## Fonctionnement du programme

1. La fonction `chunkArrayInGroups(array, size)` :
- prend un tableau en premier argument ;
- prend un nombre représentant la taille des groupes en second argument ;
- découpe le tableau initial en sous-tableaux de longueur `size`.

2. Si le nombre total d’éléments n’est pas divisible par size, le dernier groupe contient les éléments restants.

3. La fonction retourne un tableau à deux dimensions contenant l’ensemble des groupes.

---

## Signature de la fonction

```text

chunkArrayInGroups(array, size)

```

### Paramètres

- `array` (Array) : tableau contenant les éléments à regrouper
- `size` (Number) : nombre d’éléments par groupe

### Valeur de retour

- (Array<Array>) : tableau de sous-tableaux


---

## Aperçu du résultat

Voici un aperçu du résultat visible dans la console :
![Aperçu du projet](demo.PNG)

---

## Compétences développées
  
- Manipulation de tableaux
- Utilisation de boucles (`for`, `while`)
- Découpage logique de données
- Gestion des cas limites
- Écriture de fonctions claires et maintenables
- Raisonnement algorithmique

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/chunky-monkey-algorithm.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js

---









