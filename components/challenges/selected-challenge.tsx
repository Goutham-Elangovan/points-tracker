import { ThemedView } from "@/components/themed-view";
import useChallenge from "@/store";
import { Challenge } from "@/types/types";
import { AntDesign } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { ThemedText } from "../themed-text";

const SelectedChallenge = ({ challengeTitle, points, id }: Challenge) => {
  const deleteChallenge = useChallenge((state) => state.deleteChallenge);

  const handleDeleteChallenge = () => {
    deleteChallenge(id);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText>{challengeTitle}</ThemedText>
      <ThemedText>{points}</ThemedText>
      <TouchableOpacity style={styles.buttonContainer}>
        <AntDesign
          name="delete"
          size={16}
          color="red"
          onPress={handleDeleteChallenge}
        />
      </TouchableOpacity>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#556b2f",
    alignItems: "center",
    height: 45,
    borderRadius: 18,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    backgroundColor: "black",
    padding: 8,
    borderRadius: 999,
  },
});

export default SelectedChallenge;
