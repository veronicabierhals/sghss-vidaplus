import AuthLayout from '@/componentes/AuthLayout'
import internacoes from '@/services/mock/internacoes.json'
import kpis from '@/services/mock/kpis.json'
import pacientes from '@/services/mock/pacientes.json'

export default function AdminPage () {
  return (
    <AuthLayout>
      <div className='space-y-6'>
        <header>
          <h1 className='text-3xl text-green-950 font-bold'>
            Painel Administrativo
          </h1>
          <p className='text-gray-600 mb-4'>
            Bem-vindo, administrador! Aqui você gerencia o hospital.
          </p>
          <div className='border-t-4 border-green-950 '></div>
        </header>

        {/* Indicadores rápidos */}
        <section className='grid grid-cols-1 md:grid-cols-4 gap-4'>
          <div className='bg-green-700 p-4 rounded-xl shadow'>
            <p className='text-white'>Pacientes Internados</p>
            <p className='text-2xl text-white font-bold'>
              {kpis.pacientesInternados}
            </p>
          </div>
          <div className='bg-green-700 p-4 rounded-xl shadow'>
            <p className='text-white'>Consultas Hoje</p>
            <p className='text-2xl text-white font-bold'>
              {kpis.consultasHoje}
            </p>
          </div>
          <div className='bg-green-700 p-4 rounded-xl shadow'>
            <p className='text-white'>Taxa Ocupação</p>
            <p className='text-2xl text-white font-bold'>
              {kpis.taxaOcupacao}%
            </p>
          </div>
          <div className='bg-green-700 p-4 rounded-xl shadow'>
            <p className='text-white'>Receita Mensal</p>
            <p className='text-2xl text-white font-bold'>
              R$ {kpis.receitaMensal.toLocaleString('pt-BR')}
            </p>
          </div>
        </section>

        {/* Últimas internações */}
        <section>
          <h2 className='text-xl font-bold mb-3'>Últimas Internações</h2>
          <table className='w-full bg-green-100 rounded-xl shadow'>
            <thead className='bg-green-700'>
              <tr>
                <th className='p-2 text-left text-white'>Paciente</th>
                <th className='p-2 text-left text-white'>Leito</th>
                <th className='p-2 text-left text-white'>Status</th>
              </tr>
            </thead>
            <tbody>
              {internacoes.map(i => {
                const paciente = pacientes.find(p => p.id === i.pacienteId)
                return (
                  <tr key={i.id}>
                    <td className='p-2'>{paciente?.nome}</td>
                    <td className='p-2'>{i.leito}</td>
                    <td className='p-2'>{i.status}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      </div>
    </AuthLayout>
  )
}
