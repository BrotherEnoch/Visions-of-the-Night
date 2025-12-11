// dream-service/dto/create-dream.dto.ts
import { IsString, IsOptional, IsDateString, IsBoolean, IsEnum } from 'class-validator';
import { InputMethod } from '../types';

export class CreateDreamDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  description: string;

  @IsDateString()
  @IsOptional()
  dreamDate?: string;

  @IsEnum(InputMethod)
  @IsOptional()
  inputMethod?: InputMethod = 'TEXT';

  @IsBoolean()
  @IsOptional()
  recurring?: boolean = false;
}