import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';
import { PokeLista } from './models/poke-lista.model';
import { Pokemon } from './models/pokemon.model';

@Injectable({
  providedIn: 'root',
})
export class PokeService {
  readonly #pokeUrl = 'https://pokeapi.co/api/v2'; //el # signfica propiedad privada (solo entra dentro de la clase) y es la url base de la api

  //esta funcion devuelve un recurso http que hace una peticion get a la url de la api para obtener la lista de los primeros 151 pokemones
  getPokeLista(): HttpResourceRef<PokeLista | undefined> {
    return httpResource<PokeLista>(() => `${this.#pokeUrl}/pokemon?limit=151`); 
  }

  getPokemon(name: Signal<string>): HttpResourceRef<Pokemon | undefined> {
    return httpResource<Pokemon>(() => `${this.#pokeUrl}/pokemon/${name()}`);
  }
}
