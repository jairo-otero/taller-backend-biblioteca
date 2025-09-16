import { Controller, Put, Get, Param, Body, Post } from '@nestjs/common';
import { LibroService } from './libro.service';

@Controller('libros')
export class LibroController {
  constructor(private service: LibroService) {}

  @Post()
  create(@Body('titulo') titulo: string) {
    return this.service.create(titulo);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body('titulo') titulo: string) {
    return this.service.update(id, titulo);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.service.findOne(id);
  }
}
