export type CharacterType = {
    name: string;
    origin: string;
    playerName: string;
    callsign: string;
    age: number | '';

    abilities: AbilityType;

    skills: SkillsType;

    armorClass: number | '';
    initiative: number | '';
    speed: number | '';

    hitPoints: HitPointsType;

    hitDice: HitDiceType;

    attacks: Array<AttacksType>;

    features: string;
};