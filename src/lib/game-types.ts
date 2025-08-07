export interface Item {
  id: string;
  name: string;
  description: string;
  canTake?: boolean;
  useMessage?: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  exits: Record<string, string>;
  items: Item[];
  visited: boolean;
}

export interface GameState {
  currentRoom: string;
  inventory: Item[];
  rooms: Record<string, Room>;
  gameOutput: string[];
  gameWon: boolean;
  gameOver: boolean;
  choicesMade: string[];
}