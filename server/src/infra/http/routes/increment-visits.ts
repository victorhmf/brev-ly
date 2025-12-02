import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { RecordNotFoundError } from '@/app/errors/record-not-found'
import { incrementVisitsUseCase } from '@/app/use-cases/increment-visits'
import { isRight, unwrapEither } from '@/shared/either'

export const incrementVisitsRoute: FastifyPluginAsyncZod = async server => {
  server.patch(
    '/links/:id/visits',
    {
      schema: {
        summary: 'Increment visit count',
        description:
          'Increments the visit count for a link by its ID and returns the updated link',
        tags: ['links'],
        params: z.object({
          id: z.string().uuid(),
        }),
        response: {
          200: z.object({
            id: z.string(),
            originalUrl: z.string(),
            shortUrl: z.string(),
            visitsCount: z.number(),
            createdAt: z.string().datetime(),
          }),
          404: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params

      const result = await incrementVisitsUseCase.execute({ id })

      if (isRight(result)) {
        const link = unwrapEither(result)
        return reply.status(200).send({
          id: link.id,
          originalUrl: link.originalUrl,
          shortUrl: link.shortUrl,
          visitsCount: link.visitsCount,
          createdAt: link.createdAt.toISOString(),
        })
      }

      const error = unwrapEither(result)

      switch (error.constructor) {
        case RecordNotFoundError:
          return reply.status(404).send({
            message: error.message,
          })
      }
    }
  )
}
