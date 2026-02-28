export interface Attack {
  attackerTag: string;
  defenderTag: string;
  stars: number;
  destructionPercentage: number;
  order: number;
}

export interface WarMember {
  tag: string;
  name: string;
  townhallLevel: number;
  mapPosition: number;
  opponentAttacks?: number;
  attacks?: Attack[];
}

export interface ClanWarData {
  state: string;
  teamSize: number;
  attacksPerMember?: number;
  clan: {
    tag: string;
    name: string;
    badgeUrls: {
      small: string;
      large: string;
      medium: string;
    };
    clanLevel: number;
    attacks?: number;
    stars: number;
    destructionPercentage: number;
    members?: WarMember[];
  };
  opponent: {
    tag: string;
    name: string;
    badgeUrls: {
      small: string;
      large: string;
      medium: string;
    };
    clanLevel: number;
    attacks?: number;
    stars: number;
    destructionPercentage: number;
    members?: WarMember[];
  };
}