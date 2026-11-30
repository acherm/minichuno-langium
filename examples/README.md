# Les exemples

Un dossier par exemple, avec quatre fichiers :

| Fichier | Contenu |
|---|---|
| `program.chuno` | le programme ; sa catégorie est indiquée en tête, en commentaire |
| `llmnl.txt` | le jeu en anglais, tel qu'on le donnerait à un LLM |
| `ludii.md` | le jeu et les options Ludii correspondants, ou le jeu le plus proche et ce qui change |
| `properties.md` | ce qu'un moteur correct doit retrouver, sous une forme vérifiable |

## Par catégorie

| Catégorie | À indiquer en tête du programme | Exemples |
|---|---|---|
| jeu ou option de Ludii | le jeu et les options Ludii | [02 chess](example_02_chess/program.chuno) |
| variante existante hors de Ludii | la source | [01 video](example_01_video/program.chuno), [03 king capture](example_03_king_capture/program.chuno), [04 tame](example_04_tame/program.chuno), [07 king capture chess](example_07_king_capture_chess/program.chuno) |
| variante inventée | ce qui change, et pourquoi c'est intéressant à jouer | [05 blitz](example_05_blitz/program.chuno), [06 cavalry](example_06_cavalry/program.chuno) |
| famille : un programme qui décrit plusieurs jeux (presets) | les jeux décrits | **aucun** |

La dernière catégorie manque, et ce n'est pas un oubli : un programme MiniChuno décrit un seul jeu.
Le langage n'a ni paramètres ni presets, pour tenir en quatre points de variation. C'est la première
chose à ajouter en itérant (voir `docs/OPEN-QUESTIONS.md`, question 1).

## Les programmes qui ne passent pas

- [`invalid/`](invalid/) : rejetés par la grammaire. Chacun dit pourquoi en commentaire.
- [`flagged/`](flagged/) : acceptés par la grammaire, alors qu'ils ne décrivent pas un jeu. La deuxième ligne
  donne le diagnostic qu'on attendrait d'un validateur.
