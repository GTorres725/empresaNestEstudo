import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class findAll {
  constructor(private readonly dbPrisma: PrismaService) {}

  async findAll(query) {
    // Pegando o id do departamento para pesquisa, na query, o departamento viria com o nome.
    let departamentId: Array<{ id: number }> | number; // Pode ser um número ou um array especifico, porque em nossa lógica primeiro ele será o array especifico, depois será o number

    if (query.departament) {
      departamentId = await this.dbPrisma.departament.findMany({
        where: { name: query.departament },
        select: { id: true },
      });

      if (departamentId.length != 1) {
        throw new BadRequestException(
          // eslint-disable-next-line max-len
          'The department entered does not appear in the system or is not properly specified. Please review the survey.',
        );
      }

      departamentId = departamentId[0].id; // Pegando apenas o id.
    }

    // montando query para string
    const querySearchString = [
      { key: 'name', value: query.name },
      { key: 'cpf', value: query.cpf },
    ];

    // Montando query para datas maior que
    const queryDateSearchGt = [
      { key: 'birthday', value: query.birthdayGt },
      { key: 'startDate', value: query.startDateGt },
      { key: 'companyTenure', value: query.companyTenureGt },
      { key: 'finalDate', value: query.finalDateGt },
    ];

    // Montando query para datas menor que
    const queryDateSearchLt = [
      { key: 'birthday', value: query.birthdayLt },
      { key: 'startDate', value: query.startDateLt },
      { key: 'companyTenure', value: query.companyTenureLt },
      { key: 'finalDate', value: query.finalDateLt },
    ];

    // Verificando se paramentros lt não são maiores que parametros gt
    queryDateSearchGt.forEach((gtI) => {
      if (gtI.value) {
        // O find irá pegar o primeiro valor correspondente a expressão, no caso (ltI.key == gtI.key), estamos tentando acessar o value dele direto. Pegando esse value, a comparação é feita com o gtI.value do começo. Obviamente não podemos ter valor lt maior que gt, então se isso ocorrer, ele disparará um erro.
        // Poderia também fazer tudo no if de cima: (gtI.value && gtI.value < queryDateSearchLt.find((ltI) => ltI.key == gtI.key)?.value) Mas escolhi descer para ficar mais legível
        if (gtI.value < queryDateSearchLt.find((ltI) => ltI.key == gtI.key)?.value) {
          //?. Permite que não tente acessar o .value caso o valor seja undefined, pois se ele acessar sendo valor undefined, disparará erro
          throw new BadRequestException(`the lt parameter of ${gtI.key} cannot be greater than the gt parameter`);
        }
      }
    });
    // Uma alternativa ao código acima:
    /* queryDateSearchGt.forEach((gtI) => {
      if (gtI.value) {

        const ltItem = queryDateSearchLt.find((ltI) => ltI.key == gtI.key);
        
        if (ltItem?.value > gtI.value) {
          throw new BadRequestException(
            `The lt parameter of ${gtI.key} cannot be greater than the gt parameter`
          );
        }
      }
    });
    */

    //Montando where

    const where: Record<string, any> = {}; //{ [key: string]: any } Mesma coisa de eu fazer isso, mas o Record já deixa pronto para nós

    querySearchString.forEach((i) => {
      if (i.value) {
        where[i.key] = { contains: i.value };
      }
      // Exemplo de saída para o where: { "name": { "contains": "Luiz" } }
    });

    //Estou fazendo a desestruturação direto no foreach, ao invés de declarar objeto e acessar i.value, como no de cima, acesso só value
    queryDateSearchGt.forEach(({ key, value }) => {
      if (value) {
        if (!where[key]) where[key] = {};
        where[key].gte = +value; // Iniciamos o where[key] em cima, caso n tenha ainda um where[key], para que consigamos adicionar mais uma 'camada', que seria no caso gte, sem sobrescrever o elemento
      }
    });

    queryDateSearchLt.forEach(({ key, value }) => {
      if (value) {
        if (!where[key]) where[key] = {};
        where[key].lte = +value; // É como se a última propriedade lançada após o ponto, fosse a que vai ficar dentro do obj que receberá o value
      }
    });

    // Lógica para buscar por salário
    const { salaryGt } = query;
    const { salaryLt } = query;

    if (salaryGt || salaryLt) {
      if (salaryGt && salaryLt && salaryLt > salaryGt) {
        throw new BadRequestException(`the lt parameter of salary cannot be greater than the gt parameter`);
      }

      where.salary = {}; // Preciso inicia-lo para que eu possa adicionar nele com . criando assim mais uma camada

      if (salaryGt) where.salary.gte = salaryGt; // É como se o ponto inciasse outra camada no obj

      if (salaryLt) where.salary.lte = salaryLt; // Como iniciamos o objeto lá em cima já na camada salary e recebendo vazio, essa adição não sobrescreverá a gte
      // Exemplo de print: {"salary": {"gte": 3000,"lte": 7000}}
    }

    // Lógica para buscar por status
    const { status } = query;

    if (status) {
      where.status = { equals: status };
    }

    // Lógica para buscar por age
    const { ageGt } = query;
    const { ageLt } = query;

    if (ageGt || ageLt) {
      if (ageGt && ageLt && ageLt > ageGt) {
        throw new BadRequestException(`the lt parameter of age cannot be greater than the gt parameter`);
      }

      where.age = {};

      const calculateDate = (age: number) => {
        new Date(new Date().getFullYear() - age, new Date().getMonth(), new Date().getDate());
      };

      if (ageGt) where.age.gte = calculateDate(ageGt);
      if (ageLt) where.age.lte = calculateDate(ageLt);
    }

    // Mandando o where
    const employee = await this.dbPrisma.employee.findMany({ where });

    if (employee.length == 0) {
      throw new NotFoundException('There are no employees with these filters');
    }

    return employee;
  }
}
