import { Injectable } from '@nestjs/common';
import { departamentExists } from './utils-departamentExists';
import { findAll } from './utils-findAll';

@Injectable()
export class UtilsService {
  constructor(
    public readonly departamentExists: departamentExists,
    public readonly findAll: findAll,
  ) {}
}
