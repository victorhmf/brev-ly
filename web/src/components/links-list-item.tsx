import { CopyIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '../shared/button'
import type { Link } from './links-list'

interface LinksListItemProps {
  link: Link
}

export function LinksListItem({ link }: LinksListItemProps) {
  return (
    <li className="w-full flex items-center gap-4 lg:gap-5 justify-between border-b border-gray-200 py-3">
      <div className="flex flex-col min-w-0 flex-1">
        <a
          href={link.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-md text-blue-base font-bold truncate"
        >
          {link.shortUrl}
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
          <Button variant="secondary" className="p-0 w-[32px] h-[32px]">
            <CopyIcon size={16} />
          </Button>
          <Button variant="secondary" className="p-0 w-[32px] h-[32px]">
            <TrashIcon size={16} />
          </Button>
        </div>
      </div>
    </li>
  )
}
