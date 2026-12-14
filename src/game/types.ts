

export type Faction = 
  | 'fire'
  | 'water'
  | 'forest'
  | 'air'
  | 'holy'
  | 'undead'
  | 'human'

export const FACTIONS: Faction[] = [
    'fire',
    'water',
    'forest',
    'air',
    'holy',
    'undead',
    'human'
];


export const ADVANTAGE_ENABLED = false;


export const STRONG_AGAINST: Record<Faction, Faction[]> = {
  fire: ['forest'],
  water: ['fire'],
  forest: ['water'],
  air: ['forest'],
  holy: ['undead'],
  undead: ['human'],
  human: ['air'],
};


export type FactionPoints = Record<Faction, number>;

export type Cost  = Partial<FactionPoints>;

interface BaseCard {
    id: string;
    name: string;
    faction: Faction;
}

export interface FactionCard extends BaseCard {
    kind: 'faction';
}

export interface MonsterCard extends BaseCard {
    kind: 'monster';
    role: 'monster' | 'hero';
    attack: number;
    cost: Cost;
}

export interface SpellCard extends BaseCard {
    kind: 'spell';
    damage: number;
    cost: Cost;
}

export type Card = FactionCard | MonsterCard | SpellCard;

