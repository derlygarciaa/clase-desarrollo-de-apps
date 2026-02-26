import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagina1',
  imports: [CommonModule, FormsModule],
  templateUrl: './pagina1.html',
  styleUrl: './pagina1.css',
})
export class Pagina1 {
  nombre: string = 'Derly';
  
  nuevatarea: string = ''; //esta variable guarda lo escrito en el input
  listatarea: string[] = []; //se define como array de tipo string para agregar las tareas

  cambiarnombre() {
    if (this.nombre === 'Derly') {
      this.nombre = 'Garcia';
    } else {
      this.nombre = 'Derly';
    }
  }

  agregartarea() {
    if (this.nuevatarea.trim() !== '') { //el valor de nueva tarea debe ser diferente a vacio pq despues se agregan valores vacios
      this.listatarea.push(this.nuevatarea); //el push hace que agregue lo que se escribe en el input al array de tareas, o sea la lista
    }
  }
}
