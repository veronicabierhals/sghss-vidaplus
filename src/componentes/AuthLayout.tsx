import { ReactNode } from 'react'
import BotaoSair from './BotaoSair'
import SidebarAdmin from './SidebarAdmin'

export default function AuthLayout ({ children }: { children: ReactNode }) {
  return (
    <div className='flex min-h-screen relative'>
      <SidebarAdmin />
      <main className='flex-1 bg-gray-50 p-8'>
        <BotaoSair />
        {children}
      </main>
    </div>
  )
}
