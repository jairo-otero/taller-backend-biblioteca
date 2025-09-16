import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { PrestamoService } from './prestamo.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../usuario/usuario.entity';
import { Libro } from '../libro/libro.entity';

@Controller('prestamos')
export class PrestamoController {
  constructor(
    private service: PrestamoService,
    @InjectRepository(Usuario) private usuarioRepo: Repository<Usuario>,
    @InjectRepository(Libro) private libroRepo: Repository<Libro>,
  ) {}

  @Post()
  async create(
    @Body('usuarioId') usuarioId: number,
    @Body('libroId') libroId: number,
  ) {
    const usuario = await this.usuarioRepo.findOneBy({ id: usuarioId });
    const libro = await this.libroRepo.findOneBy({ id: libroId });

    if (!usuario || !libro) {
      return { message: 'Usuario o Libro no encontrado' };
    }

    return this.service.create(usuario, libro);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.service.findOne(id);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
