"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicTacToeModule = void 0;
const common_1 = require("@nestjs/common");
const tic_tac_toe_controller_1 = require("./tic-tac-toe.controller");
const tic_tac_toe_service_1 = require("./tic-tac-toe.service");
const users_module_1 = require("../../users/users.module");
let TicTacToeModule = class TicTacToeModule {
};
exports.TicTacToeModule = TicTacToeModule;
exports.TicTacToeModule = TicTacToeModule = __decorate([
    (0, common_1.Module)({
        imports: [users_module_1.UsersModule],
        controllers: [tic_tac_toe_controller_1.TicTacToeController],
        providers: [tic_tac_toe_service_1.TicTacToeService],
        exports: [tic_tac_toe_service_1.TicTacToeService],
    })
], TicTacToeModule);
//# sourceMappingURL=tic-tac-toe.module.js.map