import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { UsuarioService } from './usuario.service';

@Controller('usuarios')
export class UsuarioController {
  constructor(private service: UsuarioService) {}

  @Post()
  create(@Body('nombre') nombre: string) {
    return this.service.create(nombre);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(id);
  }
}
