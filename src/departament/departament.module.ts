import { Module } from '@nestjs/common';
import { DepartamentService } from './departament.service';
import { DepartamentController } from './departament.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { UtilsService } from './utils/utils-service';
import { departamentExists } from './utils/utils-departamentExists';
import { findAll } from './utils/utils-findAll';

@Module({
  controllers: [DepartamentController],
  providers: [DepartamentService, PrismaService, UtilsService, departamentExists, findAll],
})
export class DepartamentModule {}
