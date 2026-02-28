import { Component, input } from '@angular/core';
import { PokeResult } from '../../core/services/models/poke-results.model';
import { PokeImgPipe } from './poke-img-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'poke-carta',
  imports: [PokeImgPipe, RouterLink],
  template: `
    <a class="poke-carta" [routerLink]="pokeResult().name"> 
    <img
        width="120px"
        height="120px" 
        [src]="pokeResult().url | pokeImg"
        [alt]="pokeResult().name"
      />
      <p>{{pokeResult().name}}</p>
    </a>
  `,
  styleUrl: './carta.css',
})
export class Carta {
  readonly pokeResult = input.required<PokeResult>();
}
