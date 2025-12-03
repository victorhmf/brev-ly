import { randomUUID } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import type { Link } from '@/infra/db/schemas/links'
import { isLeft, isRight, unwrapEither } from '@/shared/either'
import { makeLink } from '@/test/factories/make-link'
import type { RecordNotUniqueError } from '../errors/record-not-unique'
import { createLinkUseCase } from './create-link'

describe('create link', () => {
  it('should be able to create a link', async () => {
    const originalUrl = 'https://example.com'
    const shortUrl = `example-${randomUUID().slice(0, 8)}`

    const sut = await createLinkUseCase.execute({
      originalUrl,
      shortUrl,
    })

    expect(isRight(sut)).toBe(true)
    const link = unwrapEither(sut) as Link
    expect(link.originalUrl).toBe(originalUrl)
    expect(link.shortUrl).toBe(shortUrl)
    expect(link.visitsCount).toBe(0)
  })

  it('should not be able to create a link with duplicate shortUrl', async () => {
    const existingLink = await makeLink()

    const sut = await createLinkUseCase.execute({
      originalUrl: 'https://different.com',
      shortUrl: existingLink.shortUrl,
    })

    expect(isLeft(sut)).toBe(true)
    const error = unwrapEither(sut) as RecordNotUniqueError
    expect(error.message).toBe('Short URL already taken')
  })
})
