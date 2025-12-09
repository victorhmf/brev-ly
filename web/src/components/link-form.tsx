import { Button } from '../shared/button'
import { Input } from '../shared/input'

export function LinkForm() {
  return (
    <form className="w-full flex flex-col items-center justify-center gap-5 p-6 lg:p-8 min-w-[300px] lg:max-w-[380px] bg-gray-100 rounded-lg">
      <h2 className="w-full text-lg text-gray-600 text-left font-bold">
        Novo link
      </h2>
      <div className="w-full flex flex-col gap-4">
        <Input
          id="original-link"
          label="Link Original"
          placeholder="www.exemplo.com.br"
        />
        <Input id="short-link" label="Link Encurtado" placeholder="brev.ly/" />
      </div>
      <Button type="submit" variant="primary" className="w-full">
        Salvar Link
      </Button>
    </form>
  )
}
