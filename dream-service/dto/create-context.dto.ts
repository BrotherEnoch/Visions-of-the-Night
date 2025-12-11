// dream-service/dto/create-context.dto.ts
import { IsArray, IsString, IsOptional, IsInt, Min, Max } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateContextDto {
  @IsArray()
  @IsString({ each: true })
  emotions: string[];

  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  intensity?: number = 5;

  @IsString()
  @IsOptional()
  lifeSituation?: string;

  @IsString()
  @IsOptional()
  spiritualState?: string;

  @IsArray()
  @IsString({ each: true })
  recurringSymbols: string[];

  @IsString()
  @IsOptional()
  notes?: string;
}