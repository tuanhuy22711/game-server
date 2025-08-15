import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  @ApiOperation({ summary: 'Kiểm tra health của server' })
  @ApiResponse({ status: 200, description: 'Server đang hoạt động' })
  getHealth() {
    return this.appService.getHello();
  }
}
