import { desc } from 'drizzle-orm'
import { db } from '@/infra/db'
import type { Link } from '@/infra/db/schemas/links'
import { links } from '@/infra/db/schemas/links'
import type { Either } from '@/shared/either'
import { makeRight } from '@/shared/either'

class ListLinksUseCase {
  async execute(): Promise<Either<never, Link[]>> {
    const listLinks = await db
      .select()
      .from(links)
      .orderBy(desc(links.visitsCount))
    return makeRight(listLinks)
  }
}

export const listLinksUseCase = new ListLinksUseCase()
