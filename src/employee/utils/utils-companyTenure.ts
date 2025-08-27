// Feito para calcular o tempo de empresa do colaborador qunado adicionamos no create.
import { BadRequestException, Injectable } from '@nestjs/common';
import { intervalToDuration } from 'date-fns';

@Injectable()
export class CompanyTenure {
  companyTenure(startDate: Date): string {
    // eslint-disable-next-line prefer-const
    let { years, months, days } = intervalToDuration({
      start: startDate,
      end: new Date(),
    });

    if (months == undefined) months = 0;
    if (days == undefined) days = 0;

    const monthOrMonths: string = months > 1 ? `${months} months` : `${months} month`;

    const dayOrDays: string = days > 1 ? `${days} days` : `${days} day`;

    if (months < 0 && months > -2) {
      return `To start`;
    }

    if (months < -2) {
      throw new BadRequestException('It is not possible to project the start date more than 3 months in advance');
    }

    return `${years} years, ${monthOrMonths} and ${dayOrDays}`;
  }
}
