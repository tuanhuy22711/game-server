import { TicTacToeService } from './tic-tac-toe.service';
import { MakeMoveDto, CreateGameDto } from './dto/tic-tac-toe.dto';
import { UsersService } from '../../users/users.service';
export declare class TicTacToeController {
    private readonly ticTacToeService;
    private readonly usersService;
    constructor(ticTacToeService: TicTacToeService, usersService: UsersService);
    newGame(createGameDto: CreateGameDto, req: any): import("./tic-tac-toe.service").TicTacToeGameState;
    makeMove(makeMoveDto: MakeMoveDto, gameState: any, req: any): Promise<import("./tic-tac-toe.service").TicTacToeGameState>;
    getStats(): Promise<import("../../users/entities/user.entity").User[]>;
}
