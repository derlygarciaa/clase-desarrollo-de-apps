import { Component, inject } from '@angular/core';
import { PokeService } from '../core/services/poke.service';
import { Carta } from './carta/carta';

@Component({
  selector: 'app-lista',
  imports: [Carta],
  template: `
  <h1 class="titulo">Lista de Pokemones</h1>
  <div class="poke-container">
    @if (pokeListaResource.isLoading()) {
      <p>Cargando...</p>
    } @else if (pokeListaResource.error()) {
      <p>Error al cargar la lista de pokemones</p>
    } @else {
      <div class="poke-container">
       @let pokeLista = pokeListaResource.value();
       @for (pokeResult of pokeLista?.results; track pokeResult) {
        <poke-carta [pokeResult]="pokeResult"/>
       }
      </div>
    }
  </div>
    `,
  styleUrl: './lista.css',
})
export class Lista {
  readonly #pokeService = inject(PokeService); //inyectamos el servicio de poke para poder usarlo en esta clase  
  protected readonly pokeListaResource = this.#pokeService.getPokeLista(); //esta propiedad es para almacenar la respuesta de la api
}
