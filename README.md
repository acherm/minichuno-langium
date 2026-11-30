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

C'est la question qui distingue les mots « fixé », « ouvert », « paramètre » et « règle ».

**À l'écriture du programme.** Le programme écrit le choix : il est **fixé**. C'est le cas général.

```
deck {
    8 x Four          // huit cartes Four, une fois pour toutes
}
win by capture        // on gagne en prenant le roi, une fois pour toutes
```

**Au lancement d'une partie.** Le programme laisse le choix **ouvert**, avec un **paramètre** : un
nom, les valeurs permises et une **valeur par défaut**.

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

### Les configurations nommées (presets)

Un **preset** est un nom donné à une variante : on dit « Tame » au lieu d'énumérer ses choix.

Dans MiniChuno, c'est la ligne `game Nom` qui donne ce nom. Un programme sans paramètre est donc un
preset, et les sept premiers exemples sont les presets de la famille :

| Preset | Paquet | Victoire | Ludii |
|---|---|---|---|
| [`VideoChessUno`](examples/example_01_video/program.chuno) | 56 cartes, sept sortes | mat | non |
| [`ClassicalChess`](examples/example_02_chess/program.chuno) | une carte `move 1` | mat | oui : Chess |
| [`KingCaptureChessUno`](examples/example_03_king_capture/program.chuno) | celui de la vidéo | prise du roi | non |
| [`TameChessUno`](examples/example_04_tame/program.chuno) | 44 cartes, rien au-dessus de trois coups | mat | non |
| [`BlitzChess`](examples/example_05_blitz/program.chuno) | 24 cartes, trois sortes | mat, un échec n'arrête pas une série | non |
| [`CavalryChess`](examples/example_06_cavalry/program.chuno) | 32 cartes, deux cartes de même effet | prise du roi | non |
| [`KingCaptureChess`](examples/example_07_king_capture_chess/program.chuno) | une carte `move 1` | prise du roi | non |

Six de ces variantes ne sont pas dans Ludii, qui n'a pas de paquet de cartes sur un échiquier.

Un programme à paramètres, lui, décrit plusieurs variantes et n'en nomme qu'une : celle des valeurs
par défaut. [`OpenChessUno`](examples/example_08_open/program.chuno) avec `fours = 0` est un jeu
parfaitement défini, mais il n'a pas de nom. Le langage ne permet pas de lui en donner un.

### Combien de configurations

- **Dans la famille : une infinité.** Rien ne borne le nombre de cartes du paquet, ni le `n` de `move n`.
- **Dans un programme sans paramètre : une.**
- **Dans un programme à paramètres : le produit des tailles des intervalles.** `OpenChessUno` a
  `fours : 0..8` (9 valeurs) et `speed : 1..3` (3 valeurs), soit 9 × 3 = 27 jeux.

Lesquelles sont assez petites pour être résolues, c'est-à-dire pour savoir qui gagne si les deux
joueurs jouent parfaitement ? **Aucune.** Toute variante contient les échecs sur un échiquier
complet, et la plus simple, `ClassicalChess`, est le jeu d'échecs lui-même. C'est une conséquence
du choix des points de variation : le plateau n'en fait pas partie. Pour avoir de petites variantes,
il faudrait qu'un programme puisse écrire un échiquier plus petit.

### Trois scénarios d'usage

1. **Régler une partie.** Deux joueurs trouvent que la carte Four décide trop souvent de la partie.
   Ils lancent `OpenChessUno` avec `fours = 2` : le fichier n'est pas modifié.
2. **Inventer une variante.** Quelqu'un veut un jeu rapide, sans pièces qui reviennent. Il écrit
   la dizaine de lignes de `BlitzChess` : trois cartes, de nouveaux noms, `check continues series`.
3. **Comparer deux variantes.** Prendre le roi rend-il les parties plus courtes ? `VideoChessUno`
   et `KingCaptureChessUno` ne diffèrent que par la dernière ligne : la différence observée ne peut
   venir que de là.

## Où lire quoi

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

- Seuls les nombres peuvent rester ouverts. La façon de gagner et l'effet d'un échec sont toujours
  fixés à l'écriture du programme.
- Les règles des échecs (déplacement des pièces, roque, promotion…) ne s'écrivent pas dans un
  programme : elles sont les mêmes pour toutes les variantes. Un programme n'écrit que ce qui
  change : le paquet, l'effet des cartes, la façon de gagner, l'effet d'un échec.
- Pas de mains de cartes, pas d'effets composés, deux joueurs.
