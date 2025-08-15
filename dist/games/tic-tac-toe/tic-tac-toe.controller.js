"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicTacToeController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const tic_tac_toe_service_1 = require("./tic-tac-toe.service");
const tic_tac_toe_dto_1 = require("./dto/tic-tac-toe.dto");
const jwt_auth_guard_1 = require("../../auth/guards/jwt-auth.guard");
const users_service_1 = require("../../users/users.service");
let TicTacToeController = class TicTacToeController {
    ticTacToeService;
    usersService;
    constructor(ticTacToeService, usersService) {
        this.ticTacToeService = ticTacToeService;
        this.usersService = usersService;
    }
    newGame(createGameDto, req) {
        return this.ticTacToeService.createNewGame(req.user.sub, createGameDto.player2Id);
    }
    async makeMove(makeMoveDto, gameState, req) {
        const position = { row: makeMoveDto.row, col: makeMoveDto.col };
        let newGameState = this.ticTacToeService.makeMove(gameState, position, req.user.sub);
        if (!gameState.player2Id && !newGameState.isGameOver) {
            const aiPosition = this.ticTacToeService.makeAIMove(newGameState);
            if (aiPosition) {
                newGameState = this.ticTacToeService.makeMove(newGameState, aiPosition, 'AI');
            }
        }
        if (newGameState.isGameOver) {
            if (newGameState.isDraw) {
                await this.usersService.updateTicTacToeStats(req.user.sub, 'draw');
                if (newGameState.player2Id) {
                    await this.usersService.updateTicTacToeStats(newGameState.player2Id, 'draw');
                }
            }
            else if (newGameState.winnerId === req.user.sub) {
                await this.usersService.updateTicTacToeStats(req.user.sub, 'win');
                if (newGameState.player2Id) {
                    await this.usersService.updateTicTacToeStats(newGameState.player2Id, 'loss');
                }
            }
            else if (newGameState.player2Id) {
                await this.usersService.updateTicTacToeStats(req.user.sub, 'loss');
                await this.usersService.updateTicTacToeStats(newGameState.player2Id, 'win');
            }
        }
        return newGameState;
    }
    async getStats() {
        return this.usersService.getLeaderboard();
    }
};
exports.TicTacToeController = TicTacToeController;
__decorate([
    (0, common_1.Post)('new'),
    (0, swagger_1.ApiOperation)({ summary: 'Tạo game Tic-Tac-Toe mới' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Game được tạo thành công' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tic_tac_toe_dto_1.CreateGameDto, Object]),
    __metadata("design:returntype", void 0)
], TicTacToeController.prototype, "newGame", null);
__decorate([
    (0, common_1.Post)('move'),
    (0, swagger_1.ApiOperation)({ summary: 'Thực hiện nước đi trong game Tic-Tac-Toe' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Nước đi thành công' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Nước đi không hợp lệ' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Body)('gameState')),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tic_tac_toe_dto_1.MakeMoveDto, Object, Object]),
    __metadata("design:returntype", Promise)
], TicTacToeController.prototype, "makeMove", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, swagger_1.ApiOperation)({ summary: 'Lấy thống kê Tic-Tac-Toe của tất cả người chơi' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Thống kê game' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TicTacToeController.prototype, "getStats", null);
exports.TicTacToeController = TicTacToeController = __decorate([
    (0, swagger_1.ApiTags)('tic-tac-toe'),
    (0, common_1.Controller)('games/tic-tac-toe'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [tic_tac_toe_service_1.TicTacToeService,
        users_service_1.UsersService])
], TicTacToeController);
//# sourceMappingURL=tic-tac-toe.controller.js.map