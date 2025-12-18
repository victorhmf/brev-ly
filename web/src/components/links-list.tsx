import {
  DownloadSimpleIcon,
  LinkIcon,
  SpinnerIcon,
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { type Link, useExportLinks } from '../lib/api'
import { Button } from '../shared/button'
import { LinksListItem } from './links-list-item'

interface LinksListProps {
  links: Link[]
  isLoading?: boolean
}

export function LinksList({ links, isLoading }: LinksListProps) {
  const exportLinks = useExportLinks()

  const handleExport = () => {
    exportLinks.mutate(undefined, {
      onSuccess: data => {
        const link = document.createElement('a')
        link.href = data.reportUrl
        link.download = ''
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      },
      onError: () => {
        toast.error('Erro ao gerar CSV', {
          description: 'Não foi possível gerar o arquivo CSV. Tente novamente.',
        })
      },
    })
  }

  return (
    <div className="w-full min-w-[300px] lg:max-w-[580px] flex flex-col gap-4 bg-gray-100 rounded-lg p-6 lg:p-8 max-h-[calc(100dvh-430px)] lg:max-h-[calc(100dvh-180px)] relative overflow-hidden">
      {isLoading && (
        <motion.div
          className="absolute top-0 h-0.75 rounded-t-lg bg-blue-base"
          initial={{ left: '-100%', width: '30%' }}
          animate={{ left: '100%' }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      )}
      <div className="w-full flex items-center justify-between">
        <h2 className="text-lg text-gray-600 font-bold">Meus links</h2>
        <Button
          variant="secondary"
          className="w-[100px] gap-1 px-2 h-8 rounded-sm"
          onClick={handleExport}
          disabled={exportLinks.isPending || links.length === 0}
        >
          {exportLinks.isPending ? (
            <SpinnerIcon size={16} className="text-gray-400 animate-spin" />
          ) : (
            <DownloadSimpleIcon size={16} />
          )}
          <span className="text-sm text-gray-500">Baixar CSV</span>
        </Button>
      </div>
      <div className="w-full min-h-[118px] flex flex-col border-t border-gray-200 overflow-y-auto links-list-scrollbar">
        {isLoading && (
          <div className="w-full flex-1 flex flex-col items-center justify-center gap-3">
            <SpinnerIcon size={32} className="text-gray-400 animate-spin" />
            <span className="text-xs text-gray-500 text-uppercase">
              Carregando links
            </span>
          </div>
        )}
        {!isLoading && !links.length && (
          <div className="w-full flex-1 flex flex-col items-center justify-center gap-3">
            <LinkIcon size={32} className="text-gray-400" />
            <span className="text-xs text-gray-500 text-uppercase">
              Ainda não existem links cadastrados
            </span>
          </div>
        )}
        {!isLoading && links.length > 0 && (
          <ul className="w-full flex flex-col">
            {links.map((link: Link) => (
              <LinksListItem key={link.id} link={link} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
