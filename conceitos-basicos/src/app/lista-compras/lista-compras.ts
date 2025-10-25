import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemLista } from './item-lista';

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule],
  templateUrl: './lista-compras.html',
  styleUrl: './lista-compras.scss',
})
export class ListaCompras {
  newItem: string = "";
  lista: ItemLista[] = [];

  addItem() {
    if(this.newItem) {
      this.lista.push(
        { id: this.lista.length + 1, nome: this.newItem, comprado: false }
      );

      this.newItem = "";

      console.table(this.lista);
    }
  }

  itemBuyed() {
    this.lista.sort((a, b) => {
      const compradoDiff = Number(a.comprado) - Number(b.comprado);
      if (compradoDiff !== 0) {
        return compradoDiff;
      }

      return a.id! - b.id!;
    });

    console.log("Reordenado");
    console.table(this.lista);
  }

  clearList() {
    this.lista = [];
  }
}
