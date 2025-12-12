import { LinkForm } from '../components/link-form'
import { LinksList } from '../components/links-list'
import { Logo } from '../components/logo'
import { useLinks } from '../lib/api'

export function Home() {
  const { data: links = [], error } = useLinks()

  return (
    <div className="h-dvh flex flex-col items-center gap-4 lg:gap-8 py-8 px-3 lg:p-24">
      <Logo />
      <div className="w-full flex flex-col justify-center lg:flex-row lg:items-start gap-4 lg:gap-5">
        <LinkForm />
        {error && (
          <div className="w-full text-center text-red-500">
            Erro ao carregar links. Tente novamente.
          </div>
        )}
        <LinksList links={links} />
      </div>
    </div>
  )
}
