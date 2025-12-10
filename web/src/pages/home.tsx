import { LinkForm } from '../components/link-form'
import { LinksList } from '../components/links-list'
import { Logo } from '../components/logo'

const links = [
  {
    id: '1',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '2',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '3',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '4',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '5',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '6',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '7',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '8',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '9',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '10',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '11',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '12',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
  {
    id: '13',
    originalUrl: 'https://www.google.com',
    shortUrl: 'https://www.google.com',
    createdAt: '2021-01-01',
    visitsCount: 30,
  },
]

export function Home() {
  return (
    <div className="h-dvh flex flex-col items-center gap-4 lg:gap-8 py-8 px-3 lg:p-24">
      <Logo />
      <div className="w-full flex flex-col justify-center lg:flex-row lg:items-start gap-4 lg:gap-5">
        <LinkForm />
        <LinksList links={links} />
      </div>
    </div>
  )
}
