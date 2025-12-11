import { Route, Routes } from 'react-router-dom'
import { Home } from './pages/home'
import { NotFound } from './pages/not-found'
import { RedirectLink } from './pages/redirect-link'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:short-url" element={<RedirectLink />} />
      <Route path="/not-found" element={<NotFound />} />
    </Routes>
  )
}
