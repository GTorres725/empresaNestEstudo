import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class departamentExists {
  constructor(private readonly dbPrisma: PrismaService) {}

  async departamentExists(name: string) {
    const departament = await this.dbPrisma.departament.findFirst({ where: { name, status: 'Active' } });

    if (departament) {
      throw new ConflictException('This departament already exist');
    }
  }
}
