export type UnoColor = "red" | "green" | "blue" | "yellow" | "wild";
export type UnoValue =
  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "skip"
  | "reverse"
  | "draw2"
  | "wild"
  | "wild_draw4";

export type UnoCard = {
  id: string;
  color: UnoColor;
  value: UnoValue;
};

export type UnoPlayer = {
  id: string;
  name: string;
  isBot: boolean;
};

export type UnoGame = {
  id: string;
  players: UnoPlayer[];
  hands: Record<string, UnoCard[]>;
  drawPile: UnoCard[];
  discard: UnoCard[];
  currentColor: UnoColor;
  currentValue: UnoValue;
  currentPlayerIndex: number;
  direction: 1 | -1;
  status: "waiting" | "running" | "finished";
  lastAction?: string;
  winnerId?: string;
};

const games = new Map<string, UnoGame>();
let cardCounter = 0;

const COLORS: UnoColor[] = ["red", "green", "blue", "yellow"];
const VALUES: UnoValue[] = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "skip",
  "reverse",
  "draw2"
];

const rand = (max: number) => Math.floor(Math.random() * max);

const createCard = (color: UnoColor, value: UnoValue): UnoCard => ({
  id: `c_${cardCounter++}`,
  color,
  value
});

const shuffle = (cards: UnoCard[]) => {
  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = rand(i + 1);
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
};

const createDeck = () => {
  const deck: UnoCard[] = [];
  COLORS.forEach((color) => {
    VALUES.forEach((value) => {
      deck.push(createCard(color, value));
      if (value !== "0") {
        deck.push(createCard(color, value));
      }
    });
  });
  for (let i = 0; i < 4; i += 1) {
    deck.push(createCard("wild", "wild"));
    deck.push(createCard("wild", "wild_draw4"));
  }
  return shuffle(deck);
};

const drawFromPile = (game: UnoGame, amount: number) => {
  const drawn: UnoCard[] = [];
  for (let i = 0; i < amount; i += 1) {
    if (game.drawPile.length === 0) {
      const top = game.discard.pop();
      if (!top) {
        break;
      }
      const recycled = shuffle([...game.discard]);
      game.drawPile = recycled;
      game.discard = [top];
    }
    const card = game.drawPile.pop();
    if (card) {
      drawn.push(card);
    }
  }
  return drawn;
};

const advanceTurn = (game: UnoGame, steps = 1) => {
  const count = game.players.length;
  game.currentPlayerIndex =
    (game.currentPlayerIndex + steps * game.direction + count * 10) % count;
};

