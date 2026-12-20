describe('SauceDemo Assertion Testing', () => {

  it('Verify username field is visible', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').should('be.visible')
  })

  it('Verify application heading text', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('.login_logo').should('have.text', 'Swag Labs')
  })

  it('Verify password field attribute', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#password').should('have.attr', 'type', 'password')
  })

})