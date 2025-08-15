import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: any;
            username: any;
            email: any;
            line98HighScore: any;
            ticTacToeWins: any;
            ticTacToeLosses: any;
            ticTacToeDraws: any;
        };
    }>;
}
