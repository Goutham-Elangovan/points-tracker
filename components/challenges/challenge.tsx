import useChallenge from "@/store";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

type ChallengeProps = {
  title: string;
  points: string;
};

export const Challenge = ({ title, points }: ChallengeProps) => {
  const addChallenge = useChallenge((state) => state.addChallenge);

  const handleAddChallenge = () => {
    addChallenge({
      id: Date.now(),
      challengeTitle: title,
      points: points,
    });
  };

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        style={styles.challengeItem}
        onPress={handleAddChallenge}
      >
        <ThemedText>{title}</ThemedText>
        <ThemedText>{points}</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "transparent",
  },
  challengeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    //some comment
  },
});
