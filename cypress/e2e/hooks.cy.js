describe('SauceDemo beforeEach Hook Testing', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('Verify login button is visible', () => {
    cy.get('#login-button').should('be.visible')
  })

  it('Verify username field is empty', () => {
    cy.get('#user-name').should('have.value', '')
  })

  it('Verify password field is empty', () => {
    cy.get('#password').should('have.value', '')
  })

})