import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Libro } from './libro.entity';

@Injectable()
export class LibroService {
  constructor(@InjectRepository(Libro) private repo: Repository<Libro>) {}

  create(titulo: string) {
    const libro = this.repo.create({ titulo });
    return this.repo.save(libro);
  }

  update(id: number, titulo: string) {
    return this.repo.update(id, { titulo });
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  findAll() {
    return this.repo.find();
  }
}
