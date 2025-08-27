import { Type } from 'class-transformer';
import { IsDate, IsNumber, IsString } from 'class-validator';

export class CreateEmployeeDto {
  @IsString()
  name: string;

  @IsDate()
  @Type(() => Date)
  birthday: Date;

  @IsString()
  cpf: string;

  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @IsNumber()
  salary: number;

  @IsString()
  departament: string;
}
