import { Component, inject, input } from '@angular/core';
import { PokeService } from '../core/services/poke.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-detalles',
  imports: [RouterLink],
  template: `
    @if (pokeResource.isLoading()) {
      <p>Cargando...</p>
    } @else if (pokeResource.error()) {
        <p>Error al cargar el pokemon</p>
    } @else {
        @if (pokeResource.value(); as pokemon){
          <div class="poke-detalles">
            <img 
              width="200" 
              height="200"
              [src]= "pokemon.sprites.front_default"
              [alt]="name()"
            />
            <h1 class="titulo">{{ name() }}</h1>

            <div>
              @for (type of pokemon.types; track type) {
                <span class="type-badge">{{ type.type.name }}</span>
              }
            </div>

            <a routerLink="/" class="devolver">Devolver a lista pokemones</a>
          </div>
        }
    }
  `,
  styleUrl: './detalles.css',
})
export default class Detalles {
  readonly name = input<string>('');

  readonly #pokeService = inject(PokeService);
  protected readonly pokeResource = this.#pokeService.getPokemon(this.name);
}
