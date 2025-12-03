import { describe, expect, it } from 'vitest'
import type { Link } from '@/infra/db/schemas/links'
import { isLeft, isRight, unwrapEither } from '@/shared/either'
import { makeLink } from '@/test/factories/make-link'
import { RecordNotFoundError } from '../errors/record-not-found'
import { incrementVisitsUseCase } from './increment-visits'

describe('increment visits', () => {
  it('should be able to increment visit count', async () => {
    const link = await makeLink({ visitsCount: 5 })

    const sut = await incrementVisitsUseCase.execute({ id: link.id })

    expect(isRight(sut)).toBe(true)
    const updatedLink = unwrapEither(sut) as Link
    expect(updatedLink.id).toBe(link.id)
    expect(updatedLink.visitsCount).toBe(6)
  })

  it('should increment from 0 to 1', async () => {
    const link = await makeLink({ visitsCount: 0 })

    const sut = await incrementVisitsUseCase.execute({ id: link.id })

    expect(isRight(sut)).toBe(true)
    const updatedLink = unwrapEither(sut) as Link
    expect(updatedLink.visitsCount).toBe(1)
  })

  it('should not be able to increment visits for a non-existent link', async () => {
    const nonExistentId = '00000000-0000-0000-0000-000000000000'

    const sut = await incrementVisitsUseCase.execute({ id: nonExistentId })

    expect(isLeft(sut)).toBe(true)
    const error = unwrapEither(sut) as RecordNotFoundError
    expect(error).toBeInstanceOf(RecordNotFoundError)
  })
})
