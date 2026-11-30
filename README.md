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

## Où lire quoi

| Sujet | Fichier | À regarder |
|---|---|---|
| **Grammaire** | [`lang/minichuno.langium`](lang/minichuno.langium) (9 règles) | `Game` : la règle d'entrée, et les quatre points de variation dans l'ordre ; `DeckEntry` : une référence croisée `[Card:ID]` ; `Effect` : une alternative ; `Pass` : une action `{infer Pass}` |
| **Exemples** | [`examples/`](examples/) | 7 jeux, un dossier chacun (`program.chuno`, `llmnl.txt`, `ludii.md`, `properties.md`), classés par catégorie dans [`examples/README.md`](examples/README.md). La catégorie « famille » n'a pas d'exemple, et le README dit pourquoi |
| **Couverture** de la grammaire | [`docs/COVERAGE.md`](docs/COVERAGE.md) | règle → programmes, tableau tenu à la main |
| Programmes à rejeter | [`examples/invalid/`](examples/invalid/) | 8 programmes, chacun dit en commentaire pourquoi il est rejeté |
| **Tutoriel** | [`docs/SYNTAX.md`](docs/SYNTAX.md) | le langage en une page |
| **Questions ouvertes** | [`docs/OPEN-QUESTIONS.md`](docs/OPEN-QUESTIONS.md) | ce que la grammaire a révélé : ce qui est écrit dans le programme et ce qui est seulement nommé, ce qui ne s'écrit pas, ce qui manque |

Et aussi [`examples/flagged/`](examples/flagged/) : quatre programmes
que la grammaire **accepte** alors qu'ils ne décrivent pas un jeu (`move 0`, deux cartes de même
nom…). Une grammaire ne peut pas tout dire.

## Essayer

Dans le [playground Langium](https://blog.mathieuacher.com/langium-playground/) : choisir
l'exemple Chess-Uno, ou coller `lang/minichuno.langium` à gauche et un `program.chuno` à droite.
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

- Un programme décrit une seule variante. On ne peut pas y laisser un choix ouvert (par exemple un
  paquet avec ou sans cartes de quatre coups) : il faut écrire deux programmes.
- Les règles des échecs (déplacement des pièces, roque, promotion…) ne s'écrivent pas dans un
  programme : elles sont les mêmes pour toutes les variantes. Un programme n'écrit que ce qui
  change : le paquet, l'effet des cartes, la façon de gagner, l'effet d'un échec.
- Pas de mains de cartes, pas d'effets composés, deux joueurs.
