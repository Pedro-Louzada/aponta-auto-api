import { HttpService } from '@nestjs/axios'
import { catchError, firstValueFrom, map } from 'rxjs'
import { AxiosRequestConfig, AxiosResponse } from 'axios'
import { CustomLoggerService } from '../../../logger/custom-logger.service.js'
import { Injectable, HttpStatus, HttpException } from '@nestjs/common'

@Injectable()
export class PontoMaisRequestHandler {
  constructor(
    private readonly httpService: HttpService,
    private readonly logger: CustomLoggerService,
  ) {
    this.logger.setContext('BlipHttpRequestService')
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await firstValueFrom(
      this.httpService.get<T>(url, config).pipe(
        map((response: AxiosResponse<T>) => response.data),
        catchError((error) => {
          const status =
            error?.response?.status || HttpStatus.INTERNAL_SERVER_ERROR

          const message =
            error?.response?.data[0]?.message ||
            error.message ||
            'GET request failure'

          this.logger.error(
            `GET request failure:\n${JSON.stringify(
              {
                status,
                message,
                request: { url, config },
              },
              null,
              2,
            )}`,
          )

          throw new HttpException(message, status)
        }),
      ),
    )

    return response
  }

  async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T | null> {
    const response = await firstValueFrom(
      this.httpService.post<T>(url, data, config).pipe(
        map((response: AxiosResponse<T>) => response.data),
        catchError((error) => {
          const status =
            error?.response?.status || HttpStatus.INTERNAL_SERVER_ERROR

          const message =
            error?.response?.data[0]?.message ||
            error.message ||
            'POST request failure'

          this.logger.error(
            `POST request failure:\n${JSON.stringify(
              {
                status,
                message,
                request: { url, config },
              },
              null,
              2,
            )}`,
          )

          throw new HttpException(message, status)
        }),
      ),
    )

    return response
  }
}
