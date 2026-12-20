describe('SauceDemo Negative Assertion Testing', () => {

  it('Verify error message does not exist before login', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="error"]').should('not.exist')
  })

})