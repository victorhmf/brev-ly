import { useParams } from 'react-router-dom'

export function RedirectLink() {
  const { 'short-url': shortUrl } = useParams<{ 'short-url': string }>()

  // TODO: Fetch the original URL using the shortCode and redirect
  // For now, just display the short code
  return (
    <div>
      <p>Redirecting for short code: {shortUrl}</p>
    </div>
  )
}
