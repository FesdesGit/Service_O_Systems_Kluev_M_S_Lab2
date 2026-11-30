import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, DeleteDateColumn } from 'typeorm';
import { Category } from './category.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 32 })
  sku: string;

  @Column({ length: 200 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'int' })
  quantity: number;

  @ManyToOne(() => Category, { nullable: false })
  category: Category;

  @Column({ nullable: true })
  manufacturer?: string;

  @Column({ nullable: true })
  unit?: string; // "шт", "упаковка" и т.д.

  @Column({ nullable: true })
  imageUrl?: string;

  @Column({ default: 'available' })
  status: string; // "available" | "out_of_stock" | "discontinued"

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  /** Мягкое удаление: запись остаётся в БД, но исключается из обычных запросов */
  @DeleteDateColumn({ nullable: true })
  deletedAt?: Date;
}