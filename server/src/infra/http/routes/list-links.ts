import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { listLinksUseCase } from '@/app/use-cases/list-links'
import { unwrapEither } from '@/shared/either'

export const listLinksRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    '/links',
    {
      schema: {
        summary: 'List all links',
        description: 'Returns a list of all registered shortened links',
        tags: ['links'],
        response: {
          200: z.array(
            z.object({
              id: z.string(),
              originalUrl: z.string(),
              shortUrl: z.string(),
              visitsCount: z.number(),
              createdAt: z.string().datetime(),
            })
          ),
        },
      },
    },
    async (_request, reply) => {
      const result = await listLinksUseCase.execute()

      const links = unwrapEither(result)

      return reply.status(200).send(
        links.map(link => ({
          ...link,
          createdAt: link.createdAt.toISOString(),
        }))
      )
    }
  )
}
