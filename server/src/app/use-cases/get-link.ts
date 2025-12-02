import { eq } from 'drizzle-orm'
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
    const [link] = await db
      .select()
      .from(links)
      .where(eq(links.shortUrl, shortUrl))
      .limit(1)

    if (!link) {
      return makeLeft(new RecordNotFoundError('Link not found'))
    }

    return makeRight(link)
  }
}

export const getLinkUseCase = new GetLinkUseCase()
