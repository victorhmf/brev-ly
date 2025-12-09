import { LinkForm } from '../components/link-form'
import { LinksList } from '../components/links-list'
import { Logo } from '../components/logo'

export function Home() {
  return (
    <div className="h-dvh flex flex-col items-center gap-4 lg:gap-8 py-8 px-3 lg:p-24">
      <Logo />
      <div className="w-full flex flex-col justify-center lg:flex-row gap-4 lg:gap-5">
        <LinkForm />
        <LinksList />
      </div>
    </div>
  )
}
