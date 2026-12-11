export type Ability =
  | "strength"
  | "dexterity"
  | "constitution"
  | "intelligence"
  | "wisdom"
  | "charisma";

export type LevelUpStyle = "Milestone" | "XP";

export type AbilityScore = Record<Ability, number>;

export interface CharacterOptions {
  levelUpStyle: LevelUpStyle;
  noCoinWeight: boolean;
  // Additional options can be added here from other books
  [key: string]: string | boolean;
}
export interface CharacterBase {
  name: string;
  extraOptions: CharacterOptions;
  characterClass: string;
  race: string;
  abilities: AbilityScore;
  equipment: string;
  background: string;
}
