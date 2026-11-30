# Propriétés attendues

- Le programme décrit 9 × 3 = 27 jeux : 9 valeurs de `fours`, 3 valeurs de `speed`.
- Taille du paquet : 54 + `fours` cartes. Par défaut : 62.
- Par défaut (`fours = 8`, `speed = 2`) : le paquet de `example_01_video`, plus six cartes de deux coups.
- Avec `fours = 0`, la carte Four n'est jamais tirée : aucun tour ne dépasse trois coups, quel que soit `speed`.
- Avec `speed = 1`, Blitz a le même effet que One ; avec `speed = 3`, le même effet que Three.
- La première carte gagne de force si et seulement si c'est Four (`e3 Qf3 Bc4 Qxf7#`) : possible dès que `fours` ≥ 1.
