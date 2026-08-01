import { ChallengeStore } from "@/types/types";
import { create } from "zustand";

const useChallenge = create<ChallengeStore>()((set) => ({
  challenges: [
    {
      id: 1,
      challengeTitle: "Some task",
      points: "40",
    },
  ],

  addChallenge: (challenge) =>
    set((state) => ({
      challenges: [...state.challenges, challenge],
    })),

  deleteChallenge: (id) => {
    console.log("called", id);
    set((state) => ({
      challenges: state.challenges.filter((challenge) => id !== challenge.id),
    }));
  },
}));

export default useChallenge;
