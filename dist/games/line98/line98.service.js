"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Line98Service = void 0;
class Line98Service {
    BOARD_SIZE = 9;
    BALL_COLORS = 5;
    BALLS_PER_TURN = 3;
    MIN_LINE = 5;
    createNewGame() {
        const board = Array(this.BOARD_SIZE)
            .fill(null)
            .map(() => Array(this.BOARD_SIZE).fill(null));
        this.addRandomBalls(board, 5);
        return {
            board,
            score: 0,
            nextBalls: this.generateNextBalls(),
            isGameOver: false,
            moves: 0,
        };
    }
    makeMove(gameState, from, to) {
        const newState = JSON.parse(JSON.stringify(gameState));
        if (!this.isValidMove(newState.board, from, to)) {
            return gameState;
        }
        newState.board[to.row][to.col] = newState.board[from.row][from.col];
        newState.board[from.row][from.col] = null;
        newState.moves++;
        const linesRemoved = this.removeLines(newState.board, to);
        newState.score += this.calculateScore(linesRemoved);
        if (linesRemoved.length === 0) {
            this.addNextBalls(newState);
            newState.nextBalls = this.generateNextBalls();
            const additionalLines = this.checkAllLines(newState.board);
            if (additionalLines.length > 0) {
                this.removeMultipleLines(newState.board, additionalLines);
                newState.score += this.calculateScore(additionalLines);
            }
        }
        newState.isGameOver = this.isGameOver(newState.board);
        return newState;
    }
    isValidMove(board, from, to) {
        if (!this.isValidPosition(from) || !this.isValidPosition(to)) {
            return false;
        }
        if (board[from.row][from.col] === null) {
            return false;
        }
        if (board[to.row][to.col] !== null) {
            return false;
        }
        return this.hasPath(board, from, to);
    }
    isValidPosition(pos) {
        return pos.row >= 0 && pos.row < this.BOARD_SIZE && pos.col >= 0 && pos.col < this.BOARD_SIZE;
    }
    hasPath(board, from, to) {
        const visited = Array(this.BOARD_SIZE)
            .fill(null)
            .map(() => Array(this.BOARD_SIZE).fill(false));
        const queue = [from];
        visited[from.row][from.col] = true;
        const directions = [
            { row: -1, col: 0 },
            { row: 1, col: 0 },
            { row: 0, col: -1 },
            { row: 0, col: 1 },
        ];
        while (queue.length > 0) {
            const current = queue.shift();
            if (current.row === to.row && current.col === to.col) {
                return true;
            }
            for (const dir of directions) {
                const newRow = current.row + dir.row;
                const newCol = current.col + dir.col;
                const newPos = { row: newRow, col: newCol };
                if (this.isValidPosition(newPos) &&
                    !visited[newRow][newCol] &&
                    board[newRow][newCol] === null) {
                    visited[newRow][newCol] = true;
                    queue.push(newPos);
                }
            }
        }
        return false;
    }
    removeLines(board, lastMove) {
        const lines = [];
        const ballColor = board[lastMove.row][lastMove.col];
        if (ballColor === null)
            return lines;
        const directions = [
            { row: 0, col: 1 },
            { row: 1, col: 0 },
            { row: 1, col: 1 },
            { row: 1, col: -1 },
        ];
        for (const direction of directions) {
            const line = this.getLineInDirection(board, lastMove, direction, ballColor);
            if (line.length >= this.MIN_LINE) {
                lines.push(line);
            }
        }
        for (const line of lines) {
            for (const pos of line) {
                board[pos.row][pos.col] = null;
            }
        }
        return lines;
    }
    getLineInDirection(board, start, direction, ballColor) {
        const line = [start];
        let pos = { row: start.row + direction.row, col: start.col + direction.col };
        while (this.isValidPosition(pos) &&
            board[pos.row][pos.col] === ballColor) {
            line.push({ ...pos });
            pos.row += direction.row;
            pos.col += direction.col;
        }
        pos = { row: start.row - direction.row, col: start.col - direction.col };
        while (this.isValidPosition(pos) &&
            board[pos.row][pos.col] === ballColor) {
            line.unshift({ ...pos });
            pos.row -= direction.row;
            pos.col -= direction.col;
        }
        return line;
    }
    checkAllLines(board) {
        const allLines = [];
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
    removeMultipleLines(board, lines) {
        for (const line of lines) {
            for (const pos of line) {
                board[pos.row][pos.col] = null;
            }
        }
    }
    addRandomBalls(board, count) {
        const emptyCells = this.getEmptyCells(board);
        const ballsToAdd = Math.min(count, emptyCells.length);
        for (let i = 0; i < ballsToAdd; i++) {
            const randomIndex = Math.floor(Math.random() * emptyCells.length);
            const pos = emptyCells.splice(randomIndex, 1)[0];
            board[pos.row][pos.col] = Math.floor(Math.random() * this.BALL_COLORS) + 1;
        }
    }
    addNextBalls(gameState) {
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
    getEmptyCells(board) {
        const emptyCells = [];
        for (let row = 0; row < this.BOARD_SIZE; row++) {
            for (let col = 0; col < this.BOARD_SIZE; col++) {
                if (board[row][col] === null) {
                    emptyCells.push({ row, col });
                }
            }
        }
        return emptyCells;
    }
    generateNextBalls() {
        return Array(this.BALLS_PER_TURN)
            .fill(0)
            .map(() => Math.floor(Math.random() * this.BALL_COLORS) + 1);
    }
    calculateScore(lines) {
        let score = 0;
        for (const line of lines) {
            score += line.length * line.length * 10;
        }
        return score;
    }
    isGameOver(board) {
        return this.getEmptyCells(board).length === 0;
    }
}
exports.Line98Service = Line98Service;
//# sourceMappingURL=line98.service.js.map