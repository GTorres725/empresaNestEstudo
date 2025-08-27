import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateDepartamentDto } from './dto/create-departament.dto';
import { UpdateDepartamentDto } from './dto/update-departament.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UtilsService } from './utils/utils-service';
import { query } from 'express';

@Injectable()
export class DepartamentService {
  constructor(
    private readonly dbPrisma: PrismaService,
    private readonly utils: UtilsService,
  ) {}
  async create(createDepartamentDto: CreateDepartamentDto) {
    const { name } = createDepartamentDto;

    await this.utils.departamentExists.departamentExists(name);

    try {
      await this.dbPrisma.departament.create({ data: { ...createDepartamentDto } });
      return `Departament ${name} created successfully`;
    } catch (_err) {}
  }

  findAllPublic() {
    // id e stats tirar
  }

  async findAll(query: any) {
    const responseUtilFindAll = await this.utils.findAll.findAll(query);

    try {
      const responseDepartament: object[] = responseUtilFindAll.map(({ createdAt, updateAt, ...i }) => i); // Indico quem está retornando com o arrow

      return responseDepartament;
    } catch (_err) {
      throw new InternalServerErrorException();
    }
  }

  async findOne(id: number) {
    if (isNaN(id)) {
      throw new BadRequestException('The id must be a number');
    }

    try {
      const { createdAt, updateAt, ...responseDepartament } = await this.dbPrisma.departament.findFirst({
        where: { id },
      });

      if (!responseDepartament) {
        throw new NotFoundException('Unable to find departament with specified ID');
      }

      return responseDepartament;
    } catch (_err) {
      throw new InternalServerErrorException();
    }
  }

  update(id: number, updateDepartamentDto: UpdateDepartamentDto) {
    return `This action updates a #${id} departament`;
  }

  remove(id: number) {
    return `This action removes a #${id} departament`;
  }
}
