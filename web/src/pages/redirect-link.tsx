import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { MessageCard } from '../shared/message-card'

export function RedirectLink() {
  const { 'short-url': shortUrl } = useParams<{ 'short-url': string }>()
  const originalUrl = 'https://www.google.com'
  const navigate = useNavigate()

  useEffect(() => {
    setTimeout(() => {
      navigate('/not-found')
    }, 3000)
  }, [navigate])

  // TODO: Fetch the original URL using the shortCode and redirect
  // For now, just display the short code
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
      linkHref={originalUrl}
    />
  )
}
