# Couverture de la grammaire

Chaque règle de `lang/minichuno.langium`, et chaque alternative ou option, avec les programmes
d'`examples/` qui l'utilisent. Tableau tenu à la main : à relire quand la grammaire ou les
exemples changent.

| Règle | Construction | Programmes (examples/example_…) |
|---|---|---|
| `Game` | `game Nom`, un paquet, des cartes, `win by …` | tous |
| `Game` | pas de paramètre | 01 à 07 |
| `Game`, `Param` | `param nom : min..max = défaut` | 08 |
| `Game` | `win by checkmate` | 01, 02, 04, 05 |
| `Game` | `win by capture` | 03, 06, 07 |
| `Game` | `check ends series` | 01, 04 |
| `Game` | `check continues series` | 05 |
| `Game` | pas de ligne `check` | 02, 03, 06, 07 |
| `Deck` | `deck { … }` | tous |
| `DeckEntry`, `Constant` | `n x Carte`, avec un nombre | tous |
| `DeckEntry`, `ParamRef` | `nom x Carte`, avec un paramètre | 08 |
| `Card` | `card Nom : effet` | tous |
| `Effect`, `Move`, `Constant` | `move n`, avec un nombre | tous |
| `Effect`, `Move`, `ParamRef` | `move nom`, avec un paramètre | 08 |
| `Effect`, `Pass` | `pass` | 01, 03, 04, 05 |
| `Effect`, `Swap` | `swap` | 01, 03, 04, 06 |
| `Effect`, `Drop` | `drop` | 01, 03, 04, 06 |

Tout est couvert. `check continues series` ne l'est que par un programme (05), et les paramètres
aussi (08) : si l'un des deux disparaît, la construction n'est plus testée.

## Programmes rejetés (`examples/invalid/`)

| Programme | Ce qui manque ou ne va pas | Première erreur de Langium |
|---|---|---|
| `01_unknown_card` | le paquet cite une carte qui n'est pas déclarée | Could not resolve reference to Card named 'Joker'. |
| `02_no_deck` | pas de paquet | Expecting token of type 'deck' but found `card`. |
| `03_missing_x` | `8 One` au lieu de `8 x One` | Expecting token of type 'x' but found `One`. |
| `04_card_without_effect` | une carte sans effet | Expecting token of type ':' but found `win`. |
| `05_keyword_as_name` | une carte nommée `pass` | Expecting token of type 'ID' but found `pass`. |
| `06_no_win_line` | pas de ligne `win by …` | Expecting token of type 'win' but found `check`. |
| `07_cards_before_deck` | les cartes avant le paquet | Expecting token of type 'deck' but found `card`. |
| `08_unknown_effect` | un effet qui n'existe pas | Expecting: one of these possible Token sequences… |
| `09_unknown_param` | un nom à la place d'un nombre, sans paramètre de ce nom | Could not resolve reference to Param named 'fours'. |
| `10_param_without_default` | un paramètre sans valeur par défaut | Expecting token of type '=' but found `deck`. |
| `11_param_after_deck` | un paramètre déclaré après le paquet | Expecting: expecting at least one iteration… |
