/// <reference types="cypress" />

describe('Login', () => {
  it('deve realizar login como paciente', () => {
    cy.visit('/login')
    cy.get('input[type="text"]').type('paciente1')
    cy.get('input[type="password"]').type('1234')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/pacientes')
  })

  it('deve realizar login como profissional', () => {
    cy.visit('/login')
    cy.get('input[type="text"]').type('profissional1')
    cy.get('input[type="password"]').type('1234')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/profissionais')
  })

  it('deve realizar login como administrador', () => {
    cy.visit('/login')
    cy.get('input[type="text"]').type('admin1')
    cy.get('input[type="password"]').type('1234')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/admin')
  })

  it('deve mostrar erro com credenciais inválidas', () => {
    cy.visit('/login')
    cy.get('input[type="text"]').type('usuario_invalido')
    cy.get('input[type="password"]').type('senha_errada')
    cy.get('button[type="submit"]').click()
    cy.contains('Login ou senha inválidos').should('be.visible')
  })
})
