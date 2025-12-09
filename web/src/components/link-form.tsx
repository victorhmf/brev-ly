import { InputField } from './input-field'

export function LinkForm() {
  return (
    <form className="w-full flex flex-col items-center justify-center gap-5 p-6 lg:p-8 min-w-[300px] lg:max-w-[380px] bg-gray-100 rounded-lg">
      <h2 className="w-full text-lg text-gray-600 text-left font-bold">
        Novo link
      </h2>
      <div className="w-full flex flex-col gap-4">
        <InputField
          id="original-link"
          label="Link Original"
          placeholder="www.exemplo.com.br"
        />
        <InputField
          id="short-link"
          label="Link Encurtado"
          placeholder="brev.ly/"
        />
      </div>
      <button
        type="submit"
        className="w-full text-white text-md font-semibold bg-blue-base disabled:opacity-50 px-4 py-2 rounded-lg h-12 cursor-pointer"
        disabled
      >
        Salvar Link
      </button>
    </form>
  )
}
