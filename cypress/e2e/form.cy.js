describe('SauceDemo Form Testing', () => {

  it('Submit checkout information successfully', () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('.shopping_cart_link').click()
    cy.get('#checkout').click()

    cy.get('#first-name').type('Eman')
    cy.get('#last-name').type('Fatima')
    cy.get('#postal-code').type('54000')
    cy.get('#continue').click()

    cy.get('.title').should('have.text', 'Checkout: Overview')
    cy.url().should('include', 'checkout-step-two.html')
  })

})