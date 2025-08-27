import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

// Feito para dar um retorno ao usuário com o nome do departamento, ao invés do ID.
@Injectable()
export class DepartamentName {
  constructor(private readonly dbPrisma: PrismaService) {}

  async departamentName(departamentId: number): Promise<string> {
    const departamentName = (
      await this.dbPrisma.departament.findFirst({
        where: { id: departamentId },
        select: { name: true },
      })
    ).name; // Explicação do pq foi feito assim logo na função de cima

    return departamentName;
  }
}
