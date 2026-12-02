import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsDateString,
  IsInt,
  IsOptional,
  Min,
  ValidateIf,
} from 'class-validator';

export class CreateBorrowRequestDto {
  @ValidateIf((o) => !o.bookIds)
  @Type(() => Number)
  @IsInt()
  @Min(1)
  bookId?: number;

  @ValidateIf((o) => !o.bookId)
  @IsArray()
  @ArrayNotEmpty()
  @Type(() => Number)
  @IsInt({ each: true })
  @Min(1, { each: true })
  bookIds?: number[];

  @IsDateString()
  @IsOptional()
  dueDate?: string;
}