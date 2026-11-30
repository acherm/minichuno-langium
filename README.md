# MiniChuno

Une première grammaire [Langium](https://langium.org/) 4.4 pour les variantes de **Chess-Uno** : des
échecs où chaque tour commence par une carte inspirée par le Uno, avec des effets sur la manière de
jouer un coup aux échecs
([la vidéo](https://x.com/davidllada/status/2124544887743828170)).

```
game BlitzChess

deck {
    12 x Step
    6 x Blitz
    6 x Nap
}

card Step  : move 1
card Blitz : move 2
card Nap   : pass

win by checkmate
check continues series
```

Quatre choses varient d'un jeu à l'autre : le paquet, l'effet de chaque carte (`move n`, `pass`,
`swap`, `drop`), la façon de gagner (`checkmate` ou `capture`), l'effet d'un échec dans une série
(`ends` ou `continues`).

## Organisation du repo

| Sujet | Fichier | À regarder |
|---|---|---|
| **Grammaire** | [`lang/minichuno.langium`](lang/minichuno.langium) (13 règles) | `Game` : la règle d'entrée, et les quatre points de variation dans l'ordre ; `DeckEntry` : une référence croisée `[Card:ID]` ; `Effect` : une alternative ; `Pass` : une action `{infer Pass}` ; `Value` : un nombre écrit (`Constant`) ou laissé ouvert (`ParamRef`) |
| **Exemples** | [`examples/`](examples/) | 8 programmes, un dossier chacun (`program.chuno`, `llmnl.txt`, `ludii.md`, `properties.md`), classés par catégorie dans [`examples/README.md`](examples/README.md). Les sept premiers décrivent un jeu chacun ; le huitième a deux paramètres et en décrit 27 |
| **Couverture** de la grammaire | [`docs/COVERAGE.md`](docs/COVERAGE.md) | règle → programmes, tableau tenu à la main |
| Programmes à rejeter | [`examples/invalid/`](examples/invalid/) | 11 programmes, chacun dit en commentaire pourquoi il est rejeté |
| **Tutoriel** | [`docs/SYNTAX.md`](docs/SYNTAX.md) | le langage en une page |
| **Questions ouvertes** | [`docs/OPEN-QUESTIONS.md`](docs/OPEN-QUESTIONS.md) | ce que la grammaire a révélé : ce qui est écrit dans le programme et ce qui est seulement nommé, ce qui ne s'écrit pas, ce qui manque |

Et aussi [`examples/flagged/`](examples/flagged/) : sept programmes
que la grammaire **accepte** alors qu'ils ne décrivent pas un jeu (`move 0`, deux cartes de même
nom, une valeur par défaut hors de son intervalle…). Une grammaire ne peut pas tout dire.

## Variabilité

### Ce qui varie

La **famille** est l'ensemble des jeux que le langage permet de décrire : ici, tous les Chess-Uno.
Un **point de variation** est une chose qui peut changer d'un jeu à l'autre. Il y en a quatre :

| Point de variation | Choix possibles | Exemple |
|---|---|---|
| le paquet | les cartes qu'on veut, en la quantité qu'on veut | `deck { 12 x Step  6 x Blitz  6 x Nap }` |
| l'effet de chaque carte | `move n`, `pass`, `swap`, `drop` | `card Blitz : move 2` |
| la façon de gagner | `checkmate`, `capture` | `win by capture` |
| l'effet d'un échec dans une série | `ends`, `continues` | `check continues series` |

Une **variante** (ou configuration) est un jeu de la famille : un choix pour chacun des quatre points.

### Les contraintes entre ces choix

Tous les choix ne vont pas ensemble. Trois exemples, vérifiés à trois endroits différents :

| Contrainte | Exemple refusé | Qui la vérifie |
|---|---|---|
| le paquet ne cite que des cartes déclarées | `8 x Joker`, sans `card Joker` | la grammaire (référence croisée) : [`invalid/01_unknown_card`](examples/invalid/01_unknown_card.chuno) |
| une carte fait jouer au moins un coup | `card Zero : move 0` | personne encore, il faudra un validateur : [`flagged/move_zero`](examples/flagged/move_zero.chuno) |
| l'effet d'un échec n'a de sens que si l'on gagne par mat | `win by capture` avec `check ends series` | personne : la ligne est acceptée et sans effet |

### Quand un choix est fixé

**À l'écriture du programme.** Le programme écrit le choix : il est **fixé**. C'est le cas général.

```
deck {
    8 x Four          // huit cartes Four, une fois pour toutes
}
win by capture        // on gagne en prenant le roi, une fois pour toutes
```

**Au lancement d'une partie.** Le programme laisse le choix **ouvert**, avec un **paramètre** : un
nom, les valeurs permises et une **valeur par défaut** (preset).

```
param fours : 0..8 = 8      // entre 0 et 8 cartes Four ; 8 si personne ne choisit

deck {
    8 x One    8 x Two    8 x Three
    fours x Four            // la quantité sera connue au lancement
}
```

Seuls les nombres peuvent rester ouverts (une quantité dans le paquet, le `n` de `move n`). Ce dépôt
ne lance aucune partie : il décrit le choix, il ne l'exécute pas.

**En cours de partie.** Ce n'est plus un choix de variante, c'est une **règle du jeu**, et elle ne
s'écrit pas comme un paramètre. Dans Chess-Uno, le nombre de coups d'un tour change à chaque tour :
c'est la carte tirée qui le fixe. Qui joue les Blancs peut changer aussi : c'est l'effet `swap`.

Un choix fixé tard change les règles autant qu'un autre. Avec `fours = 0`, aucune première carte ne
gagne de force ; avec `fours = 8`, huit cartes sur 62 le font. C'est le même programme.

### La valeur par défaut (preset)

Le **preset** d'un paramètre est sa valeur par défaut : celle qu'il prend si personne ne choisit.

```
param fours : 0..8 = 8      // preset : 8
param speed : 1..3 = 2      // preset : 2
```

Un programme à paramètres désigne donc toujours un jeu. Sans rien choisir,
[`OpenChessUno`](examples/example_08_open/program.chuno) est le jeu où `fours` vaut 8 et `speed` vaut 2.

## Essayer

Dans le [playground Langium](https://blog.mathieuacher.com/langium-playground/) : coller
`lang/minichuno.langium` à gauche et un `program.chuno` à droite (l'exemple Chess-Uno du playground
est la première version de la grammaire, sans paramètres).
Puis modifier : supprimer le `x` d'une ligne du paquet, citer une carte qui n'est pas déclarée,
ajouter un effet à la grammaire.

En ligne de commande, le même contrôle sur tout le dépôt (Node.js 24) :

```
npm install
npm run check        # la grammaire, les exemples (acceptés), invalid/ (rejetés), flagged/ (acceptés à tort)
node tools/check.mjs --ast examples/example_05_blitz/program.chuno     # l'AST d'un programme
```

`tools/check.mjs` interprète la grammaire comme le fait le playground : il n'y a ici ni code
généré, ni projet Langium.

## Limites

- Un paramètre ne peut remplacer qu'un nombre. On peut donc laisser à plus tard le choix d'une
  quantité de cartes (`fours x Four`) ou d'un nombre de coups (`move speed`), mais pas celui de la
  façon de gagner ni de l'effet d'un échec : ces deux lignes s'écrivent avec un mot (`checkmate` ou
  `capture`, `ends` ou `continues`), et la grammaire n'accepte pas de paramètre à cet endroit.
  Conséquence : pour proposer le même paquet avec le mat ou avec la prise du roi, il faut deux
  programmes, comme `example_01_video` et `example_03_king_capture`, qui ne diffèrent que par
  cette ligne.
- Les règles des échecs (déplacement des pièces, roque, promotion…) ne s'écrivent pas dans un
  programme : elles sont les mêmes pour toutes les variantes. Un programme n'écrit que ce qui
  change : le paquet, l'effet des cartes, la façon de gagner, l'effet d'un échec.
- Pas de mains de cartes, pas d'effets composés, deux joueurs.
