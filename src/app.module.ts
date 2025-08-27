import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { EmployeeModule } from './employee/employee.module';
import { DepartamentModule } from './departament/departament.module';

@Module({
  imports: [PrismaModule, EmployeeModule, DepartamentModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
