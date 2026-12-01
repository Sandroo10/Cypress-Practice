
const {
    loginPage,
    header
} = require('./pages');

Cypress.Commands.add('loginAs', (customer) => {

    loginPage.visit();

    loginPage.login(
        customer.email,
        customer.password
    );

    cy.location('pathname')
        .should('eq', '/account');

    return header.accountMenu.should('be.visible');
});
