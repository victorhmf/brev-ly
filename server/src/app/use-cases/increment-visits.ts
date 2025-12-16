import { eq, sql } from 'drizzle-orm'
import { db } from '@/infra/db/'
import type { Link } from '@/infra/db/schemas/links'
import { links } from '@/infra/db/schemas/links'
import type { Either } from '@/shared/either'
import { makeLeft, makeRight } from '@/shared/either'
import { RecordNotFoundError } from '../errors/record-not-found'

class IncrementVisitsUseCase {
  async execute(
    input: { id: string } | { link: Link }
  ): Promise<Either<RecordNotFoundError, Link>> {
    const id = 'id' in input ? input.id : undefined
    const link = 'link' in input ? input.link : undefined
    // If link is provided, use it directly (more efficient)
    // Otherwise, find link by id
    const linkId = link?.id ?? id

    if (!linkId) {
      return makeLeft(new RecordNotFoundError('Link not found'))
    }

    if (!link) {
      const existingLink = await db
        .select()
        .from(links)
        .where(eq(links.id, linkId))
        .limit(1)

      if (existingLink.length === 0) {
        return makeLeft(new RecordNotFoundError('Link not found'))
      }
    }

    const [updatedLink] = await db
      .update(links)
      .set({
        visitsCount: sql`${links.visitsCount} + 1`,
      })
      .where(eq(links.id, linkId))
      .returning()

    return makeRight(updatedLink)
  }
}

export const incrementVisitsUseCase = new IncrementVisitsUseCase()
