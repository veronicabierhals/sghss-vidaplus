export default function NotFound () {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-red-50'>
      <h1 className='text-4xl font-bold text-red-700 mb-4'>
        404 - Página não encontrada
      </h1>
      <p className='text-lg text-gray-700 mb-8'>
        Desculpe, a página que você procura não existe.
      </p>
      <a
        href='/login'
        className='bg-red-600 text-white px-4 py-2 rounded hover:bg-red-800 transition'
      >
        Voltar para o Login
      </a>
    </div>
  )
}
