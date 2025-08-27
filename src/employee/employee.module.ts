import { Module } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { EmployeeController } from './employee.controller';
import { UtilsService } from './utils/utils-service';
import { PrismaService } from 'src/prisma/prisma.service';
import { ScheduleModule } from '@nestjs/schedule';
import { CompanyTenure } from './utils/utils-companyTenure';
import { validateCpf } from './utils/utils-cpf';
import { DepartamentAssociation } from './utils/utils-departamentAssociation';
import { DepartamentName } from './utils/utils-departamentName';
import { EmployeeIdExists } from './utils/utils-employeeIdExists';
import { findAll } from './utils/utils-findAll';

@Module({
  controllers: [EmployeeController],
  providers: [
    EmployeeService,
    PrismaService,
    UtilsService,
    CompanyTenure,
    validateCpf,
    DepartamentAssociation,
    DepartamentName,
    EmployeeIdExists,
    findAll,
  ],
  imports: [ScheduleModule.forRoot()],
})
export class EmployeeModule {}
