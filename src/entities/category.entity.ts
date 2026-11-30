import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description?: string;

  /** Родительская категория (null для корневых) */
  @ManyToOne(() => Category, (category) => category.children, { nullable: true })
  parent?: Category | null;

  /** Дочерние категории */
  @OneToMany(() => Category, (category) => category.parent)
  children: Category[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}