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
exports.Line98Controller = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const line98_service_1 = require("./line98.service");
const make_move_dto_1 = require("./dto/make-move.dto");
const jwt_auth_guard_1 = require("../../auth/guards/jwt-auth.guard");
const users_service_1 = require("../../users/users.service");
let Line98Controller = class Line98Controller {
    line98Service;
    usersService;
    constructor(line98Service, usersService) {
        this.line98Service = line98Service;
        this.usersService = usersService;
    }
    newGame() {
        return this.line98Service.createNewGame();
    }
    async makeMove(makeMoveDto, gameState, req) {
        const from = { row: makeMoveDto.fromRow, col: makeMoveDto.fromCol };
        const to = { row: makeMoveDto.toRow, col: makeMoveDto.toCol };
        const newGameState = this.line98Service.makeMove(gameState, from, to);
        if (newGameState.isGameOver && newGameState.score > 0) {
            await this.usersService.updateLine98HighScore(req.user.sub, newGameState.score);
        }
        return newGameState;
    }
    async getHighScores() {
        return this.usersService.getLeaderboard();
    }
};
exports.Line98Controller = Line98Controller;
__decorate([
    (0, common_1.Post)('new'),
    (0, swagger_1.ApiOperation)({ summary: 'Tạo game Line 98 mới' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Game được tạo thành công' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Line98Controller.prototype, "newGame", null);
__decorate([
    (0, common_1.Post)('move'),
    (0, swagger_1.ApiOperation)({ summary: 'Thực hiện nước đi trong game Line 98' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Nước đi thành công' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Nước đi không hợp lệ' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Body)('gameState')),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [make_move_dto_1.MakeMoveDto, Object, Object]),
    __metadata("design:returntype", Promise)
], Line98Controller.prototype, "makeMove", null);
__decorate([
    (0, common_1.Get)('high-scores'),
    (0, swagger_1.ApiOperation)({ summary: 'Lấy top high scores Line 98' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Danh sách high scores' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], Line98Controller.prototype, "getHighScores", null);
exports.Line98Controller = Line98Controller = __decorate([
    (0, swagger_1.ApiTags)('line98'),
    (0, common_1.Controller)('games/line98'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [line98_service_1.Line98Service,
        users_service_1.UsersService])
], Line98Controller);
//# sourceMappingURL=line98.controller.js.map