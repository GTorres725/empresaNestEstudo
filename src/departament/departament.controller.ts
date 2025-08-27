import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { DepartamentService } from './departament.service';
import { CreateDepartamentDto } from './dto/create-departament.dto';
import { UpdateDepartamentDto } from './dto/update-departament.dto';

@Controller('departament')
export class DepartamentController {
  constructor(private readonly departamentService: DepartamentService) {}

  @Post()
  create(@Body() createDepartamentDto: CreateDepartamentDto) {
    return this.departamentService.create(createDepartamentDto);
  }

  @Get()
  findAllPublic() {
    return this.departamentService.findAllPublic();
  }

  @Get()
  findAll(@Query() query: any) {
    return this.departamentService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.departamentService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDepartamentDto: UpdateDepartamentDto) {
    return this.departamentService.update(+id, updateDepartamentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.departamentService.remove(+id);
  }
}
