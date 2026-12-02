import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  Min,
} from 'class-validator';
import { BorrowStatus } from '@prisma/client';

export class UpdateBorrowRequestDto {
  @IsEnum(BorrowStatus)
  @IsOptional()
  status?: BorrowStatus;

  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @IsDateString()
  @IsOptional()
  returnedAt?: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @IsOptional()
  ratePerDay?: number;
}