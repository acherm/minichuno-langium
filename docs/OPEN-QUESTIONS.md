# Questions apparues en route

1. Le langage permet de configurer quatre aspects du jeu : le paquet de cartes, les effets des cartes, la condition de victoire et les conséquences d'un échec. Les autres règles sont définies dans le moteur, notamment la gestion des échecs, la nulle après 300 tours et la remise en jeu de deux pièces par le +2. Cette restriction permet de conserver un langage dont la définition tient sur une page, mais limite chaque programme à un seul jeu. Aucun exemple ne couvre donc la catégorie « famille ». Une extension possible serait d'introduire des paramètres (`param fours : 0..8`) et des presets (`preset Tame { fours = 0 }`).

2. Le programme décrit explicitement la composition du paquet et associe un effet à chaque carte. La sémantique des opérations telles que `drop` et `check ends series` est définie dans le moteur.

3. L'utilisation de `move 4` permet potentiellement de gagner dès la première carte jouée. Cela ne rend pas le jeu invalide, d'autant que la vidéo de référence comporte elle-même des cartes 4. Un avertissement semble donc préférable à une interdiction. La grammaire ne prévoit actuellement aucune distinction à ce sujet.

4. Deux cartes portant des noms différents (`Charge` et `Gallop`) mais ayant le même effet sont fonctionnellement équivalentes.

5. La déclaration `check` est sans objet lorsque la condition de victoire est `win by capture`. Cette déclaration est facultative et absente de l'exemple 03, mais la grammaire autorise leur combinaison.

6. Le langage ne permet pas actuellement de représenter les mains de cartes, les effets composés, la remise en jeu d'un nombre variable de pièces, les parties à plus de deux joueurs ou la définition de plusieurs jeux dans un même programme.

7. Ludii sert uniquement de référence pour `example_02_chess`. Les autres exemples reposent sur un moteur de Chess-Uno développé séparément et absent du dépôt.

8. La grammaire accepte certaines déclarations considérées comme invalides : `move 0`, `0 x Carte` et les déclarations de cartes portant le même nom (voir `examples/flagged/`). Un validateur complémentaire serait nécessaire pour contrôler ces contraintes.
