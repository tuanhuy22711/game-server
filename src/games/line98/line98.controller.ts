import { Controller, Post, Body, Get, UseGuards, Request, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { Line98Service } from './line98.service';
import { MakeMoveDto } from './dto/make-move.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { UsersService } from '../../users/users.service';

@ApiTags('line98')
@Controller('games/line98')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class Line98Controller {
  constructor(
    private readonly line98Service: Line98Service,
    private readonly usersService: UsersService,
  ) {}

  @Post('new')
  @ApiOperation({ summary: 'Tạo game Line 98 mới' })
  @ApiResponse({ status: 201, description: 'Game được tạo thành công' })
  newGame() {
    return this.line98Service.createNewGame();
  }

  @Post('move')
  @ApiOperation({ summary: 'Thực hiện nước đi trong game Line 98' })
  @ApiResponse({ status: 200, description: 'Nước đi thành công' })
  @ApiResponse({ status: 400, description: 'Nước đi không hợp lệ' })
  async makeMove(@Body() makeMoveDto: MakeMoveDto, @Body('gameState') gameState: any, @Request() req) {
    const from = { row: makeMoveDto.fromRow, col: makeMoveDto.fromCol };
    const to = { row: makeMoveDto.toRow, col: makeMoveDto.toCol };
    
    const newGameState = this.line98Service.makeMove(gameState, from, to);
    
    // Cập nhật high score nếu cần
    if (newGameState.isGameOver && newGameState.score > 0) {
      await this.usersService.updateLine98HighScore(req.user.sub, newGameState.score);
    }
    
    return newGameState;
  }

  @Get('high-scores')
  @ApiOperation({ summary: 'Lấy top high scores Line 98' })
  @ApiResponse({ status: 200, description: 'Danh sách high scores' })
  async getHighScores() {
    return this.usersService.getLeaderboard();
  }
}
