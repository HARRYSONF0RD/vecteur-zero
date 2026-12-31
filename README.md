# Vecteur Zéro

Jeu de combat spatial en 3D, en français, jouable dans le navigateur au doigt, au clavier ou à la manette.

**Jouer : https://harrysonf0rd.github.io/vecteur-zero/**

- 14 missions en 4 chapitres, plus un mode survie
- L'Obstiné, un vaisseau mère à piloter, avec ses tourelles à prendre une par une et son hangar
- Une planète sous les combats : on peut y plonger en pleine mission et attaquer sept types de lieux
- Un atelier pour améliorer ses vaisseaux avec les crédits gagnés

## Sur téléphone

Appuie sur **Plein écran** et tiens le téléphone en paysage. Sur iPhone, où le plein écran peut être bloqué : Partager, puis « Sur l'écran d'accueil », et lance le jeu depuis l'icône.

## Commandes

| Action | Tactile | Manette |
| --- | --- | --- |
| Diriger | Glisser à gauche de l'écran | Stick gauche |
| Tirer | Tir | RT ou A |
| Turbo | Turbo | LT |
| Missile | Missile | B |
| Tourelle, ou rentrer à bord | Barre du bas | X |
| Sortir en chasseur | Chasseur | Y |
| Pause | Bouton pause | Start |

Au clavier : ZQSD, WASD ou les flèches pour diriger, Espace pour tirer, Maj pour le turbo, E pour un missile, V pour changer de vue, F pour le plein écran, Échap pour la pause. Dans les batailles : C pour prendre une tourelle, B et N pour en changer, H pour sortir en chasseur, P pour le pilote automatique, R pour lancer l'escadrille.

## Fichiers

Pas d'installation ni de compilation : ouvre `index.html` depuis un serveur web. `jeu.js` contient les missions et les règles, `planete.js` le sol, `vaisseaux.js` et `capitaux.js` les modèles, `son.js` la musique et les bruitages.

[three.js](https://threejs.org) r128 (licence MIT) et les polices Saira (licence OFL) sont inclus dans `lib/`.
