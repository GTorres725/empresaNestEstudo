import { BadRequestException, Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UtilsService } from './utils/utils-service';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class EmployeeService {
  constructor(
    private readonly dbPrisma: PrismaService,
    private readonly utils: UtilsService,
  ) {}

  // Função para a atualização no bd do tempo de trabalho
  // Estamos usando para o cron o pacote nativo de agendamento do nest: npm i @nestjs/schedule
  private readonly logger = new Logger(EmployeeService.name);
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT) //O @Cron() recebe uma expressão de cron, e a constante CronExpression.EVERY_DAY_AT_MIDNIGHT é uma constante que já define o horário para meia-noite de todos os dias. Ou seja, o método marcado com esse decorador será executado todo dia à meia-noite.
  async updateEmployeesTenure() {
    this.logger.log('Starting standard data update in the database.');

    const employees = await this.dbPrisma.employee.findMany({
      where: { status: 'Active' },
    });

    // Por que não um forEach? ForEach não sabe lidar com promises(async/await). Por que usar o promise.all? Ele é mais rápido, executará todas as promises ao mesmo tempo, mas só retornará quando a última/mais lenta terminar, blindando assim de erros e tornando mais rápida a execução. Temos explicação dele no onenote.
    await Promise.all(
      employees.map((i) =>
        this.dbPrisma.employee.update({
          where: { id: i.id },
          data: {
            companyTenure: this.utils.CompanyTenure.companyTenure(i.startDate),
          },
        }),
      ),
    );

    this.logger.log('Standard data update in database carried out successfully.');
  }

  //
  //

  async create(createEmployeeDto: CreateEmployeeDto) {
    const { departament, ...employeeResponse } = createEmployeeDto;
    const { cpf, startDate } = createEmployeeDto;

    await this.utils.validateCpf.validateCpf(cpf); // Verifica em utils se o cpf é válido e se é já existe em nosso db com o status true. Caso exista mas o status for false, podemos registra-lo novamente, não vamos ativa-lo, e sim registra-lo novamente, pois deve ficar o rastro de que ele já foi empregado e saiu, ficando assim o tempo em que permaneceu na empresa em sua primeira passagem
    const companyTenure: string = this.utils.CompanyTenure.companyTenure(startDate);

    const departamentId: number = await this.utils.DepartamentAssociation.departamentAssociation(departament);

    try {
      await this.dbPrisma.employee.create({
        data: {
          ...employeeResponse,
          companyTenure,
          departament: { connect: { id: departamentId } },
        },
      });

      return employeeResponse;
    } catch (_err) {
      throw new InternalServerErrorException();
    }
  }

  //
  //

  async findAllPublic(query: any) {
    const { cpf, salary, departamentId, createdAt, update, ...filteredQuery } = query;

    const responseUtilFindAll = await this.utils.findAll.findAll(filteredQuery);

    return responseUtilFindAll.map(
      ({ id, cpf, salary, departamentId, createdAt, updateAt, ...responseEmployee }) => responseEmployee, //Estou fazendo a desestruturação diretamente no item, e após, com a flecha, apenas indico que o retorno é o responseEmployee
    );

    // Fazendo da forma mais verbosa:
    /*responseUtilFindAll.map((item) => {
      const { id, cpf, salary, departamentId, createdAt, update, ...responseEmployee } = item;
      return responseEmployee;
    });
    */
  }

  async findAll(query: any) {
    const responseUtilFindAll = await this.utils.findAll.findAll(query);

    try {
      const responseEmployee: object[] = responseUtilFindAll.map(({ createdAt, updateAt, ...i }) => i); //Como no exemplo acima, indico quem está retornando com o arrow

      return responseEmployee;
    } catch (_err) {
      console.log(_err);

      throw new InternalServerErrorException();
    }
    // Mantive o padrão com try catch aqui, só vou diferenciar na publica, só para mostrar um retorno direto do map
  }

  async findOne(id: number) {
    const employee = await this.utils.EmployeeIdExists.employeeIdExists(id);

    const { createdAt, updateAt, departamentId, ...responseEmployee } = employee;

    try {
      // Aqui estou adicionando mais um obj ao responseEmployee, estou colocando o obj com a key ['departamentName'] e o value o return do utils
      responseEmployee['departamentName'] = await this.utils.DepartamentName.departamentName(employee.departamentId);

      return responseEmployee; // TODO: Verificar se vai sair com o departamentName
    } catch (_err) {
      throw new InternalServerErrorException();
    }
  }

  //
  //

  update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    // Regra de negócio: Não será possível alterar cpf e status

    //Lógica do utils caso seja alterada a data de entrada, para pegar o tempo total na empresa atualizado

    return `This action updates a #${id} employee`;
  }

  async remove(id: number) {
    const employee = await this.utils.EmployeeIdExists.employeeIdExists(id);

    this.dbPrisma.employee.update({
      where: { id },
      data: { status: 'Inactive', finalDate: new Date() },
    });

    return `Employee ${employee.name} was successfully deactivated.`;
  }
}
