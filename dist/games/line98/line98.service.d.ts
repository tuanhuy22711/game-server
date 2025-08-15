export interface Line98GameState {
    board: (number | null)[][];
    score: number;
    nextBalls: number[];
    isGameOver: boolean;
    moves: number;
}
export interface Position {
    row: number;
    col: number;
}
export declare class Line98Service {
    private readonly BOARD_SIZE;
    private readonly BALL_COLORS;
    private readonly BALLS_PER_TURN;
    private readonly MIN_LINE;
    createNewGame(): Line98GameState;
    makeMove(gameState: Line98GameState, from: Position, to: Position): Line98GameState;
    private isValidMove;
    private isValidPosition;
    private hasPath;
    private removeLines;
    private getLineInDirection;
    private checkAllLines;
    private removeMultipleLines;
    private addRandomBalls;
    private addNextBalls;
    private getEmptyCells;
    private generateNextBalls;
    private calculateScore;
    private isGameOver;
}
