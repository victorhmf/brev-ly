import { db } from '@/infra/db'
import type { Link } from '@/infra/db/schemas/links'
import { links } from '@/infra/db/schemas/links'
import type { Either } from '@/shared/either'
import { makeRight } from '@/shared/either'

class ListLinksUseCase {
  async execute(): Promise<Either<never, Link[]>> {
    const listLinks = await db.select().from(links)
    return makeRight(listLinks)
  }
}

export const listLinksUseCase = new ListLinksUseCase()
