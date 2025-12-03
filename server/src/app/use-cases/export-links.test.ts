import { randomUUID } from 'node:crypto'
import { describe, expect, it, vi } from 'vitest'
import * as upload from '@/infra/storage/upload-file-to-storage'
import { isRight, unwrapEither } from '@/shared/either'
import { makeLink } from '@/test/factories/make-link'
import { exportLinksUseCase } from './export-links'

describe('export links', () => {
  it('should be able to export links', async () => {
    const uploadStub = vi
      .spyOn(upload, 'uploadFileToStorage')
      .mockImplementationOnce(async () => {
        return {
          key: `${randomUUID()}.csv`,
          url: 'https://example.com/files/test.csv',
        }
      })

    const link1 = await makeLink()
    const link2 = await makeLink()
    const link3 = await makeLink()
    const link4 = await makeLink()
    const link5 = await makeLink()

    const sut = await exportLinksUseCase.execute()

    const generatedCsvStream = uploadStub.mock.calls[0][0].contentStream
    const csvAsString = await new Promise<string>((resolve, reject) => {
      const chunks: Buffer[] = []
      generatedCsvStream.on('data', chunk => {
        chunks.push(chunk)
      })
      generatedCsvStream.on('end', () => {
        resolve(Buffer.concat(chunks).toString('utf-8'))
      })
      generatedCsvStream.on('error', error => {
        reject(error)
      })
    })

    const csvAsArray = csvAsString
      .trim()
      .split('\n')
      .map(line => line.split(','))

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut)).toEqual({
      reportUrl: 'https://example.com/files/test.csv',
    })
    expect(csvAsArray[0]).toEqual([
      'URL Original',
      'URL Encurtada',
      'Contagem de Acessos',
      'Data de Criação',
    ])
    expect(csvAsArray.length).toBeGreaterThanOrEqual(6) // header + 5 links
    expect(csvAsArray).toEqual(
      expect.arrayContaining([
        expect.arrayContaining([link1.originalUrl, link1.shortUrl]),
        expect.arrayContaining([link2.originalUrl, link2.shortUrl]),
        expect.arrayContaining([link3.originalUrl, link3.shortUrl]),
        expect.arrayContaining([link4.originalUrl, link4.shortUrl]),
        expect.arrayContaining([link5.originalUrl, link5.shortUrl]),
      ])
    )
  })
})
