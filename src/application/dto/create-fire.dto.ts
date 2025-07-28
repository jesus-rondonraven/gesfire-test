// src/application/dto/create-fire.dto.ts
import {
  IsString,
  IsInt,
  Min,
  Max,
  IsNumber,
  IsOptional,
} from 'class-validator';

export class CreateFireDto {
  @IsString()
  location: string;

  @IsInt()
  @Min(1)
  @Max(3)
  severity: number;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;
}
