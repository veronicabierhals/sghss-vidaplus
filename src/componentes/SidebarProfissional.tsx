'use client'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const menuItems = [
  { label: 'Dashboard', path: '/profissionais' },
  { label: 'Consultas', path: '/profissionais/consultas' },
  { label: 'Exames', path: '/profissionais/exames' },
  { label: 'Agendar Consulta', path: '/profissionais/agendar-consulta' },
  { label: 'Agendar Exame', path: '/profissionais/agendar-exame' },
  { label: 'Teleconsulta', path: '/profissionais/teleconsulta' },
  { label: 'Receitas Digitais', path: '/profissionais/receitas' },
  { label: 'Prontuário Eletrônico', path: '/profissionais/prontuario' }
]

export default function SidebarProfissional () {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Mobile */}
      <div className='md:hidden p-4 bg-green-950 flex flex-col items-center text-white gap-2'>
        <h2 className='text-lg font-bold'>VidaPlus</h2>
        <button onClick={() => setOpen(!open)} aria-label='Abrir menu'>
          {open ? <X className='w-7 h-7' /> : <Menu className='w-7 h-7' />}
        </button>
      </div>

      {/* Sidebar fixa no desktop */}
      <aside className='hidden md:flex w-64 min-h-screen bg-green-950 text-white flex flex-col p-4'>
        <h2 className='text-xl font-bold mb-8'>VidaPlus</h2>
        <nav className='flex flex-col gap-2'>
          {menuItems.map(item => (
            <Link
              key={item.path}
              href={item.path}
              className={`px-3 py-2 rounded-md hover:bg-green-500 transition ${
                pathname === item.path ? 'bg-green-700 font-semibold' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Sidebar mobile (overlay com animação) */}
      {open && (
        <div className='fixed inset-0 z-50 flex'>
          <div className='w-64 bg-green-950 text-white flex flex-col p-4 animate-slideIn'>
            <h2 className='text-xl font-bold mb-8'>VidaPlus</h2>
            <nav className='flex flex-col gap-2'>
              {menuItems.map(item => (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2 rounded-md hover:bg-green-500 transition ${
                    pathname === item.path ? 'bg-green-700 font-semibold' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div
            className='flex-1 bg-black bg-opacity-50'
            onClick={() => setOpen(false)}
          />
        </div>
      )}
    </>
  )
}
