describe('SauceDemo Custom Command Testing', () => {

  it('Login using a reusable custom command', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.login('standard_user', 'secret_sauce')

    cy.get('.title').should('have.text', 'Products')
  })

})