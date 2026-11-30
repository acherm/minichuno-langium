# Propriétés attendues

- Paquet : 1 carte. Chaque tour est exactement un coup, comme dans `example_02_chess`.
- Nombre de suites de coups depuis la position initiale : 20, 400, 8 902, comme aux échecs (aucun roi ne peut être attaqué avant le quatrième coup).
- À la profondeur 4 : plus que les 197 281 des échecs, car les coups qui laissent le roi en prise sont permis.
- Le mat du lion ne finit pas la partie au mat, mais un coup plus tard : `f3 e5 g4 Qh4`, un coup blanc quelconque, puis `Qxe1` gagne.
- Pas de pat : la seule nulle est la limite de tours.
