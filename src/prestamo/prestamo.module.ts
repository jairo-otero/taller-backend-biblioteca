import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Prestamo } from './prestamo.entity';
import { PrestamoService } from './prestamo.service';
import { PrestamoController } from './prestamo.controller';
import { Usuario } from '../usuario/usuario.entity';
import { Libro } from '../libro/libro.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Prestamo, Usuario, Libro])],
  providers: [PrestamoService],
  controllers: [PrestamoController],
})
export class PrestamoModule {}
