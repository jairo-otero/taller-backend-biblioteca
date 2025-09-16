import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prestamo } from './prestamo.entity';
import { Usuario } from '../usuario/usuario.entity';
import { Libro } from '../libro/libro.entity';

@Injectable()
export class PrestamoService {
  constructor(@InjectRepository(Prestamo) private repo: Repository<Prestamo>) {}

  create(usuario: Usuario, libro: Libro) {
    const prestamo = this.repo.create({
      usuario,
      libro,
      fecha_prestamo: new Date(),
    });
    return this.repo.save(prestamo);
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['usuario', 'libro'],
    });
  }

  findAll() {
    return this.repo.find({ relations: ['usuario', 'libro'] });
  }
}
