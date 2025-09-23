'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import LoginLayout from '../../componentes/LoginLayout'
import usuarios from '../../services/mock/usuarios.json'

export default function LoginPage () {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const router = useRouter()

  useEffect(() => {
    document.body.classList.add('login-bg')
    return () => {
      document.body.classList.remove('login-bg')
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const usuario = usuarios.find(u => u.login === login && u.senha === senha)
    if (!usuario) return setErro('Login ou senha inválidos')

    switch (usuario.tipo) {
      case 'paciente':
        router.push('/pacientes')
        break
      case 'profissional':
        router.push('/profissionais')
        break
      case 'administrador':
        router.push('/admin')
        break
    }
  }

  return (
    <LoginLayout>
      <div
        className='
          bg-green-950 bg-opacity-80 shadow-xl rounded-2xl
          p-6 sm:p-8 md:p-10
          w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl
          mx-auto
        '
      >
        <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-center text-white'>
          VidaPlus
        </h1>

        <form onSubmit={handleSubmit} className='space-y-4 text-left'>
          {erro && (
            <p className='text-bold text-red-500 mb-2 text-sm sm:text-base'>
              {erro}
            </p>
          )}

          <div>
            <label className='block text-sm sm:text-base font-medium mb-1 text-white'>
              Login
            </label>
            <input
              type='text'
              value={login}
              onChange={e => setLogin(e.target.value)}
              className='
                w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2
                focus:ring-2 focus:ring-green-500 focus:outline-none
                text-sm sm:text-base
              '
              required
            />
          </div>

          <div>
            <label className='block text-sm sm:text-base font-medium mb-1 text-white'>
              Senha
            </label>
            <input
              type='password'
              value={senha}
              onChange={e => setSenha(e.target.value)}
              className='
                w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2
                focus:ring-2 focus:ring-green-500 focus:outline-none
                text-sm sm:text-base
              '
              required
            />
          </div>

          <button
            type='submit'
            className='
              w-full bg-green-600 text-white py-2 sm:py-3
              rounded-lg sm:rounded-xl font-semibold
              hover:bg-green-700 transition
              text-sm sm:text-base
            '
          >
            Entrar
          </button>
        </form>
      </div>
    </LoginLayout>
  )
}
