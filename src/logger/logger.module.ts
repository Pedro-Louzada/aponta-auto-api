import { Global, Module } from '@nestjs/common'

import { CustomLoggerService } from './custom-logger.service.js'

import { EnvModule } from '../env/env.module.js'

@Global()
@Module({
  imports: [EnvModule],
  providers: [CustomLoggerService],
  exports: [CustomLoggerService],
})
export class LoggerModule {}
