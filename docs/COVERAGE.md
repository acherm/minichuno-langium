# Couverture de la grammaire

Fichier produit par `npm run coverage` : ne pas le modifier à la main.

Un **élément** est un mot-clé, un appel de règle ou une référence croisée de `lang/minichuno.langium`.
Couvrir tous les éléments couvre toutes les alternatives (`|`) et le côté « présent » de toutes
les options (`?`) et répétitions (`*`, `+`). Le côté « absent » d'une option n'est pas mesuré.

**32 éléments couverts sur 32**, par 6 programmes.

## Règle → programmes

| Règle | Éléments couverts | Programmes (examples/example_…) |
|---|---|---|
| `Game` | 12/12 | tous |
| `Deck` | 4/4 | tous |
| `DeckEntry` | 3/3 | tous |
| `Card` | 4/4 | tous |
| `Effect` | 4/4 | tous |
| `Move` | 2/2 | tous |
| `Pass` | 1/1 | 01_video, 03_king_capture, 04_tame, 05_blitz |
| `Swap` | 1/1 | 01_video, 03_king_capture, 04_tame, 06_cavalry |
| `Drop` | 1/1 | 01_video, 03_king_capture, 04_tame, 06_cavalry |

## Éléments utilisés par un seul programme

Si ce programme disparaît, la construction n'est plus testée.

| Règle | Élément | Programme |
|---|---|---|
| `Game` | `'continues'` | 05_blitz |

## Éléments non couverts

Aucun.

## Programmes rejetés (examples/invalid/)

| Programme | Première erreur de Langium |
|---|---|
| `01_unknown_card.chuno` | 6:9 Could not resolve reference to Card named 'Joker'. |
| `02_no_deck.chuno` | 3:1 Expecting token of type 'deck' but found `card`. |
| `03_missing_x.chuno` | 4:7 Expecting token of type 'x' but found `One`. |
| `04_card_without_effect.chuno` | 9:1 Expecting token of type ':' but found `win`. |
| `05_keyword_as_name.chuno` | 5:9 Expecting token of type 'ID' but found `pass`. |
| `06_no_win_line.chuno` | 7:1 Expecting token of type 'win' but found `check`. |
| `07_cards_before_deck.chuno` | 3:1 Expecting token of type 'deck' but found `card`. |
| `08_unknown_effect.chuno` | 6:12 Expecting: one of these possible Token sequences: |
