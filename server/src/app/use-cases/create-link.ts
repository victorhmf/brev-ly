import { eq } from 'drizzle-orm'
import { db } from '@/infra/db/'
import type { Link } from '@/infra/db/schemas/links'
import { links } from '@/infra/db/schemas/links'
import type { Either } from '@/shared/either'
import { makeLeft, makeRight } from '@/shared/either'
import { RecordNotUniqueError } from '../errors/record-not-unique'

class CreateLinkUseCase {
  async execute({
    originalUrl,
    shortUrl,
  }: {
    originalUrl: string
    shortUrl: string
  }): Promise<Either<RecordNotUniqueError, Link>> {
    const existingLink = await db
      .select()
      .from(links)
      .where(eq(links.shortUrl, shortUrl))
      .limit(1)

    if (existingLink.length > 0) {
      return makeLeft(new RecordNotUniqueError('Short URL already taken'))
    }

    const [link] = await db
      .insert(links)
      .values({
        originalUrl,
        shortUrl,
      })
      .returning()

    return makeRight(link)
  }
}

export const createLinkUseCase = new CreateLinkUseCase()
