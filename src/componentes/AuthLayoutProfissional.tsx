import { ReactNode } from 'react'
import BotaoSair from './BotaoSair'
import SidebarProfissional from './SidebarProfissional'

export default function AuthLayoutProfissional ({
  children
}: {
  children: ReactNode
}) {
  return (
    <div className='flex min-h-screen'>
      <SidebarProfissional />
      <main className='flex-1 bg-gray-50 p-8'>
        <BotaoSair />
        {children}
      </main>
    </div>
  )
}
