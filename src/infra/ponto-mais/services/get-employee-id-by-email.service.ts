import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'

import { PontoMaisRequestHandler } from './ponto-mais-request-handler.service.js'

import { Either, left, right } from '../../../core/either.js'

type EmployeeAttributes = 'id' | 'first_name' | 'last_name' | 'email'

interface Employee {
  employees: Array<Record<EmployeeAttributes, string>>
}

type GetEmployeeIdByEmailResponse = Either<
  BadRequestException | NotFoundException,
  { employee: Record<EmployeeAttributes, string> }
>

interface GetEmployeeIdRequestResponse extends Employee {}

interface GetEmployeeIdByEmailRequest {
  employeeEmail: string
}

@Injectable()
export class GetEmployeeIdByEmail {
  constructor(
    private readonly pontoMaisRequestHandler: PontoMaisRequestHandler,
  ) {}

  async exec({
    employeeEmail,
  }: GetEmployeeIdByEmailRequest): Promise<GetEmployeeIdByEmailResponse> {
    const result =
      await this.pontoMaisRequestHandler.get<GetEmployeeIdRequestResponse>(
        '/employees',
        {
          params: {
            active: true,
            attributes:
              'id,first_name,last_name,email,pin,is_clt,cpf,nis,registration_number,time_card_source,has_time_cards,use_qrcode,enable_geolocation,work_hours,cost_center,user,enable_offline_time_cards,login',
            count: true,
            page: 1,
            per_page: 10,
            sort_direction: 'asc',
            sort_property: 'first_name',
            email: employeeEmail,
            incluirAnexo: false,
          },
        },
      )

    if (!result.employees.length) return left(new NotFoundException())

    const [{ id, first_name, last_name, email }] = result.employees

    const employee = {
      id,
      first_name,
      last_name,
      email,
    }

    return right({
      employee,
    })
  }
}
