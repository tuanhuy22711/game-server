import { Line98Service } from './line98.service';
import { MakeMoveDto } from './dto/make-move.dto';
import { UsersService } from '../../users/users.service';
export declare class Line98Controller {
    private readonly line98Service;
    private readonly usersService;
    constructor(line98Service: Line98Service, usersService: UsersService);
    newGame(): import("./line98.service").Line98GameState;
    makeMove(makeMoveDto: MakeMoveDto, gameState: any, req: any): Promise<import("./line98.service").Line98GameState>;
    getHighScores(): Promise<import("../../users/entities/user.entity").User[]>;
}
