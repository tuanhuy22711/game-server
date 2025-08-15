import { IsNumber, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class MakeMoveDto {
  @ApiProperty({
    description: 'Hàng của vị trí bắt đầu (0-8)',
    example: 2,
    minimum: 0,
    maximum: 8,
  })
  @IsNumber()
  @Min(0)
  @Max(8)
  fromRow: number;

  @ApiProperty({
    description: 'Cột của vị trí bắt đầu (0-8)',
    example: 3,
    minimum: 0,
    maximum: 8,
  })
  @IsNumber()
  @Min(0)
  @Max(8)
  fromCol: number;

  @ApiProperty({
    description: 'Hàng của vị trí đích (0-8)',
    example: 5,
    minimum: 0,
    maximum: 8,
  })
  @IsNumber()
  @Min(0)
  @Max(8)
  toRow: number;

  @ApiProperty({
    description: 'Cột của vị trí đích (0-8)',
    example: 7,
    minimum: 0,
    maximum: 8,
  })
  @IsNumber()
  @Min(0)
  @Max(8)
  toCol: number;
}
