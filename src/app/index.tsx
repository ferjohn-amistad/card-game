import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ALL_CARDS } from "../game/cards";
import { Card, Faction } from "../game/types";


const FACTION_COLORS: Record<Faction, string> = {
  fire: '#e4572e',
  water: '#2e86de',
  forest: '#2e9e5b',
  air: '#7fb7be',
  holy: '#d4a017',
  undead: '#5d6d5f',
  human: '#8a6d4b',
}

function describe(card: Card): string {
  if (card.kind === 'faction') return '+1 faction point';
  if (card.kind === 'monster') return `${card.role} . attack ${card.attack}`;
  return `spell . ${card.damage} damage`;
}

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.list}>
      <Text style={styles.title}>CARD LIBRARY ({ALL_CARDS.length})</Text>

      {ALL_CARDS.map((card) => (
        <View
          key={card.id}
          style={[styles.card, { backgroundColor: FACTION_COLORS[card.faction] }]}
        >
          <Text style={styles.name}>{card.name}</Text>
          <Text style={styles.info}>
            {card.faction} . {describe(card)}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {padding: 16, paddingTop: 56, gap: 16},
  title: {fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 8},
  card: {padding: 16, borderRadius: 8, backgroundColor: '#f3f3f3', borderLeftWidth: 8},
  name: {fontSize: 18, fontWeight: 'bold'},
  info: {fontSize: 14, color: '#333', marginTop: 2},
});
