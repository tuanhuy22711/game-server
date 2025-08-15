export interface TicTacToeGameState {
    board: (string | null)[][];
    currentPlayer: 'X' | 'O';
    player1Id: string;
    player2Id?: string;
    winnerId?: string;
    isGameOver: boolean;
    isDraw: boolean;
    moves: number;
}
export interface Position {
    row: number;
    col: number;
}
export declare class TicTacToeService {
    private readonly BOARD_SIZE;
    private readonly WIN_LENGTH;
    createNewGame(player1Id: string, player2Id?: string): TicTacToeGameState;
    makeMove(gameState: TicTacToeGameState, position: Position, playerId: string): TicTacToeGameState;
    private isValidMove;
    private isValidPosition;
    private getPlayerSymbol;
    private checkWinner;
    private countInDirection;
    private isBoardFull;
    getAvailablePositions(board: (string | null)[][]): Position[];
    makeAIMove(gameState: TicTacToeGameState): Position | null;
}
