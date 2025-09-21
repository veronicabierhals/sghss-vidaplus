export async function buscarPacientes () {
  const r = await fetch('/mocks/pacientes.json')
  if (!r.ok) throw new Error('Erro ao buscar pacientes')
  return r.json()
}

export async function buscarPacientePorId (id: string) {
  const pacientes = await buscarPacientes()
  return pacientes.find((p: any) => p.id === id)
}

export async function buscarProfissionais () {
  const r = await fetch('/mocks/profissionais.json')
  if (!r.ok) throw new Error('Erro ao buscar profissionais')
  return r.json()
}
