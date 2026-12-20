describe('SauceDemo Navigation Testing', () => {

  it('Navigate to the shopping cart', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('.shopping_cart_link').click()
    cy.url().should('include', '/cart.html')
    cy.get('.title').should('have.text', 'Your Cart')
  })

  it('Navigate between Products and Cart pages', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('.title').should('have.text', 'Products')

    cy.get('.shopping_cart_link').click()
    cy.get('.title').should('have.text', 'Your Cart')

    cy.get('#continue-shopping').click()
    cy.get('.title').should('have.text', 'Products')
  })

})