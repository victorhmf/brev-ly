import { describe, expect, it } from 'vitest'
import { isLeft, isRight, unwrapEither } from '@/shared/either'
import { makeLink } from '@/test/factories/make-link'
import { RecordNotFoundError } from '../errors/record-not-found'
import { deleteLinkUseCase } from './delete-link'

describe('delete link', () => {
  it('should be able to delete a link', async () => {
    const link = await makeLink()

    const sut = await deleteLinkUseCase.execute({ id: link.id })
    console.log(sut)

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut)).toBe(true)
  })

  it('should not be able to delete a non-existent link', async () => {
    const nonExistentId = '00000000-0000-0000-0000-000000000000'

    const sut = await deleteLinkUseCase.execute({ id: nonExistentId })

    expect(isLeft(sut)).toBe(true)
    const error = unwrapEither(sut)
    expect(error).toBeInstanceOf(RecordNotFoundError)
  })
})
