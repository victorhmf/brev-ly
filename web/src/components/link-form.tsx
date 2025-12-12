import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { ApiError, useCreateLink } from '../lib/api'
import { Button } from '../shared/button'
import { Input } from '../shared/input'

const linkFormSchema = z.object({
  originalLink: z
    .string()
    .min(1, 'Link original é obrigatório')
    .url('Informe uma url válida.'),
  shortLink: z
    .string()
    .min(1, 'Link encurtado é obrigatório')
    .regex(
      /^[a-z0-9]+$/,
      'Informe uma url minúscula e sem espaços ou caracteres especiais.'
    ),
})

type LinkFormData = z.infer<typeof linkFormSchema>

export function LinkForm() {
  const createLink = useCreateLink()
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LinkFormData>({
    resolver: zodResolver(linkFormSchema),
    mode: 'onBlur',
  })

  const getErrorMessage = (error: ApiError): string => {
    // Handle conflict (duplicate short URL)
    if (error.status === 409) {
      return 'Essa URL encurtada já existe.'
    }

    // Handle validation errors with specific field messages
    if (error.data.issues && error.data.issues.length > 0) {
      return error.data.issues.map(issue => issue.message).join('\n')
    }

    // Handle other API errors
    if (error.data.message) {
      return error.data.message
    }

    // Fallback for unknown errors
    return 'Erro ao criar link. Tente novamente.'
  }

  const onSubmit = async (data: LinkFormData) => {
    try {
      await createLink.mutateAsync({
        originalUrl: data.originalLink,
        shortUrl: data.shortLink,
      })
      reset()
      toast.success('Link criado com sucesso!')
    } catch (error) {
      if (error instanceof ApiError) {
        const errorMessage = getErrorMessage(error)
        toast.error('Erro no cadastro', {
          description: errorMessage,
        })
      } else {
        toast.error('Erro inesperado', {
          description: 'Não foi possível criar o link. Tente novamente.',
        })
      }
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full flex flex-col items-center justify-center gap-5 p-6 lg:p-8 min-w-[300px] lg:max-w-[380px] bg-gray-100 rounded-lg"
    >
      <h2 className="w-full text-lg text-gray-600 text-left font-bold">
        Novo link
      </h2>
      <div className="w-full flex flex-col gap-4">
        <Input
          id="original-link"
          label="Link Original"
          placeholder="www.exemplo.com.br"
          {...register('originalLink')}
          error={errors.originalLink?.message}
        />
        <Input
          id="short-link"
          label="Link Encurtado"
          placeholder="brev.ly/"
          {...register('shortLink')}
          error={errors.shortLink?.message}
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        className="w-full"
        disabled={createLink.isPending}
      >
        {createLink.isPending ? 'Salvando...' : 'Salvar Link'}
      </Button>
    </form>
  )
}
