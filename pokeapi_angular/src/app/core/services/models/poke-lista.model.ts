import { PokeResult } from "./poke-results.model";

export interface PokeLista {
  count: number;
  next: string;
  previous: string;
  results: PokeResult[];
}