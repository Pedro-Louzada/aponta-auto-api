import { HttpModuleOptions, HttpModuleOptionsFactory } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { EnvService } from '../../../env/env.service.js'

@Injectable()
export class PontoMaisRequestConfig implements HttpModuleOptionsFactory {
  private access_token: string
  private ponto_mais_base_url: string

  constructor(private readonly envService: EnvService) {
    this.ponto_mais_base_url = envService.get('PONTO_MAIS_BASE_URL')
    this.access_token = envService.get('PONTO_MAIS_ACCESS_TOKEN')
  }

  createHttpOptions(): HttpModuleOptions {
    console.log(this.ponto_mais_base_url)
    return {
      baseURL: this.ponto_mais_base_url,
      headers: {
        'access-token': this.access_token,
        'Content-Type': 'application/json',
      },
    }
  }
}
