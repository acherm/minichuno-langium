grammar MiniChuno

// MiniChuno: chess where each turn starts with a card.
// Four things vary from one game to another:
//   1. which cards are in the deck, and how many
//   2. what each card does
//   3. how the game is won
//   4. what a check does to a series of moves
// A number may be left open: a named parameter, with a range and a default value.

entry Game:
    'game' name=ID
    params+=Param*
    deck=Deck
    cards+=Card+
    'win' 'by' win=('checkmate' | 'capture')
    ('check' check=('ends' | 'continues') 'series')?;

Param:
    'param' name=ID ':' min=INT '..' max=INT '=' default=INT;

Deck:
    'deck' '{' entries+=DeckEntry+ '}';

DeckEntry:
    count=Value 'x' card=[Card:ID];

Card:
    'card' name=ID ':' effect=Effect;

Effect: Move | Pass | Swap | Drop;

Move: 'move' count=Value;      // play `count` chess moves in a row
Pass: {infer Pass} 'pass';     // lose the turn
Swap: {infer Swap} 'swap';     // the two players swap colours
Drop: {infer Drop} 'drop';     // put two captured pieces back on the board

Value: Constant | ParamRef;    // a number: written here, or left open
Constant: value=INT;
ParamRef: param=[Param:ID];

hidden terminal WS: /\s+/;
terminal ID: /[_a-zA-Z][\w_]*/;
terminal INT returns number: /[0-9]+/;

hidden terminal ML_COMMENT: /\/\*[\s\S]*?\*\//;
hidden terminal SL_COMMENT: /\/\/[^\n\r]*/;
