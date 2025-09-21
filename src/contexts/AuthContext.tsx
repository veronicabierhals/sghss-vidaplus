import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState
} from 'react'

type Papel = 'paciente' | 'medico' | 'admin'

export type Usuario = { id: string; nome: string; papel: Papel }

type AuthContextType = {
  usuario: Usuario | null
  login: (usuario: Usuario) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null)

  useEffect(() => {
    const u = localStorage.getItem('sghss_usuario')
    if (u) setUsuario(JSON.parse(u))
  }, [])

  const login = (u: Usuario) => {
    localStorage.setItem('sghss_usuario', JSON.stringify(u))
    setUsuario(u)
    registrarAuditoria('login', u.nome)
  }

  const logout = () => {
    localStorage.removeItem('sghss_usuario')
    setUsuario(null)
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider')
  return ctx
}

// Função de auditoria
const registrarAuditoria = (acao: string, usuario: string) => {
  const logs = JSON.parse(localStorage.getItem('sghss_auditoria') || '[]')
  logs.push({ acao, usuario, ts: new Date().toISOString() })
  localStorage.setItem('sghss_auditoria', JSON.stringify(logs))
}
