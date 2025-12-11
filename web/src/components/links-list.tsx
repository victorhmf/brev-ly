import { DownloadSimpleIcon, LinkIcon } from '@phosphor-icons/react'
import { Button } from '../shared/button'
import { LinksListItem } from './links-list-item'

export interface Link {
  id: string
  originalUrl: string
  shortUrl: string
  visitsCount: number
  createdAt: string
}

interface LinksListProps {
  links: Link[]
}

export function LinksList({ links }: LinksListProps) {
  return (
    <div className="w-full min-w-[300px] lg:max-w-[580px] flex flex-col gap-4 bg-gray-100 rounded-lg p-6 lg:p-8 max-h-[calc(100dvh-430px)] lg:max-h-[calc(100dvh-180px)]">
      <div className="w-full flex items-center justify-between">
        <h2 className="text-lg text-gray-600 font-bold">Meus links</h2>
        <Button
          variant="secondary"
          className="w-[100px] gap-1 px-2 h-8 rounded-sm"
          disabled
        >
          <DownloadSimpleIcon size={16} />
          <span className="text-sm text-gray-500">Baixar CSV</span>
        </Button>
      </div>
      <div className="w-full min-h-[118px] flex flex-col border-t border-gray-200 overflow-y-auto links-list-scrollbar">
        {!links.length && (
          <div className="w-full flex-1 flex flex-col items-center justify-center gap-3">
            <LinkIcon size={32} className="text-gray-400" />
            <span className="text-xs text-gray-500 text-uppercase">
              Ainda não existem links cadastrados
            </span>
          </div>
        )}
        {links.length > 0 && (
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
