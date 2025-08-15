import { Module } from '@nestjs/common';
import { TicTacToeController } from './tic-tac-toe.controller';
import { TicTacToeService } from './tic-tac-toe.service';
import { UsersModule } from '../../users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [TicTacToeController],
  providers: [TicTacToeService],
  exports: [TicTacToeService],
})
export class TicTacToeModule {}
