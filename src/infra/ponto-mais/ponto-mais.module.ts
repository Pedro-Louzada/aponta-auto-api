import { Module } from '@nestjs/common'

import { GetEmployeeIdByEmail } from './services/get-employee-id-by-email.service.js'

import { HttpModule } from '@nestjs/axios'

import { EnvModule } from '../../env/env.module.js'

import { PontoMaisRequestHandler } from './services/ponto-mais-request-handler.service.js'
import { GetEmployeeTimeBalance } from './services/get-employee-time-balance.service.js'
import { PontoMaisRequestConfig } from './services/ponto-mais-request-config.service.js'

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [EnvModule],
      useClass: PontoMaisRequestConfig,
    }),
  ],
  providers: [
    GetEmployeeIdByEmail,
    GetEmployeeTimeBalance,
    PontoMaisRequestHandler,
  ],
  exports: [
    GetEmployeeIdByEmail,
    GetEmployeeTimeBalance,
    PontoMaisRequestHandler,
  ],
})
export class PontoMaisModule {}
