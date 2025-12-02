import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { exportLinksUseCase } from '@/app/use-cases/export-links'
import { unwrapEither } from '@/shared/either'

export const exportLinksRoute: FastifyPluginAsyncZod = async server => {
  server.post(
    '/links/export',
    {
      schema: {
        summary: 'Export links to CSV',
        description:
          'Exports all links to a CSV file and uploads it to Cloudflare R2. Returns the public URL to access the file.',
        tags: ['links'],
        response: {
          200: z.object({
            reportUrl: z.string().url(),
          }),
        },
      },
    },
    async (_request, reply) => {
      const result = await exportLinksUseCase.execute()

      const { reportUrl } = unwrapEither(result)

      return reply.status(200).send({
        reportUrl,
      })
    }
  )
}
