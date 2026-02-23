import { TimeBalanceAttributes } from '../../../ponto-mais/services/get-employee-time-balance.service.js'

export class TimeBalancePresenter {
  static toHttp(data: Record<TimeBalanceAttributes, string>) {
    return {
      date: data.date,
      timeBalance: data.time_balance,
      shiftTime: data.shift_time,
      totalTime: data.total_time,
    }
  }
}
