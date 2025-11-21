// pages/crud/crud.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DbService, Registro } from '../../services/db';

@Component({
  selector: 'app-crud',
  standalone: true,            // <- IMPORTANTE
  imports: [
    CommonModule,
    FormsModule                  // <- ngModel viene de aquí
  ],
  templateUrl: './crud.html',
  styleUrls: ['./crud.css']
})
export class CrudComponent {
  registros: Registro[] = [];
  registroSeleccionado: Registro | null = null;
  nuevoNombre = '';
  nuevaDescripcion = '';

  constructor(private db: DbService) {
    this.cargarRegistros();
  }

  cargarRegistros() {
    this.registros = this.db.getAll();
  }

  seleccionar(id: number) {
    this.registroSeleccionado = this.db.getOne(id) || null;
  }

  agregar() {
    if (!this.nuevoNombre.trim()) return;
    this.db.add({ nombre: this.nuevoNombre, descripcion: this.nuevaDescripcion });
    this.nuevoNombre = '';
    this.nuevaDescripcion = '';
    this.cargarRegistros();
  }

  editar() {
    if (!this.registroSeleccionado) return;
    this.db.update(this.registroSeleccionado.id, {
      nombre: this.registroSeleccionado.nombre,
      descripcion: this.registroSeleccionado.descripcion
    });
    this.cargarRegistros();
  }

  eliminar(id: number) {
    this.db.delete(id);
    this.registroSeleccionado = null;
    this.cargarRegistros();
  }
}
