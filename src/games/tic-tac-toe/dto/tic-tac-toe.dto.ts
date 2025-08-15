import { IsNumber, Min, Max, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MakeMoveDto {
  @ApiProperty({
    description: 'Hàng của vị trí đặt (0-14)',
    example: 7,
    minimum: 0,
    maximum: 14,
  })
  @IsNumber()
  @Min(0)
  @Max(14)
  row: number;

  @ApiProperty({
    description: 'Cột của vị trí đặt (0-14)',
    example: 7,
    minimum: 0,
    maximum: 14,
  })
  @IsNumber()
  @Min(0)
  @Max(14)
  col: number;
}

export class CreateGameDto {
  @ApiProperty({
    description: 'ID của người chơi thứ 2 (để trống nếu chơi với AI)',
    example: 'uuid-player-2',
    required: false,
  })
  @IsOptional()
  @IsString()
  player2Id?: string;
}
