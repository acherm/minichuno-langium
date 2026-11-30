# Questions apparues en route

1. **Quatre points de variation, pas plus.** Le paquet, l'effet des cartes, la façon de gagner,
   l'effet d'un échec. Tout le reste (les échecs, la nulle après 300 tours, le +2 qui remet deux
   pièces) est fixé dans le moteur. C'est un choix : le langage reste lisible en une page.
   Le prix : **un programme décrit un seul jeu**. La catégorie « famille » (un programme, plusieurs
   jeux, avec des presets) n'a donc aucun exemple. La suite naturelle est d'ajouter des paramètres
   (`param fours : 0..8`) et des presets qui leur donnent une valeur (`preset Tame { fours = 0 }`).
2. **Ce que le programme écrit, ce qu'il nomme.** Il écrit le paquet et choisit un effet par carte.
   `drop` et `check ends series` sont des noms : leur sens est dans le moteur.
3. **`move 4` : faut-il l'interdire ?** La première carte peut alors gagner la partie. Mais le
   programme reste jouable, et la vidéo elle-même a des cartes 4 : plutôt un avertissement qu'une
   erreur. La grammaire ne dit ni l'un ni l'autre.
4. **Deux cartes de même effet** (`Charge` et `Gallop`) : deux cartes, ou une seule sous deux noms ?
   Pour le jeu, c'est la même carte.
5. **`check` sous `win by capture`** n'a pas de sens : il n'y a plus d'échec. La ligne est
   facultative et l'exemple 03 ne l'écrit pas. Rien ne l'interdit.
6. **Ce qui ne s'écrit pas** : les mains de cartes, un effet composé, un nombre de pièces remises
   autre que deux, plus de deux joueurs, plusieurs jeux dans un programme.

7. **Ludii** n'est une référence que pour `example_02_chess`. Pour le reste, la vérité terrain est
   un moteur de Chess-Uno écrit à part, qui n'est pas dans ce dépôt.
8. **Ce que la grammaire accepte à tort** : `move 0`, `0 x Carte`, deux cartes de même nom
   (`examples/flagged/`). Une grammaire ne peut pas tout dire : il faudra un validateur.
9. **Le tutoriel `docs/SYNTAX.md` a été testé avec un LLM** (résultat à la fin du tutoriel), pas
   avec un autre groupe.
