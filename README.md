# Morpion (Tic-Tac-Toe)

Jeu de Morpion moderne, élégant et entièrement fonctionnel développé en HTML5, CSS3 et JavaScript vanilla.

## Fonctionnalités

### Modes de jeu
- **Joueur vs Joueur** : deux joueurs sur le même appareil
- **Joueur vs Ordinateur** avec 3 niveaux de difficulté :
  - **Facile** : l'ordinateur joue aléatoirement
  - **Moyen** : l'IA bloque les menaces et cherche à gagner, avec une part d'aléatoire
  - **Difficile** : algorithme Minimax avec alpha-beta pruning — l'IA est invaincue

### Gameplay
- Détection automatique des victoires (horizontale, verticale, diagonale)
- Mise en évidence animée de la combinaison gagnante
- Animation fluide lors du placement des symboles
- Compteur de victoires (X, O) et de matchs nuls
- Choix du symbole (X ou O) en mode PvE
- Changement de mode de jeu sans recharger la page

### Design
- Interface sombre et minimaliste
- Palette de couleurs harmonieuse (bleu pour X, rose pour O, or pour les nuls)
- Typographie moderne et hiérarchie visuelle claire
- Animations subtiles et fluides
- Entièrement responsive (desktop, tablette, smartphone)
- Accessibilité : focus visible, rôles ARIA, préférence de réduction de mouvement

## Démarrage

Ouvrez simplement `index.html` dans un navigateur moderne. Aucune installation ni dépendance externe requise.

## Architecture

```
├── index.html   # Structure de l'application
├── style.css    # Styles, animations et responsive design
├── script.js    # Logique complète du jeu
└── README.md    # Documentation
```

## Technologies

- **HTML5** : structure sémantique avec rôles ARIA
- **CSS3** : variables CSS, Grid, Flexbox, animations keyframes, gradients
- **JavaScript ES6+** : IIFE, arrow functions, destructuring, Minimax algorithm

## L'IA — Algorithme Minimax

Le niveau difficile implémente l'algorithme Minimax avec alpha-beta pruning :

1. **Minimax** explore tous les coups possibles de manière récursive
2. **Alpha-beta pruning** élimine les branches inutiles pour optimiser les performances
3. Le score est pondéré par la profondeur pour favoriser les victoires rapides et retarder les défaites
4. Résultat : l'IA joue de manière optimale et ne peut jamais perdre

## Licence

Ce projet est fourni tel quel, à des fins éducatives et personnelles.
