import { ReactNode } from 'react'
import BotaoSair from './BotaoSair'
import SidebarPaciente from './SidebarPaciente'

export default function AuthLayoutPaciente ({
  children
}: {
  children: ReactNode
}) {
  return (
    <div className='flex min-h-screen'>
      <SidebarPaciente />
      <main className='flex-1 bg-gray-50 p-8'>
        <BotaoSair />
        {children}
      </main>
    </div>
  )
}
