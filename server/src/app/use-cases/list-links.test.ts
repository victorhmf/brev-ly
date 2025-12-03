import { describe, expect, it } from 'vitest'
import { isRight, unwrapEither } from '@/shared/either'
import { makeLink } from '@/test/factories/make-link'
import { listLinksUseCase } from './list-links'

describe('list links', () => {
  it('should be able to list all links', async () => {
    const link1 = await makeLink()
    const link2 = await makeLink()
    const link3 = await makeLink()

    const sut = await listLinksUseCase.execute()

    expect(isRight(sut)).toBe(true)
    const links = unwrapEither(sut)
    expect(links.length).toBeGreaterThanOrEqual(3)
    expect(links).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: link1.id }),
        expect.objectContaining({ id: link2.id }),
        expect.objectContaining({ id: link3.id }),
      ])
    )
  })
})
