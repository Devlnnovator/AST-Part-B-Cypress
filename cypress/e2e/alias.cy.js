describe('SauceDemo Alias Testing', () => {

  it('Reuse username field using an alias', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('#user-name').as('usernameField')

    cy.get('@usernameField').type('standard_user')

    cy.get('@usernameField').should('have.value', 'standard_user')
  })

})