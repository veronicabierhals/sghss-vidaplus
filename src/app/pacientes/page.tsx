import AuthLayoutPaciente from '@/componentes/AuthLayoutPaciente'
import consultas from '@/services/mock/consultas.json'
import exames from '@/services/mock/exames.json'
import pacientes from '@/services/mock/pacientes.json'
import profissionais from '@/services/mock/profissionais.json'
import tratamentos from '@/services/mock/tratamentos.json'

export default function DashboardPaciente () {
  const paciente = pacientes[0] // Simulação
  const minhasConsultas = consultas.filter(c => c.pacienteId === paciente.id)
  const meusExames = exames.filter(e => e.pacienteId === paciente.id)
  const meusTratamentos = tratamentos.filter(t => t.pacienteId === paciente.id)

  return (
    <AuthLayoutPaciente>
      <div className='space-y-8'>
        <header>
          <h1 className='text-2xl font-bold text-green-900'>
            Bem-vindo(a), {paciente.nome}
          </h1>
          <p className='text-gray-600 mb-4'>
            Aqui você acompanha seu histórico e agenda consultas/exames.
          </p>
          <div className='border-t-4 border-green-900'></div>
        </header>

        {/* Histórico Clínico */}
        <section>
          <h2 className='text-xl font-bold mb-3'>Histórico de Consultas</h2>

          {/* Mobile (cards) */}
          <div className='grid gap-4 md:hidden'>
            {minhasConsultas.map(consulta => {
              const medico = profissionais.find(
                p => p.id === consulta.profissionalId
              )
              return (
                <div
                  key={consulta.id}
                  className='bg-green-100 p-4 rounded-xl shadow space-y-2'
                >
                  <p>
                    <span className='font-semibold'>Data:</span> {consulta.data}
                  </p>
                  <p>
                    <span className='font-semibold'>Profissional:</span>{' '}
                    {medico?.nome}
                  </p>
                  <p>
                    <span className='font-semibold'>Status:</span>{' '}
                    {consulta.status}
                  </p>
                  <div className='flex gap-2'>
                    <button className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 transition'>
                      Cancelar
                    </button>
                    {consulta.status === 'Agendada' && (
                      <button className='bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-700 transition'>
                        Entrar Teleconsulta
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Desktop (tabela) */}
          <div className='hidden md:block overflow-x-auto'>
            <table className='w-full bg-green-100 rounded-xl shadow'>
              <thead className='bg-green-700'>
                <tr>
                  <th className='p-2 text-left text-white'>Data</th>
                  <th className='p-2 text-left text-white'>Profissional</th>
                  <th className='p-2 text-left text-white'>Status</th>
                  <th className='p-2 text-left text-white'>Ações</th>
                </tr>
              </thead>
              <tbody>
                {minhasConsultas.map(consulta => {
                  const medico = profissionais.find(
                    p => p.id === consulta.profissionalId
                  )
                  return (
                    <tr key={consulta.id}>
                      <td className='p-2'>{consulta.data}</td>
                      <td className='p-2'>{medico?.nome}</td>
                      <td className='p-2'>{consulta.status}</td>
                      <td className='p-2'>
                        <button className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 transition'>
                          Cancelar
                        </button>
                        {consulta.status === 'Agendada' && (
                          <button className='bg-blue-500 text-white px-2 py-1 rounded ml-2 hover:bg-blue-700 transition'>
                            Entrar Teleconsulta
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Histórico de Exames */}
        <section>
          <h2 className='text-xl font-bold mb-3'>Histórico de Exames</h2>

          {/* Mobile (cards) */}
          <div className='grid gap-4 md:hidden'>
            {meusExames.map(exame => (
              <div
                key={exame.id}
                className='bg-green-100 p-4 rounded-xl shadow space-y-2'
              >
                <p>
                  <span className='font-semibold'>Data:</span> {exame.data}
                </p>
                <p>
                  <span className='font-semibold'>Tipo:</span> {exame.tipo}
                </p>
                <p>
                  <span className='font-semibold'>Resultado:</span>{' '}
                  {exame.resultado}
                </p>
                <button className='bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-700 transition'>
                  Visualizar
                </button>
              </div>
            ))}
          </div>

          {/* Desktop (tabela) */}
          <div className='hidden md:block overflow-x-auto'>
            <table className='w-full bg-green-100 rounded-xl shadow'>
              <thead className='bg-green-700'>
                <tr>
                  <th className='p-2 text-left text-white'>Data</th>
                  <th className='p-2 text-left text-white'>Tipo</th>
                  <th className='p-2 text-left text-white'>Resultado</th>
                  <th className='p-2 text-left text-white'>Ações</th>
                </tr>
              </thead>
              <tbody>
                {meusExames.map(exame => (
                  <tr key={exame.id}>
                    <td className='p-2'>{exame.data}</td>
                    <td className='p-2'>{exame.tipo}</td>
                    <td className='p-2'>{exame.resultado}</td>
                    <td className='p-2'>
                      <button className='bg-blue-500 text-white px-2 py-1 rounded ml-2 hover:bg-blue-700 transition'>
                        Visualizar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Histórico de Tratamentos */}
        <section>
          <h2 className='text-xl font-semibold mb-3'>Tratamentos Realizados</h2>
          <ul className='list-disc ml-5'>
            {meusTratamentos.map(tratamento => (
              <li key={tratamento.id}>
                {tratamento.descricao} ({tratamento.data})
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AuthLayoutPaciente>
  )
}
