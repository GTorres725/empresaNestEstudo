import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class validateCpf {
  constructor(private readonly dbPrisma: PrismaService) {}
  async validateCpf(cpf: string) {
    const CpfConsultation = await this.dbPrisma.employee.findFirst({
      where: { cpf, status: 'Active' },
    });
    if (CpfConsultation) {
      throw new ConflictException('The employee already exists');
    }

    //

    if (cpf.length != 11) {
      throw new BadRequestException('Invalid CPF. Make sure you only enter numbers');
    }

    let digito1: number;
    let digito2: number;

    // Calculo 1
    let calculoDigito1: number = 0;
    let multiplicador1: number = 10;
    for (let i = 0; i < cpf.length - 2; i++) {
      calculoDigito1 += +cpf[i] * multiplicador1;
      multiplicador1--;
    }

    if (calculoDigito1 % 11 < 2) digito1 = 0;
    if (calculoDigito1 % 11 > 2) digito1 = 11 - (calculoDigito1 % 11);

    // Calculo 2
    let calculoDigito2: number = 0;
    let multiplicador2: number = 11;
    for (let i = 0; i < cpf.length - 1; i++) {
      calculoDigito2 += +cpf[i] * multiplicador2;
      multiplicador2--;
    }

    if (calculoDigito2 % 11 < 2) digito2 = 0;
    if (calculoDigito2 % 11 > 2) digito2 = 11 - (calculoDigito2 % 11);

    // Comparando Digitos
    if (+cpf[9] != digito1 || +cpf[10] != digito2) {
      throw new BadRequestException('Invalid CPF. Make sure you only enter numbers');
    }
  }
}
