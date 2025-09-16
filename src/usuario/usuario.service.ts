import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';

@Injectable()
export class UsuarioService {
  constructor(@InjectRepository(Usuario) private repo: Repository<Usuario>) {}

  create(nombre: string) {
    const usuario = this.repo.create({ nombre });
    return this.repo.save(usuario);
  }

  findAll() {
    return this.repo.find();
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
