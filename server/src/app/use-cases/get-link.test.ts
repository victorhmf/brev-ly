import { describe, expect, it } from 'vitest'
import type { Link } from '@/infra/db/schemas/links'
import { isLeft, isRight, unwrapEither } from '@/shared/either'
import { makeLink } from '@/test/factories/make-link'
import { RecordNotFoundError } from '../errors/record-not-found'
import { getLinkUseCase } from './get-link'

describe('get link', () => {
  it('should be able to get a link by shortUrl', async () => {
    const link = await makeLink()

    const sut = await getLinkUseCase.execute({ shortUrl: link.shortUrl })

    expect(isRight(sut)).toBe(true)
    const foundLink = unwrapEither(sut) as Link
    expect(foundLink.id).toBe(link.id)
    expect(foundLink.originalUrl).toBe(link.originalUrl)
    expect(foundLink.shortUrl).toBe(link.shortUrl)
  })

  it('should not be able to get a non-existent link', async () => {
    const sut = await getLinkUseCase.execute({ shortUrl: 'nonexistent' })

    expect(isLeft(sut)).toBe(true)
    const error = unwrapEither(sut) as RecordNotFoundError
    expect(error).toBeInstanceOf(RecordNotFoundError)
  })
})
