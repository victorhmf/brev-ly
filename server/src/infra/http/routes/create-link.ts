import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { RecordNotUniqueError } from '@/app/errors/record-not-unique'
import { createLinkUseCase } from '@/app/use-cases/create-link'
import { isRight, unwrapEither } from '@/shared/either'

export const createLinkRoute: FastifyPluginAsyncZod = async server => {
  server.post(
    '/links',
    {
      schema: {
        summary: 'Create a new link',
        description: 'Creates a new shortened link from a URL',
        tags: ['links'],
        body: z.object({
          originalUrl: z.string().url(),
          shortUrl: z
            .string()
            .min(1, 'Short URL cannot be empty')
            .regex(
              /^[a-zA-Z0-9_-]+$/,
              'Short URL can only contain letters, numbers, hyphens, and underscores'
            )
            .refine(val => !val.includes(' '), {
              message: 'Short URL cannot contain spaces',
            }),
        }),
        response: {
          201: z.object({
            id: z.string(),
            shortUrl: z.string(),
          }),
          400: z.object({
            message: z.string(),
            issues: z.array(
              z.object({
                message: z.string(),
              })
            ),
          }),
          409: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { originalUrl, shortUrl } = request.body
      const result = await createLinkUseCase.execute({
        originalUrl,
        shortUrl,
      })

      if (isRight(result)) {
        const link = unwrapEither(result)
        return reply.status(201).send({
          id: link.id,
          shortUrl: link.shortUrl,
        })
      }

      const error = unwrapEither(result)

      switch (error.constructor) {
        case RecordNotUniqueError:
          return reply.status(409).send({
            message: error.message,
          })
      }
    }
  )
}
