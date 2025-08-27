import { Injectable } from '@nestjs/common';
import { CompanyTenure } from './utils-companyTenure';
import { validateCpf } from './utils-cpf';
import { DepartamentAssociation } from './utils-departamentAssociation';
import { DepartamentName } from './utils-departamentName';
import { EmployeeIdExists } from './utils-employeeIdExists';
import { findAll } from './utils-findAll';

// Fazendo dessa forma, temos que declarar assim quando fromos usa-los no service: this.utilsService.CompanyTenure.companyTenure. Então teríamos que referenciar esse arquivo, a chamada da classe nesse arquivo e a classe de fato que está no arquivo utils. Em contrapartida, no constructor do service, só colocariamos esse arquivo, ao invés de todos os utils
@Injectable()
export class UtilsService {
  constructor(
    public readonly CompanyTenure: CompanyTenure,
    public readonly validateCpf: validateCpf,
    public readonly DepartamentAssociation: DepartamentAssociation,
    public readonly DepartamentName: DepartamentName,
    public readonly EmployeeIdExists: EmployeeIdExists,
    public readonly findAll: findAll,
  ) {}
}
