import { Module } from '@nestjs/common'
import { GetTimeBalanceByEmployeeController } from './controllers/get-time-balance-by-employee.controller.js'
import { PontoMaisModule } from '../ponto-mais/ponto-mais.module.js'

@Module({
  imports: [PontoMaisModule],
  controllers: [GetTimeBalanceByEmployeeController],
  providers: [],
})
export class HttpAppModule {}
