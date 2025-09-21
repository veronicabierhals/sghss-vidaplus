'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menuItems = [
  { label: 'Dashboard', path: '/admin' },
  { label: 'Pacientes', path: '/admin/pacientes' },
  { label: 'Profissionais', path: '/admin/profissionais' },
  { label: 'Internações', path: '/admin/internacoes' },
  { label: 'Consultas', path: '/admin/consultas' },
  { label: 'Financeiro', path: '/admin/financeiro' },
  { label: 'Relatórios', path: '/admin/relatorios' }
]

export default function Sidebar () {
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
