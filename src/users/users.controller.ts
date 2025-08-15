import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  @ApiOperation({ summary: 'Đăng ký tài khoản mới' })
  @ApiResponse({ status: 201, description: 'Tài khoản được tạo thành công' })
  @ApiResponse({ status: 409, description: 'Username hoặc email đã tồn tại' })
  async register(@Body() createUserDto: CreateUserDto) {
    const user = await this.usersService.create(createUserDto);
    // Không trả về password
    const { password, ...result } = user;
    return result;
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Lấy thông tin profile người dùng' })
  @ApiResponse({ status: 200, description: 'Thông tin profile' })
  async getProfile(@Request() req) {
    const user = await this.usersService.findOne(req.user.sub);
    if (user) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  @Get('leaderboard')
  @ApiOperation({ summary: 'Lấy bảng xếp hạng top 10 người chơi' })
  @ApiResponse({ status: 200, description: 'Bảng xếp hạng' })
  async getLeaderboard() {
    return this.usersService.getLeaderboard();
  }
}
