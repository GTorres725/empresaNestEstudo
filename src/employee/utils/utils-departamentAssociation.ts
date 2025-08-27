// Feito para associarmos a departamento ao mandar para o bd, visto que recebemos do dto o nome do departamento e não o id, então para o create e update, vamos usar esse utils para pegar o id do departament e mandarmos para o bd

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DepartamentAssociation {
  constructor(private readonly dbPrisma: PrismaService) {}
  async departamentAssociation(departament: string): Promise<number> {
    const departamentId: number = (
      await this.dbPrisma.departament.findFirst({
        where: { name: departament },
        select: { id: true },
      })
    ).id; // Feito assim para a desestruturação, .name no final irá realizar a desestruturação do objeto, sem ele o retorno é o obj: { name: 'Nome do clube' }, usando ele o retorno fica: 'Nome do clube'
    // Nota: Não esqueça de colocar um parenteses a mais que engloba todo o resultado, se não vai acusar erro no .id

    if (!departamentId) {
      throw new NotFoundException('The specified department was not found');
    }

    return +departamentId;
  }
}
