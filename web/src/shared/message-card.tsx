import type { ReactNode } from 'react'

interface MessageCardProps {
  imgSrc: string
  imgAlt: string
  imgWidth?: number
  imgHeight?: number
  title: string
  description: ReactNode
  linkText: string
  linkHref: string
}

export function MessageCard({
  imgSrc,
  imgAlt,
  imgWidth = 48,
  imgHeight = 48,
  title,
  description,
  linkText,
  linkHref,
}: MessageCardProps) {
  return (
    <div className="h-dvh p-4 flex items-center justify-center">
      <div className="w-full max-w-[580px] px-5 py-12 flex flex-col items-center justify-center gap-6 rounded-lg bg-white">
        <img src={imgSrc} alt={imgAlt} width={imgWidth} height={imgHeight} />
        <span className="text-lg text-gray-600 font-bold">{title}</span>
        <span className="text-md text-gray-500 text-center">
          {description}{' '}
          <a
            href={linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-base underline font-semibold"
          >
            {linkText}
          </a>
        </span>
      </div>
    </div>
  )
}
