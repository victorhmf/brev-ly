import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { RecordNotFoundError } from '@/app/errors/record-not-found'
import { getLinkUseCase } from '@/app/use-cases/get-link'
import { isRight, unwrapEither } from '@/shared/either'

export const getLinkRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    '/links/:shortUrl',
    {
      schema: {
        summary: 'Get original URL',
        description:
          'Returns the original URL associated with the short URL and increments visit count',
        tags: ['links'],
        params: z.object({
          shortUrl: z.string().min(1),
        }),
        response: {
          200: z.object({
            originalUrl: z.string(),
          }),
          404: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { shortUrl } = request.params

      const result = await getLinkUseCase.execute({ shortUrl })

      if (isRight(result)) {
        const link = unwrapEither(result)
        return reply.status(200).send({
          originalUrl: link.originalUrl,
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
