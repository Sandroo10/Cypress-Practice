
const {
    Given,
    When,
    Then
} = require('@badeball/cypress-cucumber-preprocessor');

const {
    header,
    profilePage
} = require('../../support/pages');


Given('a registered customer has a first name and last name saved in their profile', () => {

    cy.fixture('customer').then((customer) => {

        expect(customer.firstName).to.be.a('string').and.not.be.empty;
        expect(customer.lastName).to.be.a('string').and.not.be.empty;

        cy.wrap(customer, { log: false }).as('customer');
    });
});


Given('the customer is signed in', () => {

    cy.get('@customer').then((customer) => {

        cy.loginAs(customer);
    });
});


When('the customer opens their profile', () => {

    header.openProfile();

    cy.location('pathname')
        .should('eq', '/account/profile');
});


Then('the profile shows their saved first name', () => {

    cy.get('@customer').then((customer) => {

        profilePage.firstNameInput
            .should('be.visible')
            .and('have.value', customer.firstName);
    });
});


Then('it shows their saved last name', () => {

    cy.get('@customer').then((customer) => {

        profilePage.lastNameInput
            .should('be.visible')
            .and('have.value', customer.lastName);
    });
});
