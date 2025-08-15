import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    create(createUserDto: CreateUserDto): Promise<User>;
    findOne(id: string): Promise<User | null>;
    findByUsername(username: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findByUsernameOrEmail(usernameOrEmail: string): Promise<User | null>;
    updateLine98HighScore(userId: string, score: number): Promise<User | null>;
    updateTicTacToeStats(userId: string, result: 'win' | 'loss' | 'draw'): Promise<User | null>;
    getLeaderboard(): Promise<User[]>;
}
