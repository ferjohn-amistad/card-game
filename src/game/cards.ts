import { Card, FACTIONS, FactionCard, MonsterCard, SpellCard } from './types';

export const FACTION_CARDS: FactionCard[] = FACTIONS.map((faction) => ({
    id: `${faction}-point`,
    name: `${faction[0].toUpperCase()}${faction.slice(1)} Point`,
    faction,
    kind: 'faction',
}));

export const MONSTER_CARDS: MonsterCard[] = [

]

export const SPELL_CARDS: SpellCard[] = [
  { id: 'fireball', name: 'Fireball', faction: 'fire', kind: 'spell', damage: 3, cost: { fire: 3 } },
  { id: 'riptide', name: 'Riptide', faction: 'water', kind: 'spell', damage: 2, cost: { water: 2 } },
  { id: 'bramble-volley', name: 'Bramble Volley', faction: 'forest', kind: 'spell', damage: 2, cost: { forest: 2 } },
  { id: 'lightning-strike', name: 'Lightning Strike', faction: 'air', kind: 'spell', damage: 4, cost: { air: 4 } },
  { id: 'smite', name: 'Smite', faction: 'holy', kind: 'spell', damage: 3, cost: { holy: 3 } },
  { id: 'arcane-bolt', name: 'Arcane Bolt', faction: 'human', kind: 'spell', damage: 3, cost: { human: 3 } },
  { id: 'soul-drain', name: 'Soul Drain', faction: 'undead', kind: 'spell', damage: 2, cost: { undead: 2 } },
];


export const ALL_CARDS: Card[] = [...FACTION_CARDS, ...MONSTER_CARDS, ...SPELL_CARDS];

export const CARDS_BY_ID: Record<string, Card> = Object.fromEntries(
  ALL_CARDS.map((card) => [card.id, card]),
);