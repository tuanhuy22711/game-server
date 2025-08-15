import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum GameType {
  LINE98 = 'line98',
  TIC_TAC_TOE = 'tic-tac-toe',
}

export enum GameStatus {
  WAITING = 'waiting',
  IN_PROGRESS = 'in-progress',
  COMPLETED = 'completed',
  ABANDONED = 'abandoned',
}

@Entity('game_sessions')
export class GameSession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    enum: GameType,
  })
  gameType: GameType;

  @Column({
    type: 'varchar',
    enum: GameStatus,
    default: GameStatus.WAITING,
  })
  status: GameStatus;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'player1_id' })
  player1: User;

  @Column({ name: 'player1_id' })
  player1Id: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'player2_id' })
  player2: User;

  @Column({ name: 'player2_id', nullable: true })
  player2Id: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'winner_id' })
  winner: User;

  @Column({ name: 'winner_id', nullable: true })
  winnerId: string;

  @Column({ type: 'json', nullable: true })
  gameState: any;

  @Column({ nullable: true })
  score: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
