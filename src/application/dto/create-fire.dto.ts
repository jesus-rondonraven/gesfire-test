// src/application/dto/create-fire.dto.ts
import { IsString, IsInt, Min, Max } from 'class-validator';

export class CreateFireDto {
  @IsString()
  location: string;

  @IsInt()
  @Min(1)
  @Max(3)
  severity: number;
}
