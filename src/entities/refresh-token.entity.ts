import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('refresh_tokens')
export class RefreshToken { // Таблица рефреш-токенов
  @PrimaryGeneratedColumn('uuid')
  id: string;       // Ключ

  @ManyToOne(() => User, (user) => user.refreshTokens, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;       // Владелец токена

  @Column({ unique: true, length: 512 })
  token: string;    // refresh-токен

  @Column({ name: 'expires_at', type: 'timestamp' })
  expiresAt: Date;  // Срок действия

  @Column({ default: false })
  revoked: boolean; // Признак отзыва (logout)
}