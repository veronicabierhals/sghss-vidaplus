import AuthLayoutProfissional from '@/componentes/AuthLayoutProfissional'
import consultas from '@/services/mock/consultas.json'
import exames from '@/services/mock/exames.json'
import pacientes from '@/services/mock/pacientes.json'
import prontuarios from '@/services/mock/prontuarios.json'
import receitas from '@/services/mock/receitas.json'

export default function DashboardProfissional () {
  const profissional = { id: 1, nome: 'Dr. João Silva' } // Simulação
  const minhasConsultas = consultas.filter(
    c => c.profissionalId === profissional.id
  )
  const meusExames = exames.filter(e => e.profissionalId === profissional.id)
  const minhasReceitas = receitas.filter(
    r => r.profissionalId === profissional.id
  )
  const meusProntuarios = prontuarios.filter(
    p => p.profissionalId === profissional.id
  )

  return (
    <AuthLayoutProfissional>
      <div className='space-y-8'>
        <header>
          <h1 className='text-2xl font-bold text-green-900'>
            Bem-vindo(a), {profissional.nome}
          </h1>
          <p className='text-gray-600 mb-4'>
            Gerencie suas consultas, exames, receitas e prontuários.
          </p>
          <div className='border-t-4 border-green-900'></div>
        </header>

        {/* Consultas */}
        <section>
          <h2 className='text-xl font-bold mb-3'>Consultas Agendadas</h2>

          {/* Mobile */}
          <div className='grid gap-4 md:hidden'>
            {minhasConsultas.map(consulta => {
              const paciente = pacientes.find(p => p.id === consulta.pacienteId)
              return (
                <div
                  key={consulta.id}
                  className='bg-green-100 p-4 rounded-xl shadow space-y-2'
                >
                  <p>
                    <span className='font-semibold'>Paciente:</span>{' '}
                    {paciente?.nome}
                  </p>
                  <p>
                    <span className='font-semibold'>Data:</span> {consulta.data}
                  </p>
                  <p>
                    <span className='font-semibold'>Status:</span>{' '}
                    {consulta.status}
                  </p>
                  <div className='flex gap-2'>
                    <button className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 transition'>
                      Cancelar
                    </button>
                    <button className='bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-700 transition'>
                      Teleconsulta
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Desktop */}
          <div className='hidden md:block overflow-x-auto'>
            <table className='w-full bg-green-100 rounded-xl shadow'>
              <thead className='bg-green-700'>
                <tr>
                  <th className='p-2 text-left text-white'>Paciente</th>
                  <th className='p-2 text-left text-white'>Data</th>
                  <th className='p-2 text-left text-white'>Status</th>
                  <th className='p-2 text-left text-white'>Ações</th>
                </tr>
              </thead>
              <tbody>
                {minhasConsultas.map(consulta => {
                  const paciente = pacientes.find(
                    p => p.id === consulta.pacienteId
                  )
                  return (
                    <tr key={consulta.id}>
                      <td className='p-2'>{paciente?.nome}</td>
                      <td className='p-2'>{consulta.data}</td>
                      <td className='p-2'>{consulta.status}</td>
                      <td className='p-2'>
                        <button className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 transition'>
                          Cancelar
                        </button>
                        <button className='bg-blue-500 text-white px-2 py-1 rounded ml-2 hover:bg-blue-700 transition'>
                          Teleconsulta
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Exames */}
        <section>
          <h2 className='text-xl font-bold mb-3'>Exames Solicitados</h2>

          {/* Mobile */}
          <div className='grid gap-4 md:hidden'>
            {meusExames.map(exame => {
              const paciente = pacientes.find(p => p.id === exame.pacienteId)
              return (
                <div
                  key={exame.id}
                  className='bg-green-100 p-4 rounded-xl shadow space-y-2'
                >
                  <p>
                    <span className='font-semibold'>Paciente:</span>{' '}
                    {paciente?.nome}
                  </p>
                  <p>
                    <span className='font-semibold'>Tipo:</span> {exame.tipo}
                  </p>
                  <p>
                    <span className='font-semibold'>Data:</span> {exame.data}
                  </p>
                  <button className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 transition'>
                    Cancelar
                  </button>
                </div>
              )
            })}
          </div>

          {/* Desktop */}
          <div className='hidden md:block overflow-x-auto'>
            <table className='w-full bg-green-100 rounded-xl shadow'>
              <thead className='bg-green-700'>
                <tr>
                  <th className='p-2 text-left text-white'>Paciente</th>
                  <th className='p-2 text-left text-white'>Tipo</th>
                  <th className='p-2 text-left text-white'>Data</th>
                  <th className='p-2 text-left text-white'>Ações</th>
                </tr>
              </thead>
              <tbody>
                {meusExames.map(exame => {
                  const paciente = pacientes.find(
                    p => p.id === exame.pacienteId
                  )
                  return (
                    <tr key={exame.id}>
                      <td className='p-2'>{paciente?.nome}</td>
                      <td className='p-2'>{exame.tipo}</td>
                      <td className='p-2'>{exame.data}</td>
                      <td className='p-2'>
                        <button className='bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 transition'>
                          Cancelar
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Receitas Digitais */}
        <section>
          <h2 className='text-xl font-bold mb-3'>Receitas Digitais Emitidas</h2>

          {/* Mobile */}
          <div className='grid gap-4 md:hidden'>
            {minhasReceitas.map(receita => {
              const paciente = pacientes.find(p => p.id === receita.pacienteId)
              return (
                <div
                  key={receita.id}
                  className='bg-green-100 p-4 rounded-xl shadow space-y-2'
                >
                  <p>
                    <span className='font-semibold'>Paciente:</span>{' '}
                    {paciente?.nome}
                  </p>
                  <p>
                    <span className='font-semibold'>Medicamento:</span>{' '}
                    {receita.medicamento}
                  </p>
                  <p>
                    <span className='font-semibold'>Data:</span> {receita.data}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Desktop */}
          <div className='hidden md:block overflow-x-auto'>
            <table className='w-full bg-green-100 rounded-xl shadow'>
              <thead className='bg-green-700'>
                <tr>
                  <th className='p-2 text-left text-white'>Paciente</th>
                  <th className='p-2 text-left text-white'>Medicamento</th>
                  <th className='p-2 text-left text-white'>Data</th>
                </tr>
              </thead>
              <tbody>
                {minhasReceitas.map(receita => {
                  const paciente = pacientes.find(
                    p => p.id === receita.pacienteId
                  )
                  return (
                    <tr key={receita.id}>
                      <td className='p-2'>{paciente?.nome}</td>
                      <td className='p-2'>{receita.medicamento}</td>
                      <td className='p-2'>{receita.data}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Prontuário Eletrônico */}
        <section>
          <h2 className='text-xl font-bold mb-3'>Prontuário Eletrônico</h2>

          {/* Mobile */}
          <div className='grid gap-4 md:hidden'>
            {meusProntuarios.map(prontuario => {
              const paciente = pacientes.find(
                p => p.id === prontuario.pacienteId
              )
              return (
                <div
                  key={prontuario.id}
                  className='bg-green-100 p-4 rounded-xl shadow space-y-2'
                >
                  <p>
                    <span className='font-semibold'>Paciente:</span>{' '}
                    {paciente?.nome}
                  </p>
                  <p>
                    <span className='font-semibold'>Informações:</span>{' '}
                    {prontuario.infoClinicas}
                  </p>
                  <p>
                    <span className='font-semibold'>Última Atualização:</span>{' '}
                    {prontuario.dataAtualizacao}
                  </p>
                  <button className='bg-green-600 text-white px-2 py-1 rounded hover:bg-green-800 transition'>
                    Atualizar
                  </button>
                </div>
              )
            })}
          </div>

          {/* Desktop */}
          <div className='hidden md:block overflow-x-auto'>
            <table className='w-full bg-green-100 rounded-xl shadow'>
              <thead className='bg-green-700'>
                <tr>
                  <th className='p-2 text-left text-white'>Paciente</th>
                  <th className='p-2 text-left text-white'>
                    Informações Clínicas
                  </th>
                  <th className='p-2 text-left text-white'>
                    Última Atualização
                  </th>
                  <th className='p-2 text-left text-white'>Ações</th>
                </tr>
              </thead>
              <tbody>
                {meusProntuarios.map(prontuario => {
                  const paciente = pacientes.find(
                    p => p.id === prontuario.pacienteId
                  )
                  return (
                    <tr key={prontuario.id}>
                      <td className='p-2'>{paciente?.nome}</td>
                      <td className='p-2'>{prontuario.infoClinicas}</td>
                      <td className='p-2'>{prontuario.dataAtualizacao}</td>
                      <td className='p-2'>
                        <button className='bg-green-600 text-white px-2 py-1 rounded hover:bg-green-800 transition'>
                          Atualizar
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AuthLayoutProfissional>
  )
}
