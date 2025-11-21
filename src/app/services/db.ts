import { Injectable } from '@angular/core';

export interface Registro {
  id: number;
  nombre: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class DbService {

  private data: Registro[] = [
    { id: 1, nombre: 'Registro 1', descripcion: 'Descripción 1' },
    { id: 2, nombre: 'Registro 2', descripcion: 'Descripción 2' }
  ];

  private nextId = 3;

  constructor() { }

  getAll() {
    return this.data;
  }

  getOne(id: number) {
    return this.data.find(r => r.id === id);
  }

  add(registro: Omit<Registro, 'id'>) {
    this.data.push({
      id: this.nextId++,
      ...registro
    });
  }

  update(id: number, updated: Partial<Registro>) {
    const index = this.data.findIndex(r => r.id === id);
    if (index > -1) {
      this.data[index] = { ...this.data[index], ...updated };
    }
  }

  delete(id: number) {
    this.data = this.data.filter(r => r.id !== id);
  }
}
