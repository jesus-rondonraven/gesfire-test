import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min, Max, IsString } from 'class-validator';

export class CreateFireDto {
  @ApiProperty({
    example: 'Parque Nacional Nahuelbuta',
    description: 'Ubicación del incendio',
  })
  @IsString()
  location: string;

  @ApiProperty({
    example: 3,
    description: 'Gravedad del incendio (1-5)',
  })
  @IsInt()
  @Min(1)
  @Max(5)
  severity: number;
}