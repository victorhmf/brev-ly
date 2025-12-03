import { eq } from 'drizzle-orm'
import { db } from '@/infra/db/'
import { links } from '@/infra/db/schemas/links'
import type { Either } from '@/shared/either'
import { makeLeft, makeRight } from '@/shared/either'
import { RecordNotFoundError } from '../errors/record-not-found'

class DeleteLinkUseCase {
  async execute({
    id,
  }: {
    id: string
  }): Promise<Either<RecordNotFoundError, boolean>> {
    // Check if link exists
    const existingLink = await db
      .select()
      .from(links)
      .where(eq(links.id, id))
      .limit(1)

    if (existingLink.length === 0) {
      return makeLeft(new RecordNotFoundError('Link not found'))
    }

    await db.delete(links).where(eq(links.id, id))

    return makeRight(true)
  }
}

export const deleteLinkUseCase = new DeleteLinkUseCase()
