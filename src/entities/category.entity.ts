import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';

@Entity()
export class Category { // Таблица существующих категорий товаров
  @PrimaryGeneratedColumn('uuid')
  id: string;                 // Ключ 

  @Column()
  name: string;               // Название категории

  @Column({ nullable: true })
  description?: string;       // Описание категории

  @ManyToOne(() => Category, (category) => category.children, { nullable: true })
  parent?: Category | null;   // Родитель категории (null для корневых)

  @OneToMany(() => Category, (category) => category.parent)
  children: Category[];       // Дети родительской категории

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;            // Дата создания категории
}