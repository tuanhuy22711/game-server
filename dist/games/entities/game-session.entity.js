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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameSession = exports.GameStatus = exports.GameType = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../users/entities/user.entity");
var GameType;
(function (GameType) {
    GameType["LINE98"] = "line98";
    GameType["TIC_TAC_TOE"] = "tic-tac-toe";
})(GameType || (exports.GameType = GameType = {}));
var GameStatus;
(function (GameStatus) {
    GameStatus["WAITING"] = "waiting";
    GameStatus["IN_PROGRESS"] = "in-progress";
    GameStatus["COMPLETED"] = "completed";
    GameStatus["ABANDONED"] = "abandoned";
})(GameStatus || (exports.GameStatus = GameStatus = {}));
let GameSession = class GameSession {
    id;
    gameType;
    status;
    player1;
    player1Id;
    player2;
    player2Id;
    winner;
    winnerId;
    gameState;
    score;
    createdAt;
    updatedAt;
};
exports.GameSession = GameSession;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], GameSession.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        enum: GameType,
    }),
    __metadata("design:type", String)
], GameSession.prototype, "gameType", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        enum: GameStatus,
        default: GameStatus.WAITING,
    }),
    __metadata("design:type", String)
], GameSession.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'player1_id' }),
    __metadata("design:type", user_entity_1.User)
], GameSession.prototype, "player1", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'player1_id' }),
    __metadata("design:type", String)
], GameSession.prototype, "player1Id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'player2_id' }),
    __metadata("design:type", user_entity_1.User)
], GameSession.prototype, "player2", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'player2_id', nullable: true }),
    __metadata("design:type", String)
], GameSession.prototype, "player2Id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'winner_id' }),
    __metadata("design:type", user_entity_1.User)
], GameSession.prototype, "winner", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'winner_id', nullable: true }),
    __metadata("design:type", String)
], GameSession.prototype, "winnerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], GameSession.prototype, "gameState", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], GameSession.prototype, "score", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], GameSession.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], GameSession.prototype, "updatedAt", void 0);
exports.GameSession = GameSession = __decorate([
    (0, typeorm_1.Entity)('game_sessions')
], GameSession);
//# sourceMappingURL=game-session.entity.js.map