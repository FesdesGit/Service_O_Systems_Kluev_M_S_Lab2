import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Order } from './order.entity';
import { Product } from './product.entity';

@Entity()
export class OrderItem { // Таблица позиций в заказах
  @PrimaryGeneratedColumn('uuid')
  id: string;       // Ключ

  @ManyToOne(() => Order, (order) => order.items, { nullable: false })
  order: Order;     // Заказ, частью которого - данная позция

  @ManyToOne(() => Product, { nullable: false })
  product: Product; // Товар в позиции

  @Column({ type: 'int' })
  quantity: number; // Количество товара

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;    // Цена позиции, фиксируется во момент оформления заказа

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  subtotal: number; // Количество х Цена
}