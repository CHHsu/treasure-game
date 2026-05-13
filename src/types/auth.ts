export interface GameRecord {
  score: number;
  result: 'win' | 'loss';
  date: string;
}

export interface Member {
  username: string;
  password: string;
  scores: GameRecord[];
}
