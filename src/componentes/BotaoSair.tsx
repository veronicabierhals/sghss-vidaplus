'use client'
import { useRouter } from 'next/navigation'

export default function BotaoSair () {
  const router = useRouter()
  function handleLogout () {
    // Aqui você pode limpar tokens, dados, etc.
    router.push('/login')
  }
  return (
    <button
      onClick={handleLogout}
      className='bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-800 transition absolute top-6 right-8 z-50'
      title='Sair do sistema'
    >
      Sair
    </button>
  )
}
