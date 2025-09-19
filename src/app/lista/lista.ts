import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './lista.html',
  styleUrls: ['./lista.css']
})
export class ListaComponent {
  tarefas: string[] = ['Estudar Angular', 'Fazer atividade'];
  novaTarefa: string = '';
  editandoIndex: number | null = null;
  editandoTexto: string = '';

  adicionarTarefa() {
    if (this.novaTarefa.trim() !== '') {
      this.tarefas.push(this.novaTarefa);
      this.novaTarefa = '';
    }
  }

  removerTarefa(index: number) {
    this.tarefas.splice(index, 1);
  }

  editarTarefa(index: number) {
    this.editandoIndex = index;
    this.editandoTexto = this.tarefas[index];
  }

  salvarEdicao() {
    if (this.editandoIndex !== null && this.editandoTexto.trim() !== '') {
      this.tarefas[this.editandoIndex] = this.editandoTexto;
      this.cancelarEdicao();
    }
  }

  cancelarEdicao() {
    this.editandoIndex = null;
    this.editandoTexto = '';
  }
}

export const tarefas = ['Estudar Angular', 'Fazer atividade'];