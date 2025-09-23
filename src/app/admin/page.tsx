import AuthLayout from '@/componentes/AuthLayout'
import internacoes from '@/services/mock/internacoes.json'
import kpis from '@/services/mock/kpis.json'
import pacientes from '@/services/mock/pacientes.json'

export default function AdminPage () {
  return (
    <AuthLayout>
      <div className='space-y-4 px-3 sm:px-6 lg:px-8'>
        <header>
          <h1 className='text-xl sm:text-3xl lg:text-4xl text-green-950 font-bold'>
            Painel Administrativo
          </h1>
          <p className='text-gray-600 mb-3 text-xs sm:text-base'>
            Bem-vindo, administrador! Aqui você gerencia o hospital.
          </p>
          <div className='border-t-2 sm:border-t-4 border-green-950'></div>
        </header>

        {/* Indicadores rápidos */}
        <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4'>
          <div className='bg-green-700 p-3 sm:p-4 rounded-lg sm:rounded-xl shadow text-center sm:text-left'>
            <p className='text-white text-sm sm:text-base'>Internados</p>
            <p className='text-lg sm:text-2xl text-white font-bold'>
              {kpis.pacientesInternados}
            </p>
          </div>
          <div className='bg-green-700 p-3 sm:p-4 rounded-lg sm:rounded-xl shadow text-center sm:text-left'>
            <p className='text-white text-sm sm:text-base'>Consultas Hoje</p>
            <p className='text-lg sm:text-2xl text-white font-bold'>
              {kpis.consultasHoje}
            </p>
          </div>
          <div className='bg-green-700 p-3 sm:p-4 rounded-lg sm:rounded-xl shadow text-center sm:text-left'>
            <p className='text-white text-sm sm:text-base'>Taxa Ocupação</p>
            <p className='text-lg sm:text-2xl text-white font-bold'>
              {kpis.taxaOcupacao}%
            </p>
          </div>
          <div className='bg-green-700 p-3 sm:p-4 rounded-lg sm:rounded-xl shadow text-center sm:text-left'>
            <p className='text-white text-sm sm:text-base'>Receita Mensal</p>
            <p className='text-lg sm:text-2xl text-white font-bold'>
              R$ {kpis.receitaMensal.toLocaleString('pt-BR')}
            </p>
          </div>
        </section>

        {/* Últimas internações */}
        <section>
          <h2 className='text-base sm:text-xl font-bold mb-2 sm:mb-3'>
            Últimas Internações
          </h2>

          {/* Mobile -> cards / Desktop -> tabela */}
          <div className='block sm:hidden space-y-2'>
            {internacoes.map(i => {
              const paciente = pacientes.find(p => p.id === i.pacienteId)
              return (
                <div
                  key={i.id}
                  className='bg-green-100 rounded-lg p-3 shadow text-xs'
                >
                  <p>
                    <span className='font-bold'>Paciente:</span>{' '}
                    {paciente?.nome}
                  </p>
                  <p>
                    <span className='font-bold'>Leito:</span> {i.leito}
                  </p>
                  <p>
                    <span className='font-bold'>Status:</span> {i.status}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Tabela apenas em telas médias pra cima */}
          <div className='hidden sm:block overflow-x-auto'>
            <table className='w-full bg-green-100 rounded-xl shadow min-w-[500px] text-sm'>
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
                    <tr key={i.id} className='border-b last:border-none'>
                      <td className='p-2'>{paciente?.nome}</td>
                      <td className='p-2'>{i.leito}</td>
                      <td className='p-2'>{i.status}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AuthLayout>
  )
}
