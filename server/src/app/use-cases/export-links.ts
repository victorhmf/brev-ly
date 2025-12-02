import { PassThrough, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { stringify } from 'csv-stringify'
import { db, pg } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { uploadFileToStorage } from '@/infra/storage/upload-file-to-storage'
import type { Either } from '@/shared/either'
import { makeRight } from '@/shared/either'

type ExportLinksOutput = {
  reportUrl: string
}

class ExportLinksUseCase {
  async execute(): Promise<Either<never, ExportLinksOutput>> {
    const { sql, params } = db
      .select({
        originalUrl: schema.links.originalUrl,
        shortUrl: schema.links.shortUrl,
        visitsCount: schema.links.visitsCount,
        createdAt: schema.links.createdAt,
      })
      .from(schema.links)
      .toSQL()

    const cursor = pg.unsafe(sql, params as string[]).cursor(2)

    const csv = stringify({
      delimiter: ',',
      header: true,
      columns: [
        { key: 'original_url', header: 'URL Original' },
        { key: 'short_url', header: 'URL Encurtada' },
        { key: 'visits_count', header: 'Contagem de Acessos' },
        { key: 'created_at', header: 'Data de Criação' },
      ],
    })

    const uploadToStorageStream = new PassThrough()

    const convertToCSVPipeline = pipeline(
      cursor,
      new Transform({
        objectMode: true,
        transform(chunks: unknown[], _encoding, callback) {
          for (const chunk of chunks) {
            this.push(chunk)
          }
          callback()
        },
      }),
      csv,
      uploadToStorageStream
    )

    const uploadToStorage = uploadFileToStorage({
      contentType: 'text/csv',
      fileName: `${new Date().toISOString()}-links.csv`,
      contentStream: uploadToStorageStream,
    })

    const [{ url }] = await Promise.all([uploadToStorage, convertToCSVPipeline])

    return makeRight({ reportUrl: url })
  }
}

export const exportLinksUseCase = new ExportLinksUseCase()
