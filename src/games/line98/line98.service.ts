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

export class Line98Service {
  private readonly BOARD_SIZE = 9;
  private readonly BALL_COLORS = 5; // 5 màu bóng (1-5)
  private readonly BALLS_PER_TURN = 3;
  private readonly MIN_LINE = 5; // Tối thiểu 5 bóng liên tiếp để xóa

  createNewGame(): Line98GameState {
    const board = Array(this.BOARD_SIZE)
      .fill(null)
      .map(() => Array(this.BOARD_SIZE).fill(null));

    // Đặt 5 bóng ngẫu nhiên ban đầu
    this.addRandomBalls(board, 5);

    return {
      board,
      score: 0,
      nextBalls: this.generateNextBalls(),
      isGameOver: false,
      moves: 0,
    };
  }

  makeMove(gameState: Line98GameState, from: Position, to: Position): Line98GameState {
    const newState = JSON.parse(JSON.stringify(gameState));

    // Kiểm tra nước đi hợp lệ
    if (!this.isValidMove(newState.board, from, to)) {
      return gameState; // Nước đi không hợp lệ
    }

    // Di chuyển bóng
    newState.board[to.row][to.col] = newState.board[from.row][from.col];
    newState.board[from.row][from.col] = null;
    newState.moves++;

    // Kiểm tra và xóa các đường line
    const linesRemoved = this.removeLines(newState.board, to);
    newState.score += this.calculateScore(linesRemoved);

    // Nếu không xóa được line nào, thêm bóng mới
    if (linesRemoved.length === 0) {
      this.addNextBalls(newState);
      newState.nextBalls = this.generateNextBalls();

      // Kiểm tra và xóa line sau khi thêm bóng mới
      const additionalLines = this.checkAllLines(newState.board);
      if (additionalLines.length > 0) {
        this.removeMultipleLines(newState.board, additionalLines);
        newState.score += this.calculateScore(additionalLines);
      }
    }

    // Kiểm tra game over
    newState.isGameOver = this.isGameOver(newState.board);

    return newState;
  }

  private isValidMove(board: (number | null)[][], from: Position, to: Position): boolean {
    // Kiểm tra vị trí từ và đến có hợp lệ
    if (!this.isValidPosition(from) || !this.isValidPosition(to)) {
      return false;
    }

    // Kiểm tra có bóng tại vị trí từ
    if (board[from.row][from.col] === null) {
      return false;
    }

    // Kiểm tra vị trí đến có trống
    if (board[to.row][to.col] !== null) {
      return false;
    }

    // Kiểm tra đường đi (BFS)
    return this.hasPath(board, from, to);
  }

  private isValidPosition(pos: Position): boolean {
    return pos.row >= 0 && pos.row < this.BOARD_SIZE && pos.col >= 0 && pos.col < this.BOARD_SIZE;
  }

  private hasPath(board: (number | null)[][], from: Position, to: Position): boolean {
    const visited = Array(this.BOARD_SIZE)
      .fill(null)
      .map(() => Array(this.BOARD_SIZE).fill(false));

    const queue: Position[] = [from];
    visited[from.row][from.col] = true;

    const directions = [
      { row: -1, col: 0 }, // lên
      { row: 1, col: 0 },  // xuống
      { row: 0, col: -1 }, // trái
      { row: 0, col: 1 },  // phải
    ];

    while (queue.length > 0) {
      const current = queue.shift()!;

      if (current.row === to.row && current.col === to.col) {
        return true;
      }

      for (const dir of directions) {
        const newRow = current.row + dir.row;
        const newCol = current.col + dir.col;
        const newPos = { row: newRow, col: newCol };

        if (
          this.isValidPosition(newPos) &&
          !visited[newRow][newCol] &&
          board[newRow][newCol] === null
        ) {
          visited[newRow][newCol] = true;
          queue.push(newPos);
        }
      }
    }

    return false;
  }

