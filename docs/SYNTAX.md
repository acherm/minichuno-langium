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

## Laisser un nombre ouvert

Partout où le programme écrit un nombre (une quantité dans le paquet, le `n` de `move n`), il peut
écrire à la place le nom d'un **paramètre**. Les paramètres se déclarent en tête, après `game` :

```
game OpenChessUno

param fours : 0..8 = 8
param speed : 1..3 = 2

deck {
    8 x One
    fours x Four
    6 x Blitz
}

card One   : move 1
card Four  : move 4
card Blitz : move speed

win by checkmate
```

`param fours : 0..8 = 8` se lit : `fours` vaut entre 0 et 8, et 8 si personne ne choisit. Un nombre
écrit est fixé une fois pour toutes ; un paramètre reste ouvert jusqu'au lancement d'une partie.
Ce programme décrit 9 × 3 = 27 jeux. Sans rien choisir, c'est celui des valeurs par défaut.

## Ce que la grammaire ne vérifie pas

La grammaire accepte aussi des programmes qui ne décrivent pas un jeu : `move 0`, `0 x Carte`, deux
cartes de même nom, une valeur par défaut hors de son intervalle (voir `examples/flagged/`). Les
refuser sera le travail d'un validateur.
