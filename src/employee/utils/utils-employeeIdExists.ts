import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class EmployeeIdExists {
  constructor(private readonly dbPrisma: PrismaService) {}

  async employeeIdExists(id: number) {
    if (isNaN(id)) {
      throw new BadRequestException('The id must be a number');
    }

    const validateEmployeeId = await this.dbPrisma.employee.findFirst({
      where: { id },
    });

    if (!validateEmployeeId) {
      throw new NotFoundException('Unable to find employee with specified ID');
    }

    return validateEmployeeId;
  }
}
