"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicTacToeService = void 0;
class TicTacToeService {
    BOARD_SIZE = 15;
    WIN_LENGTH = 5;
    createNewGame(player1Id, player2Id) {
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
    makeMove(gameState, position, playerId) {
        const newState = JSON.parse(JSON.stringify(gameState));
        if (!this.isValidMove(newState, position, playerId)) {
            return gameState;
        }
        const playerSymbol = this.getPlayerSymbol(newState, playerId);
        newState.board[position.row][position.col] = playerSymbol;
        newState.moves++;
        const winner = this.checkWinner(newState.board, position);
        if (winner) {
            newState.isGameOver = true;
            newState.winnerId = playerId;
        }
        else if (this.isBoardFull(newState.board)) {
            newState.isGameOver = true;
            newState.isDraw = true;
        }
        else {
            newState.currentPlayer = newState.currentPlayer === 'X' ? 'O' : 'X';
        }
        return newState;
    }
    isValidMove(gameState, position, playerId) {
        if (gameState.isGameOver) {
            return false;
        }
        if (!this.isValidPosition(position)) {
            return false;
        }
        if (gameState.board[position.row][position.col] !== null) {
            return false;
        }
        const playerSymbol = this.getPlayerSymbol(gameState, playerId);
        if (playerSymbol !== gameState.currentPlayer) {
            return false;
        }
        if (playerId !== gameState.player1Id && playerId !== gameState.player2Id) {
            return false;
        }
        return true;
    }
    isValidPosition(position) {
        return (position.row >= 0 &&
            position.row < this.BOARD_SIZE &&
            position.col >= 0 &&
            position.col < this.BOARD_SIZE);
    }
    getPlayerSymbol(gameState, playerId) {
        return playerId === gameState.player1Id ? 'X' : 'O';
    }
    checkWinner(board, lastMove) {
        const symbol = board[lastMove.row][lastMove.col];
        if (!symbol)
            return null;
        const directions = [
            { row: 0, col: 1 },
            { row: 1, col: 0 },
            { row: 1, col: 1 },
            { row: 1, col: -1 },
        ];
        for (const direction of directions) {
            const count = this.countInDirection(board, lastMove, direction, symbol);
            if (count >= this.WIN_LENGTH) {
                return symbol;
            }
        }
        return null;
    }
    countInDirection(board, start, direction, symbol) {
        let count = 1;
        let pos = { row: start.row + direction.row, col: start.col + direction.col };
        while (this.isValidPosition(pos) &&
            board[pos.row][pos.col] === symbol) {
            count++;
            pos.row += direction.row;
            pos.col += direction.col;
        }
        pos = { row: start.row - direction.row, col: start.col - direction.col };
        while (this.isValidPosition(pos) &&
            board[pos.row][pos.col] === symbol) {
            count++;
            pos.row -= direction.row;
            pos.col -= direction.col;
        }
        return count;
    }
    isBoardFull(board) {
        for (let row = 0; row < this.BOARD_SIZE; row++) {
            for (let col = 0; col < this.BOARD_SIZE; col++) {
                if (board[row][col] === null) {
                    return false;
                }
            }
        }
        return true;
    }
    getAvailablePositions(board) {
        const positions = [];
        for (let row = 0; row < this.BOARD_SIZE; row++) {
            for (let col = 0; col < this.BOARD_SIZE; col++) {
                if (board[row][col] === null) {
                    positions.push({ row, col });
                }
            }
        }
        return positions;
    }
    makeAIMove(gameState) {
        const availablePositions = this.getAvailablePositions(gameState.board);
        if (availablePositions.length === 0) {
            return null;
        }
        const center = Math.floor(this.BOARD_SIZE / 2);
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
exports.TicTacToeService = TicTacToeService;
//# sourceMappingURL=tic-tac-toe.service.js.map