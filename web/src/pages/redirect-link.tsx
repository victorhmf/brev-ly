import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useLink } from '../lib/api'
import { MessageCard } from '../shared/message-card'

export function RedirectLink() {
  const { 'short-url': shortUrl } = useParams<{ 'short-url': string }>()
  const navigate = useNavigate()
  const { data: link, isError } = useLink(shortUrl ?? '')

  useEffect(() => {
    if (!shortUrl || isError) {
      navigate('/not-found', { replace: true })
      return
    }

    if (link) {
      window.location.href = link.originalUrl
    }
  }, [link, isError, navigate, shortUrl])

  return (
    <MessageCard
      imgSrc="/assets/logo-icon.svg"
      imgAlt="Brev.ly"
      imgWidth={48}
      imgHeight={48}
      title="Redirecionando..."
      description={
        <>
          O link será aberto automaticamente em alguns instantes. <br />
          Não foi redirecionado?{' '}
        </>
      }
      linkText="Acesse aqui"
      linkHref={link?.originalUrl || '#'}
    />
  )
}
