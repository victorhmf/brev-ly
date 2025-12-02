import { eq, sql } from 'drizzle-orm'
import { db } from '@/infra/db/'
import type { Link } from '@/infra/db/schemas/links'
import { links } from '@/infra/db/schemas/links'
import type { Either } from '@/shared/either'
import { makeLeft, makeRight } from '@/shared/either'
import { RecordNotFoundError } from '../errors/record-not-found'

class GetLinkUseCase {
  async execute({
    shortUrl,
  }: {
    shortUrl: string
  }): Promise<Either<RecordNotFoundError, Link>> {
    // Check if link exists
    const existingLink = await db
      .select()
      .from(links)
      .where(eq(links.shortUrl, shortUrl))
      .limit(1)

    if (existingLink.length === 0) {
      return makeLeft(new RecordNotFoundError('Link not found'))
    }

    // Increment visitsCount and return the updated link
    const [updatedLink] = await db
      .update(links)
      .set({
        visitsCount: sql`${links.visitsCount} + 1`,
      })
      .where(eq(links.shortUrl, shortUrl))
      .returning()

    return makeRight(updatedLink)
  }
}

export const getLinkUseCase = new GetLinkUseCase()
