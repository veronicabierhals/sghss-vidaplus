# Sistema de Gestão Hospitalar - VidaPlus

Este projeto é um sistema web para gestão hospitalar, desenvolvido com [Next.js](https://nextjs.org). Ele contempla funcionalidades para pacientes, profissionais de saúde e administradores, incluindo agendamento, histórico clínico, teleconsulta, prontuário eletrônico e muito mais.

## Funcionalidades

- **Login com diferentes perfis:** paciente, profissional e administrador
- **Dashboard personalizado** para cada perfil
- **Sidebar condicional** com navegação específica por perfil
- **Histórico de consultas, exames e tratamentos**
- **Agendamento e cancelamento de consultas e exames**
- **Teleconsulta integrada**
- **Emissão de receitas digitais**
- **Prontuário eletrônico com atualização clínica**
- **Página de erro personalizada**
- **Botão de sair do sistema em todas as páginas (exceto login)**
- **Testes automatizados com Cypress**
- **Mocks para dados de usuários, pacientes, exames, consultas, receitas e prontuários**

## Como rodar o projeto

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

3. Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura de Pastas

- `src/app/` - Páginas do sistema (login, admin, pacientes, profissionais, etc)
- `src/componentes/` - Componentes reutilizáveis (Sidebar, Layouts, Botão de Sair, etc)
- `src/services/mock/` - Arquivos de dados mockados em JSON
- `src/cypress/` - Testes automatizados

## Testes

Para rodar os testes de login e navegação:

```bash
npx cypress open
```

## Tecnologias

- Next.js
- React
- Tailwind CSS
- Cypress (testes)
- JSON (mocks de dados)

## Logins de acesso

Os usuários e senhas para login estão disponíveis no arquivo:

```
src\services\mock\usuarios.json
```

Utilize os dados desse arquivo para acessar o sistema com os diferentes perfis (paciente, profissional e administrador).

## Autor

- Veronica Veiga Bierhals
- RU 3614667

---

Projeto acadêmico para fins de estudo e demonstração.
