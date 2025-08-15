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
exports.MakeMoveDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class MakeMoveDto {
    fromRow;
    fromCol;
    toRow;
    toCol;
}
exports.MakeMoveDto = MakeMoveDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hàng của vị trí bắt đầu (0-8)',
        example: 2,
        minimum: 0,
        maximum: 8,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(8),
    __metadata("design:type", Number)
], MakeMoveDto.prototype, "fromRow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cột của vị trí bắt đầu (0-8)',
        example: 3,
        minimum: 0,
        maximum: 8,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(8),
    __metadata("design:type", Number)
], MakeMoveDto.prototype, "fromCol", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hàng của vị trí đích (0-8)',
        example: 5,
        minimum: 0,
        maximum: 8,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(8),
    __metadata("design:type", Number)
], MakeMoveDto.prototype, "toRow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cột của vị trí đích (0-8)',
        example: 7,
        minimum: 0,
        maximum: 8,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(8),
    __metadata("design:type", Number)
], MakeMoveDto.prototype, "toCol", void 0);
//# sourceMappingURL=make-move.dto.js.map