import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { RefreshToken } from './refresh-token.entity';

@Entity()
export class User { // Таблица пользователей
  @PrimaryGeneratedColumn('uuid')
  id: string;                     // Ключ

  @Column({ unique: true })
  email: string;                  // Почта пользователя

  @Column()
  passwordHash: string;           // Хэш пароля

  @Column()
  fullName: string;               // ФИО пользователя

  @Column({ nullable: true })
  phone?: string;                 // номер телефона, если имеется

  @Column({ nullable: true })
  address?: string;               // адрес пользователя, если имеется

  @Column({ default: 'customer' })
  role: string;                   // роль пользователя: "customer" | "admin"

  @Column({ default: false })
  blocked: boolean;               // является ли заблокированным

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;                // дата создания записи

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;                // дата обновления записи

  @OneToMany(() => RefreshToken, (token) => token.user)
  refreshTokens: RefreshToken[];  // рефреш-токены
}