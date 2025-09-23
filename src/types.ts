export interface Word {
  id: number;
  text: string;
  isValid: boolean;
}

export interface GameState {
  words: Word[];
  currentInput: string;
  score: number;
  lives: number;
  isGameOver: boolean;
  streak: number;
  bestStreak: number;
  lastLetter: string;
  isValidating: boolean;
  validationMessage: string;
}