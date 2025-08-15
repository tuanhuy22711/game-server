import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { username, email, password } = createUserDto;

    // Kiểm tra xem username hoặc email đã tồn tại chưa
    const existingUser = await this.usersRepository.findOne({
      where: [{ username }, { email }],
    });

    if (existingUser) {
      throw new ConflictException('Username hoặc email đã tồn tại');
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = this.usersRepository.create({
      username,
      email,
      password: hashedPassword,
    });

    return this.usersRepository.save(user);
  }

  async findOne(id: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { username } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findByUsernameOrEmail(usernameOrEmail: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: [
        { username: usernameOrEmail },
        { email: usernameOrEmail },
      ],
    });
  }

  async updateLine98HighScore(userId: string, score: number): Promise<User | null> {
    const user = await this.findOne(userId);
    if (user && score > user.line98HighScore) {
      user.line98HighScore = score;
      return this.usersRepository.save(user);
    }
    return user;
  }

  async updateTicTacToeStats(userId: string, result: 'win' | 'loss' | 'draw'): Promise<User | null> {
    const user = await this.findOne(userId);
    if (user) {
      switch (result) {
        case 'win':
          user.ticTacToeWins++;
          break;
        case 'loss':
          user.ticTacToeLosses++;
          break;
        case 'draw':
          user.ticTacToeDraws++;
          break;
      }
      return this.usersRepository.save(user);
    }
    return user;
  }

  async getLeaderboard(): Promise<User[]> {
    return this.usersRepository.find({
      select: ['id', 'username', 'line98HighScore', 'ticTacToeWins', 'ticTacToeLosses', 'ticTacToeDraws'],
      order: { line98HighScore: 'DESC' },
      take: 10,
    });
  }
}
