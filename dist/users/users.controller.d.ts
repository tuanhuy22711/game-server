import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    register(createUserDto: CreateUserDto): Promise<{
        id: string;
        username: string;
        email: string;
        line98HighScore: number;
        ticTacToeWins: number;
        ticTacToeLosses: number;
        ticTacToeDraws: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getProfile(req: any): Promise<{
        id: string;
        username: string;
        email: string;
        line98HighScore: number;
        ticTacToeWins: number;
        ticTacToeLosses: number;
        ticTacToeDraws: number;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    getLeaderboard(): Promise<import("./entities/user.entity").User[]>;
}
