import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Category } from './category.entity';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  budget: number;

  @ManyToOne(() => Category, {
    eager: true,
    onDelete: 'SET NULL',
    nullable: true,
  })
  category: Category;

  @Column({ nullable: true })
  categoryId: string;

  @ManyToOne(() => User, { eager: false, onDelete: 'CASCADE' })
  owner: User;

  @Column()
  ownerId: string;
}
