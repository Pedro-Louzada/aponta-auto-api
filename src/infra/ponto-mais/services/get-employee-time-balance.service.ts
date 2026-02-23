import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { PontoMaisRequestHandler } from './ponto-mais-request-handler.service.js'

import { Either, left, right } from '../../../core/either.js'

export type TimeBalanceAttributes =
  | 'date'
  | 'time_balance'
  | 'total_time'
  | 'shift_time'

interface TimeBalance {
  data: Array<
    Array<{
      data: Array<Record<TimeBalanceAttributes, string>>
    }>
  >
}

type GetEmployeeTimeBalanceResponse = Either<
  BadRequestException | NotFoundException,
  { timeBalance: Record<TimeBalanceAttributes, string> }
>

interface GetEmployeeTimeBalanceRequestResponse extends TimeBalance {}

interface GetEmployeeTimeBalanceRequest {
  employeeId: string
  startDate: string
  endDate: string
}

@Injectable()
export class GetEmployeeTimeBalance {
  constructor(
    private readonly pontoMaisRequestHandler: PontoMaisRequestHandler,
  ) {}

  async exec({
    employeeId,
    startDate,
    endDate,
  }: GetEmployeeTimeBalanceRequest): Promise<GetEmployeeTimeBalanceResponse> {
    const bodyRequest = {
      start_date: startDate,
      end_date: endDate,
      group_by: 'employee',
      row_filters: 'with_inactives,has_time_cards',
      columns: 'date,extra_time,total_time,shift_time',
      employee_id: employeeId,
      format: 'json',
    }

    const result =
      await this.pontoMaisRequestHandler.post<GetEmployeeTimeBalanceRequestResponse>(
        `/reports/work_days`,
        bodyRequest,
      )

    const [{ data }] = result.data[0]

    if (!data.length) return left(new NotFoundException())

    const timeBalance = {
      ...data[0],
    }

    return right({
      timeBalance,
    })
  }
}
