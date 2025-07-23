import { IsString, IsNumber, IsDateString } from 'class-validator';

export class CreateFireRequestDto {
  @IsString()
  location: string;

  @IsNumber()
  severity: number;

  @IsDateString()
  reportedAt: string;
}
