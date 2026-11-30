# Questions apparues en route

1. Le langage permet de configurer quatre aspects du jeu : le paquet de cartes, les effets des cartes, la condition de victoire et les conséquences d'un échec. Les autres règles sont définies dans le moteur, notamment la gestion des échecs, la nulle après 300 tours et la remise en jeu de deux pièces par le +2. Cette restriction permet de conserver un langage dont la définition tient sur une page.

2. Le programme décrit explicitement la composition du paquet et associe un effet à chaque carte. La sémantique des opérations telles que `drop` et `check ends series` est définie dans le moteur.

3. L'utilisation de `move 4` permet potentiellement de gagner dès la première carte jouée. Cela ne rend pas le jeu invalide, d'autant que la vidéo de référence comporte elle-même des cartes 4. Un avertissement semble donc préférable à une interdiction. La grammaire ne prévoit actuellement aucune distinction à ce sujet.

4. Deux cartes portant des noms différents (`Charge` et `Gallop`) mais ayant le même effet sont fonctionnellement équivalentes.

5. La déclaration `check` est sans objet lorsque la condition de victoire est `win by capture`. Cette déclaration est facultative et absente de l'exemple 03, mais la grammaire autorise leur combinaison.

6. Le langage ne permet pas actuellement de représenter les mains de cartes, les effets composés, la remise en jeu d'un nombre variable de pièces ou les parties à plus de deux joueurs.

7. Ludii sert uniquement de référence pour `example_02_chess`. Les autres exemples reposent sur un moteur de Chess-Uno développé séparément et absent du dépôt.

8. La grammaire accepte certaines déclarations considérées comme invalides : `move 0`, `0 x Carte` et les déclarations de cartes portant le même nom (voir `examples/flagged/`). Un validateur complémentaire serait nécessaire pour contrôler ces contraintes.

9. Dans la première version de la grammaire, tout était fixé à l'écriture du programme : un programme décrivait un seul jeu. Les paramètres (`param fours : 0..8 = 8`) laissent maintenant un nombre ouvert jusqu'au lancement d'une partie, et `example_08_open` décrit 27 jeux. Seuls les nombres peuvent rester ouverts. La condition de victoire ne le peut pas : `example_01_video` et `example_03_king_capture` restent deux fichiers presque identiques. Il faudrait un second type de paramètre, à valeurs énumérées (`checkmate` ou `capture`).

10. `0 x Carte` est une erreur attendue quand le zéro est écrit (voir le point 8). Avec un paramètre, `fours x Four` et `fours = 0` est au contraire un jeu légitime : la carte est absente du paquet. La même quantité est donc refusée ou admise selon qu'elle est fixée ou ouverte.

11. Un paramètre a une valeur par défaut, donc un programme désigne toujours un jeu, même si personne ne choisit. On pourrait aussi vouloir nommer d'autres choix de valeurs (« Tame » : `fours = 0`). Le langage ne le permet pas.

12. Qui ferme un paramètre, et quand ? Ici : au lancement d'une partie, une fois pour toutes. Ce qui change en cours de partie (le nombre de coups du tour, fixé par la carte tirée) n'est pas un paramètre : c'est une règle du jeu.
