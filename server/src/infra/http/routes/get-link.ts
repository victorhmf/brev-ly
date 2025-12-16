import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { getLinkUseCase } from '@/app/use-cases/get-link'
import { incrementVisitsUseCase } from '@/app/use-cases/increment-visits'
import { isLeft, unwrapEither } from '@/shared/either'

export const getLinkRoute: FastifyPluginAsyncZod = async server => {
  server.get(
    '/links/:shortUrl',
    {
      schema: {
        summary: 'Get original URL',
        description:
          'Returns the original URL and link information associated with the short URL. Automatically increments the visit count.',
        tags: ['links'],
        params: z.object({
          shortUrl: z.string().min(1),
        }),
        response: {
          200: z.object({
            id: z.string(),
            originalUrl: z.string(),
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
      const { shortUrl } = request.params

      const getResult = await getLinkUseCase.execute({ shortUrl })

      if (isLeft(getResult)) {
        const error = unwrapEither(getResult)
        return reply.status(404).send({ message: error.message })
      }

      const link = unwrapEither(getResult)
      const incrementResult = await incrementVisitsUseCase.execute({ link })

      if (isLeft(incrementResult)) {
        const error = unwrapEither(incrementResult)
        return reply.status(404).send({ message: error.message })
      }

      const updatedLink = unwrapEither(incrementResult)

      return reply.status(200).send({
        id: updatedLink.id,
        originalUrl: updatedLink.originalUrl,
        visitsCount: updatedLink.visitsCount,
        createdAt: updatedLink.createdAt.toISOString(),
      })
    }
  )
}
