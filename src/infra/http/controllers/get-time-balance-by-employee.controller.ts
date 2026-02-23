import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Query,
} from '@nestjs/common'
import { GetEmployeeIdByEmail } from '../../ponto-mais/services/get-employee-id-by-email.service.js'
import z from 'zod'
import { ZodValidationPipe } from '../../pipes/zod-validation-pipe.js'
import { GetEmployeeTimeBalance } from '../../ponto-mais/services/get-employee-time-balance.service.js'
import { TimeBalancePresenter } from './presenters/time-balance.js'
import { CustomLoggerService } from '../../../logger/custom-logger.service.js'

const timeBalanceQuerySchema = z.object({
  email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
})

type TimeBalanceQuerySchema = z.infer<typeof timeBalanceQuerySchema>

const queryValidationPipe = new ZodValidationPipe(timeBalanceQuerySchema)

@Controller('/employees/time-balance')
export class GetTimeBalanceByEmployeeController {
  constructor(
    private readonly logger: CustomLoggerService,
    private readonly getEmployeeIdByEmail: GetEmployeeIdByEmail,
    private readonly getEmployeeTimeBalance: GetEmployeeTimeBalance,
  ) {
    this.logger.setContext('GetTimeBalanceByEmployeeController')
  }

  @Get()
  async handle(
    @Query(queryValidationPipe) timeBalanceFilters: TimeBalanceQuerySchema,
  ) {
    const { email, startDate, endDate } = timeBalanceFilters

    const getEmployeeIdResult = await this.getEmployeeIdByEmail.exec({
      employeeEmail: email,
    })

    if (getEmployeeIdResult.isLeft()) {
      const error = getEmployeeIdResult.value

      switch (error.constructor) {
        case NotFoundException:
          throw new NotFoundException()

        case BadRequestException:
          throw new BadRequestException()
      }

      throw new BadRequestException()
    }

    const { id } = getEmployeeIdResult.value.employee

    this.logger.log(`Employee ID found by ${email}`)

    const getEmployeeTimeBalance = await this.getEmployeeTimeBalance.exec({
      employeeId: id,
      startDate,
      endDate,
    })

    if (getEmployeeTimeBalance.isLeft()) {
      const error = getEmployeeIdResult.value

      switch (error.constructor) {
        case NotFoundException:
          throw new NotFoundException()

        case BadRequestException:
          throw new BadRequestException()
      }

      throw new BadRequestException()
    }

    const { timeBalance } = getEmployeeTimeBalance.value

    return {
      timeBalance: TimeBalancePresenter.toHttp(timeBalance),
    }
  }
}
