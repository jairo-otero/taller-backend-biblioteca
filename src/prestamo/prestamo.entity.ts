import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { Usuario } from '../usuario/usuario.entity';
import { Libro } from '../libro/libro.entity';

@Entity()
export class Prestamo {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Usuario, (usuario) => usuario.prestamos)
  usuario: Usuario;

  @ManyToOne(() => Libro, (libro) => libro.prestamos)
  libro: Libro;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha_prestamo: Date;
}
