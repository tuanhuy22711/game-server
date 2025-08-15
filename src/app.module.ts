import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { Line98Module } from './games/line98/line98.module';
import { TicTacToeModule } from './games/tic-tac-toe/tic-tac-toe.module';
import { User } from './users/entities/user.entity';
import { GameSession } from './games/entities/game-session.entity';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      exclude: ['/api*'],
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'game_server.db',
      entities: [User, GameSession],
      synchronize: true,
    }),
    PassportModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'game-server-secret-key',
      signOptions: { expiresIn: '24h' },
    }),
    AuthModule,
    UsersModule,
    Line98Module,
    TicTacToeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
