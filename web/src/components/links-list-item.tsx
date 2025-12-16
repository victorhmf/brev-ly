import { CopyIcon, TrashIcon } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { type Link, useDeleteLink } from '../lib/api'
import { Button } from '../shared/button'

interface LinksListItemProps {
  link: Link
}

export function LinksListItem({ link }: LinksListItemProps) {
  const deleteLink = useDeleteLink()

  const handleCopy = async () => {
    const appUrl = import.meta.env.VITE_APP_URL || window.location.origin
    const fullUrl = `${appUrl}/${link.shortUrl}`

    await navigator.clipboard.writeText(fullUrl)
    toast.info('Link Copiado com sucesso', {
      description: `O link ${link.shortUrl} foi copiado para área de transferência`,
    })
  }

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Você realmente quer apagar o ${link.shortUrl}?`
    )

    if (confirmed) {
      deleteLink.mutate(link.id, {
        onSuccess: () => {
          toast.success('Link deletado com sucesso!')
        },
        onError: () => {
          toast.error('Erro ao deletar link', {
            description: 'Não foi possível deletar o link. Tente novamente.',
          })
        },
      })
    }
  }

  return (
    <li className="w-full flex items-center gap-4 lg:gap-5 justify-between border-b border-gray-200 py-3">
      <div className="flex flex-col min-w-0 flex-1">
        <a
          href={link.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-md text-blue-base font-bold truncate"
        >
          {`${(import.meta.env.VITE_APP_URL || window.location.origin).replace(/^https?:\/\//, '')}/${link.shortUrl}`}
        </a>
        <span className="text-sm text-gray-500 truncate">
          {link.originalUrl}
        </span>
      </div>
      <div className="flex items-center gap-4 lg:gap-5">
        <span className="text-sm text-gray-500">
          {link.visitsCount} acessos
        </span>
        <div className="flex gap-2 mr-1.5">
          <Button
            variant="secondary"
            className="p-0 w-[32px] h-[32px]"
            onClick={handleCopy}
            aria-label="Copiar link"
          >
            <CopyIcon size={16} />
          </Button>
          <Button
            variant="secondary"
            className="p-0 w-[32px] h-[32px]"
            onClick={handleDelete}
            disabled={deleteLink.isPending}
            aria-label="Deletar link"
          >
            <TrashIcon size={16} />
          </Button>
        </div>
      </div>
    </li>
  )
}
