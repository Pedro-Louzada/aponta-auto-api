import { NotFoundException } from '@nestjs/common'
import { GetEmployeeIdByEmail } from './get-employee-id-by-email.service.js'
import { PontoMaisRequestHandler } from './ponto-mais-request-handler.service.js'
import { Test } from '@nestjs/testing'

let requestHandler: Record<'get', ReturnType<typeof vi.fn>>
let sut: GetEmployeeIdByEmail

describe('Get employee id by email', async () => {
  requestHandler = {
    get: vi.fn(),
  }

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [],
      providers: [
        GetEmployeeIdByEmail,
        {
          provide: PontoMaisRequestHandler,
          useValue: requestHandler,
        },
      ],
    }).compile()

    sut = moduleRef.get(GetEmployeeIdByEmail)
  })

  it('should be able to get employee id by email', async () => {
    requestHandler.get.mockResolvedValue({
      employees: [
        {
          id: '1',
          first_name: 'Pedro',
          last_name: 'Louzada',
          email: 'pedro@email.com',
        },
      ],
    })

    const response = await sut.exec({
      employeeEmail: 'pedro@email.com',
    })

    expect(response.isRight()).toBe(true)
  })

  it('not should be able to get employee id by email with non-existent email', async () => {
    requestHandler.get.mockResolvedValue({
      employees: [],
    })

    const response = await sut.exec({
      employeeEmail: 'pedro@email.com',
    })

    expect(response.isLeft()).toBe(true)
    expect(response.value).instanceOf(NotFoundException)
  })
})
