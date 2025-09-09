/// <reference types="cypress" />

describe('Testes para a agenda de contatos', () => {
  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Verifica a renderização da página', () => {
    cy.get('input').should('have.length', 3)
    cy.get('button').should('have.length', 1)
  })

  it('Teste de inclusão de um novo contato', () => {
    cy.get('input[type="text"]').type('Tainan')
    cy.get('input[type="email"]').type('tainan@example.com')
    cy.get('input[type="tel"]').type('(11) 12345-6789')
    cy.get('.adicionar').click()
  })

  it('Teste de alteração de contato', () => {
    cy.get(':nth-child(5) > .sc-gueYoa > .edit').click()
    cy.get('input[type="text"]').clear().type('Tainan_editado')
    cy.get('input[type="email"]').clear().type('tainan_editado@example.com')
    cy.get('input[type="tel"]').clear().type('(99) 98765-4321')
    cy.get('.alterar').click()
  })

  it('Teste de remoção de contato', () => {
    cy.get(':nth-child(5) > .sc-gueYoa > .delete').click()
  })
})