  private removeLines(board: (number | null)[][], lastMove: Position): Position[][] {
    const lines: Position[][] = [];
    const ballColor = board[lastMove.row][lastMove.col];

    if (ballColor === null) return lines;

    // Kiểm tra 4 hướng: ngang, dọc, chéo chính, chéo phụ
    const directions = [
      { row: 0, col: 1 },  // ngang
      { row: 1, col: 0 },  // dọc
      { row: 1, col: 1 },  // chéo chính
      { row: 1, col: -1 }, // chéo phụ
    ];

    for (const direction of directions) {
      const line = this.getLineInDirection(board, lastMove, direction, ballColor);
      if (line.length >= this.MIN_LINE) {
        lines.push(line);
      }
    }

    // Xóa các bóng trong line
    for (const line of lines) {
      for (const pos of line) {
        board[pos.row][pos.col] = null;
      }
    }

    return lines;
  }

  private getLineInDirection(
    board: (number | null)[][],
    start: Position,
    direction: { row: number; col: number },
    ballColor: number,
  ): Position[] {
    const line: Position[] = [start];

    // Đi về hướng thuận
    let pos = { row: start.row + direction.row, col: start.col + direction.col };
    while (
      this.isValidPosition(pos) &&
      board[pos.row][pos.col] === ballColor
    ) {
      line.push({ ...pos });
      pos.row += direction.row;
      pos.col += direction.col;
    }

    // Đi về hướng ngược
    pos = { row: start.row - direction.row, col: start.col - direction.col };
    while (
      this.isValidPosition(pos) &&
      board[pos.row][pos.col] === ballColor
    ) {
      line.unshift({ ...pos });
      pos.row -= direction.row;
      pos.col -= direction.col;
    }

    return line;
  }

  private checkAllLines(board: (number | null)[][]): Position[][] {
    const allLines: Position[][] = [];

    for (let row = 0; row < this.BOARD_SIZE; row++) {
      for (let col = 0; col < this.BOARD_SIZE; col++) {
        if (board[row][col] !== null) {
          const lines = this.removeLines(board, { row, col });
          allLines.push(...lines);
        }
      }
    }

    return allLines;
  }

  private removeMultipleLines(board: (number | null)[][], lines: Position[][]) {
    for (const line of lines) {
      for (const pos of line) {
        board[pos.row][pos.col] = null;
      }
    }
  }

  private addRandomBalls(board: (number | null)[][], count: number): void {
    const emptyCells = this.getEmptyCells(board);
    const ballsToAdd = Math.min(count, emptyCells.length);

    for (let i = 0; i < ballsToAdd; i++) {
      const randomIndex = Math.floor(Math.random() * emptyCells.length);
      const pos = emptyCells.splice(randomIndex, 1)[0];
      board[pos.row][pos.col] = Math.floor(Math.random() * this.BALL_COLORS) + 1;
    }
  }

  private addNextBalls(gameState: Line98GameState): void {
    const emptyCells = this.getEmptyCells(gameState.board);
    const ballsToAdd = Math.min(this.BALLS_PER_TURN, emptyCells.length);

    for (let i = 0; i < ballsToAdd; i++) {
      if (gameState.nextBalls[i] && emptyCells.length > 0) {
        const randomIndex = Math.floor(Math.random() * emptyCells.length);
        const pos = emptyCells.splice(randomIndex, 1)[0];
        gameState.board[pos.row][pos.col] = gameState.nextBalls[i];
      }
    }
  }

  private getEmptyCells(board: (number | null)[][]): Position[] {
    const emptyCells: Position[] = [];
    for (let row = 0; row < this.BOARD_SIZE; row++) {
      for (let col = 0; col < this.BOARD_SIZE; col++) {
        if (board[row][col] === null) {
          emptyCells.push({ row, col });
        }
      }
    }
    return emptyCells;
  }

  private generateNextBalls(): number[] {
    return Array(this.BALLS_PER_TURN)
      .fill(0)
      .map(() => Math.floor(Math.random() * this.BALL_COLORS) + 1);
  }

  private calculateScore(lines: Position[][]): number {
    let score = 0;
    for (const line of lines) {
      // Điểm = số bóng^2 * 10
      score += line.length * line.length * 10;
    }
    return score;
  }

  private isGameOver(board: (number | null)[][]): boolean {
    return this.getEmptyCells(board).length === 0;
  }
}
