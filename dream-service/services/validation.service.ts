// dream-service/services/validation.service.ts
import { plainToInstance } from 'class-transformer';
import { validateOrReject } from 'class-validator';
import { CreateDreamDto } from '../dto/create-dream.dto';
import { CreateContextDto } from '../dto/create-context.dto';

export class ValidationService {
  static async validateDream(data: any): Promise<CreateDreamDto> {
    const dto = plainToInstance(CreateDreamDto, data);
    await validateOrReject(dto);
    return dto;
  }

  static async validateContext(data: any): Promise<CreateContextDto> {
    const dto = plainToInstance(CreateContextDto, data);
    await validateOrReject(dto);
    return dto;
  }
