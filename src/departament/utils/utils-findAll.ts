import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class findAll {
  constructor(public readonly dbPrisma: PrismaService) {}

  async findAll(query: any) {
    const { name, status } = query;

    const where: Record<string, any> = {}; //{ [key: string]: any } Mesma coisa de eu fazer isso, mas o Record já deixa pronto para nós

    if (name) where.name = { contains: { name } };
    if (status) where.status = { equals: { status } };

    try {
      const departament = await this.dbPrisma.departament.findMany({ where });

      if (departament.length == 0) {
        throw new NotFoundException('There are no departaments with these filters');

        return departament;
      }
    } catch (_err) {
      throw new InternalServerErrorException();
    }
  }
}
