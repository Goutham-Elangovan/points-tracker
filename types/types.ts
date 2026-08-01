export type Challenge = {
  id: number;
  challengeTitle: string;
  points: string;
};

export type ChallengeStore = {
  challenges: Challenge[];
  addChallenge: (challenge: Challenge) => void;
  deleteChallenge: (id: number) => void;
};