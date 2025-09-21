'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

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
  return (
    <aside className='w-64 min-h-screen bg-green-950 text-white flex flex-col p-4'>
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
  )
}
