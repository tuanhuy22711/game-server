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
exports.CreateGameDto = exports.MakeMoveDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class MakeMoveDto {
    row;
    col;
}
exports.MakeMoveDto = MakeMoveDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hàng của vị trí đặt (0-14)',
        example: 7,
        minimum: 0,
        maximum: 14,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(14),
    __metadata("design:type", Number)
], MakeMoveDto.prototype, "row", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cột của vị trí đặt (0-14)',
        example: 7,
        minimum: 0,
        maximum: 14,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(14),
    __metadata("design:type", Number)
], MakeMoveDto.prototype, "col", void 0);
class CreateGameDto {
    player2Id;
}
exports.CreateGameDto = CreateGameDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID của người chơi thứ 2 (để trống nếu chơi với AI)',
        example: 'uuid-player-2',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateGameDto.prototype, "player2Id", void 0);
//# sourceMappingURL=tic-tac-toe.dto.js.map