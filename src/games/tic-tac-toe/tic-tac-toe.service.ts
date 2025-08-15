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

export class TicTacToeService {
  private readonly BOARD_SIZE = 15;
  private readonly WIN_LENGTH = 5; // Cần 5 ô liên tiếp để thắng

  createNewGame(player1Id: string, player2Id?: string): TicTacToeGameState {
    const board = Array(this.BOARD_SIZE)
      .fill(null)
      .map(() => Array(this.BOARD_SIZE).fill(null));

    return {
      board,
      currentPlayer: 'X',
      player1Id,
      player2Id,
      isGameOver: false,
      isDraw: false,
      moves: 0,
    };
  }

  makeMove(gameState: TicTacToeGameState, position: Position, playerId: string): TicTacToeGameState {
    const newState = JSON.parse(JSON.stringify(gameState));

    // Kiểm tra nước đi hợp lệ
    if (!this.isValidMove(newState, position, playerId)) {
      return gameState; // Nước đi không hợp lệ
    }

    // Thực hiện nước đi
    const playerSymbol = this.getPlayerSymbol(newState, playerId);
    newState.board[position.row][position.col] = playerSymbol;
    newState.moves++;

    // Kiểm tra thắng thua
    const winner = this.checkWinner(newState.board, position);
    if (winner) {
      newState.isGameOver = true;
      newState.winnerId = playerId;
    } else if (this.isBoardFull(newState.board)) {
      newState.isGameOver = true;
      newState.isDraw = true;
    } else {
      // Chuyển lượt
      newState.currentPlayer = newState.currentPlayer === 'X' ? 'O' : 'X';
    }

    return newState;
  }

  private isValidMove(gameState: TicTacToeGameState, position: Position, playerId: string): boolean {
    // Kiểm tra game đã kết thúc chưa
    if (gameState.isGameOver) {
      return false;
    }

    // Kiểm tra vị trí hợp lệ
    if (!this.isValidPosition(position)) {
      return false;
    }

    // Kiểm tra ô có trống không
    if (gameState.board[position.row][position.col] !== null) {
      return false;
    }

    // Kiểm tra đúng lượt chơi
    const playerSymbol = this.getPlayerSymbol(gameState, playerId);
    if (playerSymbol !== gameState.currentPlayer) {
      return false;
    }

    // Kiểm tra player có trong game không
    if (playerId !== gameState.player1Id && playerId !== gameState.player2Id) {
      return false;
    }

    return true;
  }

  private isValidPosition(position: Position): boolean {
    return (
      position.row >= 0 &&
      position.row < this.BOARD_SIZE &&
      position.col >= 0 &&
      position.col < this.BOARD_SIZE
    );
  }

  private getPlayerSymbol(gameState: TicTacToeGameState, playerId: string): string {
    return playerId === gameState.player1Id ? 'X' : 'O';
  }

  private checkWinner(board: (string | null)[][], lastMove: Position): string | null {
    const symbol = board[lastMove.row][lastMove.col];
    if (!symbol) return null;

    // Kiểm tra 4 hướng: ngang, dọc, chéo chính, chéo phụ
    const directions = [
      { row: 0, col: 1 },  // ngang
      { row: 1, col: 0 },  // dọc
      { row: 1, col: 1 },  // chéo chính
      { row: 1, col: -1 }, // chéo phụ
    ];

    for (const direction of directions) {
      const count = this.countInDirection(board, lastMove, direction, symbol);
      if (count >= this.WIN_LENGTH) {
        return symbol;
      }
    }

    return null;
  }

  private countInDirection(
    board: (string | null)[][],
    start: Position,
    direction: { row: number; col: number },
    symbol: string,
  ): number {
    let count = 1; // Bao gồm vị trí hiện tại

    // Đếm về hướng thuận
    let pos = { row: start.row + direction.row, col: start.col + direction.col };
    while (
      this.isValidPosition(pos) &&
      board[pos.row][pos.col] === symbol
    ) {
      count++;
      pos.row += direction.row;
      pos.col += direction.col;
    }

    // Đếm về hướng ngược
    pos = { row: start.row - direction.row, col: start.col - direction.col };
    while (
      this.isValidPosition(pos) &&
      board[pos.row][pos.col] === symbol
    ) {
      count++;
      pos.row -= direction.row;
      pos.col -= direction.col;
    }

    return count;
  }

  private isBoardFull(board: (string | null)[][]): boolean {
    for (let row = 0; row < this.BOARD_SIZE; row++) {
      for (let col = 0; col < this.BOARD_SIZE; col++) {
        if (board[row][col] === null) {
          return false;
        }
      }
    }
    return true;
  }

  getAvailablePositions(board: (string | null)[][]): Position[] {
    const positions: Position[] = [];
    for (let row = 0; row < this.BOARD_SIZE; row++) {
      for (let col = 0; col < this.BOARD_SIZE; col++) {
        if (board[row][col] === null) {
          positions.push({ row, col });
        }
      }
    }
    return positions;
  }

  // AI đơn giản cho chế độ vs Computer
  makeAIMove(gameState: TicTacToeGameState): Position | null {
    const availablePositions = this.getAvailablePositions(gameState.board);
    
    if (availablePositions.length === 0) {
      return null;
    }

    // Strategy đơn giản: ưu tiên vị trí gần center
    const center = Math.floor(this.BOARD_SIZE / 2);
    
    // Tìm vị trí gần center nhất
    let bestPosition = availablePositions[0];
    let minDistance = Math.abs(bestPosition.row - center) + Math.abs(bestPosition.col - center);
    
    for (const pos of availablePositions) {
      const distance = Math.abs(pos.row - center) + Math.abs(pos.col - center);
      if (distance < minDistance) {
        minDistance = distance;
        bestPosition = pos;
      }
    }

    return bestPosition;
  }
}
