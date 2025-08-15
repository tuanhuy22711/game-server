import { User } from '../../users/entities/user.entity';
export declare enum GameType {
    LINE98 = "line98",
    TIC_TAC_TOE = "tic-tac-toe"
}
export declare enum GameStatus {
    WAITING = "waiting",
    IN_PROGRESS = "in-progress",
    COMPLETED = "completed",
    ABANDONED = "abandoned"
}
export declare class GameSession {
    id: string;
    gameType: GameType;
    status: GameStatus;
    player1: User;
    player1Id: string;
    player2: User;
    player2Id: string;
    winner: User;
    winnerId: string;
    gameState: any;
    score: number;
    createdAt: Date;
    updatedAt: Date;
}
