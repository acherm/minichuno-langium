# MiniChuno

Une première grammaire [Langium](https://langium.org/) 4.4 pour les variantes de **Chess-Uno** : des
échecs où chaque tour commence par une carte
([la vidéo](https://x.com/davidllada/status/2124544887743828170)). C'est l'exemple du cours DSL
(INFO5, INSA Rennes, 2026-2027) pour la feuille « Une première grammaire pour votre DSL » : une
grammaire, des programmes, un tableau de couverture, un tutoriel, des questions ouvertes.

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

**Ce n'est pas un modèle à recopier.** La famille est volontairement minuscule, et le langage est
une première itération : il lui manque déjà une catégorie d'exemples (voir Q2). Votre famille de
jeux est plus riche, et votre grammaire ne ressemblera pas à celle-ci. Ce qui se transpose, c'est
la démarche et l'organisation du dépôt.

## Où lire quoi

| Question de la feuille | Fichier | À regarder |
|---|---|---|
| **Q1**, la grammaire | [`lang/minichuno.langium`](lang/minichuno.langium) (9 règles) | `Game` : la règle d'entrée, et les quatre points de variation dans l'ordre ; `DeckEntry` : une référence croisée `[Card:ID]` ; `Effect` : une alternative ; `Pass` : une action `{infer Pass}` |
| **Q2**, les exemples | [`examples/`](examples/) | 7 jeux, un dossier chacun (`program.chuno`, `llmnl.txt`, `ludii.md`, `properties.md`), classés par catégorie dans [`examples/README.md`](examples/README.md). La catégorie « famille » n'a pas d'exemple, et le README dit pourquoi |
| **Q3**, la couverture | [`docs/COVERAGE.md`](docs/COVERAGE.md) | règle → programmes ; les éléments qu'un seul programme utilise |
| Q3, les programmes à rejeter | [`examples/invalid/`](examples/invalid/) | 8 programmes, chacun dit en commentaire pourquoi il est rejeté |
| **Q4**, le tutoriel | [`docs/SYNTAX.md`](docs/SYNTAX.md) | le langage en une page, puis le résultat du test avec un LLM |
| **Q5**, itérer | [`docs/OPEN-QUESTIONS.md`](docs/OPEN-QUESTIONS.md) | ce que la grammaire a révélé : ce qui est écrit dans le programme et ce qui est seulement nommé, ce qui ne s'écrit pas, ce qui manque |

En plus de ce que demande la feuille : [`examples/flagged/`](examples/flagged/), quatre programmes
que la grammaire **accepte** alors qu'ils ne décrivent pas un jeu (`move 0`, deux cartes de même
nom…). Une grammaire ne peut pas tout dire.

## Essayer

Dans le [playground Langium du cours](https://blog.mathieuacher.com/langium-playground/) : choisir
l'exemple Chess-Uno, ou coller `lang/minichuno.langium` à gauche et un `program.chuno` à droite.
Puis modifier : supprimer le `x` d'une ligne du paquet, citer une carte qui n'est pas déclarée,
ajouter un effet à la grammaire.

En ligne de commande, le même contrôle sur tout le dépôt (Node.js 24) :

```
npm install
npm run check        # la grammaire, les exemples (acceptés), invalid/ (rejetés), flagged/ (acceptés à tort)
npm run coverage     # idem, puis réécrit docs/COVERAGE.md
node tools/check.mjs --ast examples/example_05_blitz/program.chuno     # l'AST d'un programme
```

`tools/check.mjs` interprète la grammaire comme le fait le playground : il n'y a ici ni code
généré, ni projet Langium.

## Limites

- Un programme décrit un seul jeu : ni paramètres, ni presets.
- Les échecs eux-mêmes ne s'écrivent pas. Le langage ne dit que ce qui change d'une variante à l'autre.
- Pas de mains de cartes, pas d'effets composés, deux joueurs.
