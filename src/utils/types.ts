export type Game = {
  id: number;
  version: string;
  generation: number;
  console: string;
  region: string;
  pair_id: string;
};

export type Pairs = {
  [key: string]: Game[];
};

type Dex = {
  id: number;
  name: string;
};

type Entry = {
  game: number;
  text: string;
};

type Measurements = {
  metric: string;
  imperial: string;
};

type PokemonAbilities = {
  id: number;
  name: string;
  hidden: boolean;
};

type GenderRatio = {
  male: number;
  female: number;
};

export type ListPokemon = {
  id: number;
  national_id: number;
  dexes: Dex[];
  generation: number;
  name: string;
  types: string[];
  available_in: string[];
  obtainable_in: number[];
  form_type: string;
  grouping: string;
};

export type Pokemon = {
  national_id: number;
  internal_id: number;
  dexes: Dex[];
  generation: number;
  name: string;
  types: string[];
  category: string;
  entries: Entry[];
  height: Measurements;
  weight: Measurements;
  abilities: PokemonAbilities[] | undefined;
  stats: {
    hp: number;
    attack: number;
    defense: number;
    sp_attack: number | undefined;
    sp_defense: number | undefined;
    special: number | undefined;
    speed: number;
  };
  catch_rate: number;
  catch_rate_percentage: number;
  exp_group: string;
  base_friendship: number | undefined;
  exp_yield: number;
  ev_yield: string[];
  egg_groups: string[] | undefined;
  egg_cycles: number;
  egg_cycle_steps: number;
  gender_ratio: GenderRatio | undefined;
  shape: string | undefined;
  color: string | undefined;
  form_type: string | undefined;
  held_items: [] | undefined;
  weaknesses: string[];
  resistances: string[];
  immunities: string[];
};

export type LevelUpMove = {
  move_name: string;
  mastery: number | undefined;
  level: number | string;
};

export type SpecialMove = {
  move_name: string;
  method: string;
};

type PriorEvolutionMove = {
  move_name: string;
  pokemon_id: number[];
};

export type Moveset = {
  pokemon_id: number;
  level_up: LevelUpMove[];
  tm: string[];
  egg: string[] | undefined;
  tutor: string[] | undefined;
  special: SpecialMove[] | undefined;
  transfer: [] | undefined;
  prior_evolution: PriorEvolutionMove[] | undefined;
  z_moves: string[] | undefined;
};

type Biome = {
  name: string;
  level: string;
  spawns: {
    Morning: number;
    Day: number;
    Evening: number;
    Night: number;
  };
};

type Location = {
  name: string;
  biomes: Biome[] | undefined;
  notes: string;
  game_id: number[];
  terrain: string[];
  group_rate: number | undefined;
  grouped_with: number[] | undefined;
  spawn_rate: number | undefined;
  type: string;
};

export type Locations = {
  pokemon_id: number;
  raids: number[] | undefined;
  locations: Location[];
};

export type FamilyMember = {
  id: number;
  name: string;
  method: string;
  stage: number;
  can_evolve: boolean;
};

export type Family = {
  pokemon_ids: number[];
  family: FamilyMember[];
};

export type Forms = {
  pokemon_ids: number[];
  forms: {
    id: number;
    form_name: string;
    types: string[];
  }[];
};

export type Move = {
  id: number;
  generation: number;
  name: string;
  category: string;
  power: number | string;
  accuracy: number | string;
  pp: number | string;
  type: string;
  description: string;
  effect: string;
  notes: string;
  grouping: string;
  available_in: string[];
  priority: number;
  target: string;
  tm: boolean;
};

export type Ability = {
  id: number;
  generation: number;
  name: string;
  effect: string;
  out_of_battle_effect: string;
  description: string;
  available_in: string[];
};

export type ItemLocations = {
  item_id: number;
  locations: {
    name: string;
    notes: string;
    cost: number | undefined;
  };
};

export type Item = {
  id: number;
  name: string;
  description: string;
  effect: string;
  pocket: string | undefined;
};
