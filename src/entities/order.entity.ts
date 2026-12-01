import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { OrderItem } from './order-item.entity';
import { Payment } from './payment.entity';

@Entity()
export class Order { // Таблица заказов пользователей
  @PrimaryGeneratedColumn('uuid')
  id: string;               // Ключ

  @ManyToOne(() => User, { nullable: false })
  customer: User;           // Пользователь, которому принадлежит заказ

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;      // Всего позиций в заказе

  @Column()
  deliveryAddress: string;  // Адрес доставки

  @Column()
  deliveryMethod: string;   // Способ доставки

  @Column({ nullable: true })
  paymentMethod?: string;   // Способ оплаты, если указан

  @Column({ type: 'text', nullable: true })
  comment?: string;         // Комментарий к заказу, если указан

  @Column({ default: 'created' })
  status: string;           // Статус заказа

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items: OrderItem[];       // Позиции заказа

  @OneToMany(() => Payment, (payment) => payment.order)
  payments: Payment[];      // Оплата заказа из таблицы оплат

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;          // Дата создания записи

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;          // Дата последнего изменения записи
}