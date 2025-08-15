import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'Username hoặc email',
    example: 'player123',
  })
  @IsString()
  usernameOrEmail: string;

  @ApiProperty({
    description: 'Mật khẩu',
    example: 'strongPassword123',
  })
  @IsString()
  password: string;
}
