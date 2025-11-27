import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { RecordNotFoundError } from '@/app/errors/record-not-found'
import { deleteLinkUseCase } from '@/app/use-cases/delete-link'
import { isLeft, unwrapEither } from '@/shared/either'

export const deleteLinkRoute: FastifyPluginAsyncZod = async server => {
  server.delete(
    '/links/:id',
    {
      schema: {
        summary: 'Delete a link',
        description: 'Deletes a link by its ID',
        tags: ['links'],
        params: z.object({
          id: z.string().uuid(),
        }),
        response: {
          204: z.void(),
          404: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params

      const result = await deleteLinkUseCase.execute({ id })

      if (isLeft(result)) {
        const error = unwrapEither(result)

        switch (error.constructor) {
          case RecordNotFoundError:
            return reply.status(404).send({
              message: error.message,
            })
        }
      }

      return reply.status(204).send()
    }
  )
}
