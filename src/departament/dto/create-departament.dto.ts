import { IsEmpty, IsString } from 'class-validator';

export class CreateDepartamentDto {
  @IsString()
  name: string;

  @IsEmpty()
  status;
}
