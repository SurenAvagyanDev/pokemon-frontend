export interface Game {
  id: number;
  name: string;
  generation: string;
}

export interface GamesResponse {
  count: number;
  next: string | null;
  items: Game[];
}

export interface PokemonModel {
  name: string;
  base_experience: string;
  height: number;
  weight: number;
  types: [
    {
      slot: number;
      type: {
        url: string;
        name: string;
      };
    },
  ];
}

export interface PokemonResponseModel {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonModel[];
}