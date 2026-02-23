import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { EnvModule } from '../env/env.module.js'
import { HttpAppModule } from './http/http-app.module.js'
import { LoggerModule } from '../logger/logger.module.js'

import { envSchema } from '../env/env.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    HttpAppModule,
    EnvModule,
    LoggerModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
