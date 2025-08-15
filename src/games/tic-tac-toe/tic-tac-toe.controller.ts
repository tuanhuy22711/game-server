import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TicTacToeService } from './tic-tac-toe.service';
import { MakeMoveDto, CreateGameDto } from './dto/tic-tac-toe.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { UsersService } from '../../users/users.service';

@ApiTags('tic-tac-toe')
@Controller('games/tic-tac-toe')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TicTacToeController {
  constructor(
    private readonly ticTacToeService: TicTacToeService,
    private readonly usersService: UsersService,
  ) {}

  @Post('new')
  @ApiOperation({ summary: 'Tạo game Tic-Tac-Toe mới' })
  @ApiResponse({ status: 201, description: 'Game được tạo thành công' })
  newGame(@Body() createGameDto: CreateGameDto, @Request() req) {
    return this.ticTacToeService.createNewGame(req.user.sub, createGameDto.player2Id);
  }

  @Post('move')
  @ApiOperation({ summary: 'Thực hiện nước đi trong game Tic-Tac-Toe' })
  @ApiResponse({ status: 200, description: 'Nước đi thành công' })
  @ApiResponse({ status: 400, description: 'Nước đi không hợp lệ' })
  async makeMove(@Body() makeMoveDto: MakeMoveDto, @Body('gameState') gameState: any, @Request() req) {
    const position = { row: makeMoveDto.row, col: makeMoveDto.col };
    
    let newGameState = this.ticTacToeService.makeMove(gameState, position, req.user.sub);
    
    // Nếu chơi với AI và game chưa kết thúc
    if (!gameState.player2Id && !newGameState.isGameOver) {
      const aiPosition = this.ticTacToeService.makeAIMove(newGameState);
      if (aiPosition) {
        newGameState = this.ticTacToeService.makeMove(newGameState, aiPosition, 'AI');
      }
    }
    
    // Cập nhật thống kê khi game kết thúc
    if (newGameState.isGameOver) {
      if (newGameState.isDraw) {
        await this.usersService.updateTicTacToeStats(req.user.sub, 'draw');
        if (newGameState.player2Id) {
          await this.usersService.updateTicTacToeStats(newGameState.player2Id, 'draw');
        }
      } else if (newGameState.winnerId === req.user.sub) {
        await this.usersService.updateTicTacToeStats(req.user.sub, 'win');
        if (newGameState.player2Id) {
          await this.usersService.updateTicTacToeStats(newGameState.player2Id, 'loss');
        }
      } else if (newGameState.player2Id) {
        await this.usersService.updateTicTacToeStats(req.user.sub, 'loss');
        await this.usersService.updateTicTacToeStats(newGameState.player2Id, 'win');
      }
    }
    
    return newGameState;
  }

  @Get('stats')
  @ApiOperation({ summary: 'Lấy thống kê Tic-Tac-Toe của tất cả người chơi' })
  @ApiResponse({ status: 200, description: 'Thống kê game' })
  async getStats() {
    return this.usersService.getLeaderboard();
  }
}
