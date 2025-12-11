import { MessageCard } from '../shared/message-card'

export function NotFound() {
  return (
    <MessageCard
      imgSrc="/assets/404.svg"
      imgAlt="Brev.ly"
      imgWidth={164}
      imgHeight={72}
      title="Link não encontrado"
      description={
        <>
          O link que você está tentando acessar não existe, foi removido ou é
          uma URL inválida. Saiba mais em
        </>
      }
      linkText="brev.ly."
      linkHref="#"
    />
  )
}
