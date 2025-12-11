import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LinkFormData>({
    resolver: zodResolver(linkFormSchema),
    mode: 'onBlur',
  })

  const onSubmit = (data: LinkFormData) => {
    console.log(data)
    // TODO: Implement form submission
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
      <Button type="submit" variant="primary" className="w-full">
        Salvar Link
      </Button>
    </form>
  )
}
