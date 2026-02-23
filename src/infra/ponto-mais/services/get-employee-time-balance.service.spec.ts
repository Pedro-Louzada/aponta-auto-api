import { NotFoundException } from '@nestjs/common'
import { GetEmployeeIdByEmail } from './get-employee-id-by-email.service.js'
import { PontoMaisRequestHandler } from './ponto-mais-request-handler.service.js'
import { Test } from '@nestjs/testing'
import { GetEmployeeTimeBalance } from './get-employee-time-balance.service.js'

let requestHandler: Record<'post', ReturnType<typeof vi.fn>>
let sut: GetEmployeeTimeBalance

describe('Get employee time balance', async () => {
  requestHandler = {
    post: vi.fn(),
  }

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [],
      providers: [
        GetEmployeeTimeBalance,
        {
          provide: PontoMaisRequestHandler,
          useValue: requestHandler,
        },
      ],
    }).compile()

    sut = moduleRef.get(GetEmployeeTimeBalance)
  })

  it('should be able to get employee time balance', async () => {
    requestHandler.post.mockResolvedValue({
      data: [
        [
          {
            data: [
              {
                date: 'Qui, 12/02/2026',
                time_balance: '02:51',
                total_time: '08:15',
                shift_time: '08:00',
              },
            ],
          },
        ],
      ],
    })

    const response = await sut.exec({
      employeeId: '3584455',
      startDate: '2026-02-12',
      endDate: '2026-02-12',
    })

    expect(response.isRight()).toBe(true)
    expect(response.value).toEqual(
      expect.objectContaining({
        timeBalance: {
          date: 'Qui, 12/02/2026',
          time_balance: '02:51',
          total_time: '08:15',
          shift_time: '08:00',
        },
      }),
    )
  })

  it('not should be able to get employee time balance with wrong date', async () => {
    requestHandler.post.mockResolvedValue({
      data: [
        [
          {
            data: [],
          },
        ],
      ],
    })

    const response = await sut.exec({
      employeeId: '3584455',
      startDate: '2026-02-12',
      endDate: '2026-02-12',
    })

    expect(response.isLeft()).toBe(true)
    expect(response.value).instanceOf(NotFoundException)
  })
})
