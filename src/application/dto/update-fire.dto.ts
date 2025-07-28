// src/application/dto/update-fire.dto.ts
import { IsOptional, IsString, IsNumber, IsDateString } from 'class-validator';

export class UpdateFireDto {
  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsNumber()
  severity?: number;

  @IsOptional()
  @IsDateString()
  reportedAt?: string;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;
}
