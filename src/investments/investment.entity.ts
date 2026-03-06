import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Project } from '../projects/project.entity';

@Entity('investments')
export class Investment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: number;

  @CreateDateColumn()
  date: Date;

  @ManyToOne(() => User, { eager: false, onDelete: 'CASCADE' })
  investor: User;

  @Column()
  investorId: string;

  @ManyToOne(() => Project, { eager: false, onDelete: 'CASCADE' })
  project: Project;

  @Column()
  projectId: string;
}
