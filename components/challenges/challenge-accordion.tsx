import { Challenge } from "@/components/challenges/challenge";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { CHALLENGES } from "@/constants/challenges";
import { AntDesign } from "@expo/vector-icons";
import { useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ChallengeAccordion = () => {
  const [expanded, setExpanded] = useState(false);

  const handleDropDownPress = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView>
        <TouchableOpacity
          style={[styles.button, expanded && styles.buttonExpanded]}
          onPress={handleDropDownPress}
        >
          <ThemedText>Select Challenge</ThemedText>
          <AntDesign
            name={expanded ? "caret-up" : "caret-down"}
            color="white"
            size={16}
          ></AntDesign>
        </TouchableOpacity>
        {expanded ? (
          <FlatList
            style={styles.challengesList}
            data={CHALLENGES}
            renderItem={({ item }) => (
              <Challenge title={item.title} points={item.points} />
            )}
            keyExtractor={(item) => item.id.toString()}
            ItemSeparatorComponent={() => (
              <ThemedView style={styles.separator} />
            )}
          />
        ) : null}
      </ThemedView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  challengesList: {
    flexGrow: 0,
    width: "100%",
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: "#556b2f",
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: "scroll",
    maxHeight: 290,
    paddingHorizontal: 8,
  },
  challengesListContent: {
    backgroundColor: "#1E1E1E",
  },
  buttonExpanded: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  button: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    minHeight: 60,
    padding: 10,
    borderWidth: 1,
    backgroundColor: "#556b2f",
    borderRadius: 10,
    borderColor: "#556b2f",
  },
  container: {
    alignItems: "center",
    // borderWidth: 1,
    flex: 1,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#D1D5DB",
  },
});

export default ChallengeAccordion;
