import ChallengeAccordion from "@/components/challenges/challenge-accordion";
import SelectedChallenge from "@/components/challenges/selected-challenge";
import { ThemedView } from "@/components/themed-view";
import useChallenge from "@/store";
import { FlatList, StyleSheet } from "react-native";

const Home = () => {
  const challenges = useChallenge((state) => state.challenges);

  return (
    <ThemedView style={styles.container}>
      <ChallengeAccordion />
      <FlatList
        data={challenges}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <SelectedChallenge
            challengeTitle={item.challengeTitle}
            points={item.points}
            key={item.id}
            id={item.id}
          />
        )}
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
});

export default Home;
