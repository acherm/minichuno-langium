# MiniChuno en une page

MiniChuno décrit des variantes de Chess-Uno : des échecs où chaque tour commence par une carte.
Quatre choses varient d'un jeu à l'autre, et un programme les écrit dans cet ordre.

```
game VideoChessUno

deck {
    8 x One     8 x Two
    8 x Skip    8 x Reverse    8 x DrawTwo
}

card One     : move 1
card Two     : move 2
card Skip    : pass
card Reverse : swap
card DrawTwo : drop

win by checkmate
check ends series
```

| | Ce qui varie | Comment l'écrire |
|---|---|---|
| 1 | le paquet | `deck { quantité x Carte … }` ; chaque carte citée doit être déclarée |
| 2 | ce que fait chaque carte | `card Nom : effet`, avec quatre effets possibles (tableau suivant) |
| 3 | comment on gagne | `win by checkmate` ou `win by capture` (on prend le roi ; il n'y a plus d'échec) |
| 4 | ce que fait un échec dans une série | `check ends series` (par défaut) ou `check continues series` ; ligne facultative |

| Effet | Sens |
|---|---|
| `move n` | jouer `n` coups de suite |
| `pass` | perdre son tour |
| `swap` | les deux joueurs échangent leurs couleurs |
| `drop` | remettre jusqu'à deux pièces capturées sur l'échiquier |

Les noms de cartes sont libres : `card Blitz : move 2` est une carte comme une autre.
Les mots du langage (`pass`, `move`, `card`, `x`…) ne peuvent pas servir de nom.
Majuscules et minuscules comptent : `Pass` est un nom de carte possible, `pass` non.
Les sauts de ligne ne comptent pas. Un commentaire commence par `//`.
Avec `win by capture`, la ligne `check` est acceptée et sans effet.
Les échecs eux-mêmes ne s'écrivent pas : ils sont dans le moteur.

La grammaire accepte aussi des programmes qui ne décrivent pas un jeu : `move 0`, `0 x Carte`, deux
cartes de même nom (voir `examples/flagged/`). Les refuser sera le travail d'un validateur.

## Test du tutoriel

Le 25 novembre 2026, ce tutoriel seul (sans la grammaire ni les exemples) a été donné à un LLM,
avec la description en anglais de deux variantes : « Marathon » (30 cartes, dont 10 de trois coups ;
mat ; un échec n'arrête pas une série) et « Regicide » (20 cartes ; on gagne en prenant le roi).

- **Résultat** : les deux programmes obtenus passent au premier essai.
- **Ce que le tutoriel ne disait pas**, relevé par le LLM : la syntaxe des commentaires, la casse
  des mots du langage, le rôle des sauts de ligne, `check` avec `win by capture`. Les trois lignes
  correspondantes ont été ajoutées ci-dessus.
- **Ce qui ne s'écrit pas**, relevé aussi : le nombre de pièces remises par `drop` (toujours deux).
- Un seul essai, avec un seul LLM : le test n'a pas été fait avec un autre groupe.
