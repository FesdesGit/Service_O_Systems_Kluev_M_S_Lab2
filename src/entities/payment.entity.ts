import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Order } from './order.entity';

@Entity('payments')
export class Payment { // Таблица платежей
  @PrimaryGeneratedColumn('uuid')
  id: string;             // Ключ

  @ManyToOne(() => Order, (order) => order.payments, { nullable: false })
  @JoinColumn({ name: 'order_id' })
  order: Order;           // Заказ, к которому относится платёж

  @Column({ name: 'transaction_id', nullable: true })
  transactionId?: string; // Идентификатор транзакции в платёжной системе, если указан

  @Column({ default: 'pending' })
  status: string;         // Статус платежа: pending | success | failed

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;         // Сумма платежа

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;        // Дата создания записи
}