const pickColor = (hand: UnoCard[]) => {
  const counts: Record<string, number> = {};
  hand.forEach((card) => {
    if (card.color !== "wild") {
      counts[card.color] = (counts[card.color] ?? 0) + 1;
    }
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return (sorted[0]?.[0] as UnoColor) ?? COLORS[rand(COLORS.length)];
};

const isPlayable = (card: UnoCard, game: UnoGame) => {
  if (card.color === "wild") {
    return true;
  }
  return card.color === game.currentColor || card.value === game.currentValue;
};

const ensurePlayableStart = (game: UnoGame) => {
  let top = drawFromPile(game, 1)[0];
  while (top && top.color === "wild") {
    game.drawPile.unshift(top);
    shuffle(game.drawPile);
    top = drawFromPile(game, 1)[0];
  }
  if (!top) {
    throw new Error("Deck vazio");
  }
  game.discard.push(top);
  game.currentColor = top.color;
  game.currentValue = top.value;
};

const dealHand = (deck: UnoCard[], players: UnoPlayer[]) => {
  const tempGame: UnoGame = {
    id: "tmp",
    players,
    hands: {},
    drawPile: deck,
    discard: [],
    currentColor: "red",
    currentValue: "0",
    currentPlayerIndex: 0,
    direction: 1,
    status: "waiting"
  };
  return drawFromPile(tempGame, 7);
};

export const createGame = (id: string, playersInput: UnoPlayer[]) => {
  const deck = createDeck();
  const players: UnoPlayer[] = playersInput.map((player) => ({
    id: player.id,
    name: player.name,
    isBot: false
  }));
  const hands: Record<string, UnoCard[]> = {};
  players.forEach((p) => {
    hands[p.id] = dealHand(deck, players);
  });

  const game: UnoGame = {
    id,
    players,
    hands,
    drawPile: deck,
    discard: [],
    currentColor: "red",
    currentValue: "0",
    currentPlayerIndex: 0,
    direction: 1,
    status: "running"
  };

  ensurePlayableStart(game);
  game.lastAction = "Partida iniciada";
  games.set(game.id, game);
  return game;
};

export const getGame = (id = "default") => games.get(id);

export const resetGame = (id: string, players: UnoPlayer[]) => createGame(id, players);

export const syncPlayers = (game: UnoGame, players: UnoPlayer[]) => {
  players.forEach((player) => {
    if (!game.players.find((p) => p.id === player.id)) {
      game.players.push({ id: player.id, name: player.name, isBot: false });
      game.hands[player.id] = drawFromPile(game, 7);
    }
  });
};

export const playCard = (
  game: UnoGame,
  playerId: string,
  cardId: string,
  chosenColor?: UnoColor
) => {
  if (game.status !== "running") {
    throw new Error("Jogo encerrado");
  }
  const current = game.players[game.currentPlayerIndex];
  if (current.id !== playerId) {
    throw new Error("Não é sua vez");
  }
  const hand = game.hands[playerId];
  const cardIndex = hand.findIndex((card) => card.id === cardId);
  if (cardIndex === -1) {
    throw new Error("Carta inválida");
  }
  const card = hand[cardIndex];
  if (!isPlayable(card, game)) {
    throw new Error("Jogada inválida");
  }

  hand.splice(cardIndex, 1);
  game.discard.push(card);
  game.currentValue = card.value;
  if (card.color === "wild") {
    game.currentColor = chosenColor && chosenColor !== "wild" ? chosenColor : pickColor(hand);
  } else {
    game.currentColor = card.color;
  }

  let skip = 0;
  if (card.value === "reverse") {
    game.direction = game.direction === 1 ? -1 : 1;
    if (game.players.length === 2) {
      skip = 1;
    }
  }
  if (card.value === "skip") {
    skip = 1;
  }
  if (card.value === "draw2") {
    const targetIndex =
      (game.currentPlayerIndex + game.direction + game.players.length) %
      game.players.length;
    const target = game.players[targetIndex];
    game.hands[target.id].push(...drawFromPile(game, 2));
    skip = 1;
  }
  if (card.value === "wild_draw4") {
    const targetIndex =
      (game.currentPlayerIndex + game.direction + game.players.length) %
      game.players.length;
    const target = game.players[targetIndex];
    game.hands[target.id].push(...drawFromPile(game, 4));
    skip = 1;
  }

  if (hand.length === 0) {
    game.status = "finished";
    game.winnerId = playerId;
  }

  game.lastAction = `${current.name} jogou ${card.value}`;
  advanceTurn(game, 1 + skip);
};

export const drawCard = (game: UnoGame, playerId: string) => {
  const current = game.players[game.currentPlayerIndex];
  if (current.id !== playerId) {
    throw new Error("Não é sua vez");
  }
  const drawn = drawFromPile(game, 1);
  if (drawn.length) {
    game.hands[playerId].push(drawn[0]);
    game.lastAction = `${current.name} comprou uma carta`;
  }
  advanceTurn(game, 1);
};

export const runBotsIfNeeded = () => {};

export const getPublicState = (game: UnoGame, playerId: string) => {
  const currentPlayer = game.players[game.currentPlayerIndex];
  return {
    id: game.id,
    status: game.status,
    currentColor: game.currentColor,
    currentValue: game.currentValue,
    currentPlayerId: currentPlayer?.id,
    currentPlayerName: currentPlayer?.name,
    direction: game.direction,
    discardTop: game.discard[game.discard.length - 1],
    drawCount: game.drawPile.length,
    lastAction: game.lastAction,
    winnerId: game.winnerId,
    players: game.players.map((player) => ({
      id: player.id,
      name: player.name,
      isBot: player.isBot,
      handCount: game.hands[player.id]?.length ?? 0
    })),
    youId: playerId,
    yourHand: game.hands[playerId] ?? [],
    playableIds: (game.hands[playerId] ?? [])
      .filter((card) => isPlayable(card, game))
      .map((card) => card.id)
  };
};
