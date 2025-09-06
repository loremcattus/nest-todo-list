import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @MaxLength(100)
  titulo: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  descripcion?: string;
}
