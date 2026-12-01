
const {
    Given,
    When,
    Then,
    After
} = require('@badeball/cypress-cucumber-preprocessor');

const {
    header,
    catalogPage,
    productPage,
    favoritesPage
} = require('../../support/pages');

const customerApi = require('../../support/api/customer.api');


Given('a signed-in customer has not saved {string} as a favorite', (productName) => {

    cy.fixture('customer').then((customer) => {

        customerApi.removeFavoriteIfExists(
            customer,
            productName
        );

        cy.loginAs(customer);
    });
});


When('the customer adds {string} to their favorites', (productName) => {

    catalogPage.visit();

    catalogPage.search(productName);

    catalogPage.productByName(productName)
        .should('be.visible');

    catalogPage.openProduct(productName);

    productPage.productName
        .should('be.visible')
        .and('contain.text', productName);

    productPage.addToFavorites();
});


Then('the shop confirms the product was added', () => {

    productPage.successMessage
        .should('be.visible')
        .and(
            'contain.text',
            'Product added to your favorites list.'
        );
});


Then("the customer's favorites list includes {string}", (productName) => {

    header.openFavorites();

    cy.location('pathname')
        .should('eq', '/account/favorites');

    favoritesPage.title
        .should('be.visible')
        .and('contain.text', 'Favorites');

    favoritesPage.productByName(productName)
        .should('be.visible');
});


After({ tags: '@favorites' }, () => {

    cy.fixture('customer').then((customer) => {

        cy.fixture('products').then((products) => {

            return customerApi.removeFavoriteIfExists(
                customer,
                products.combinationPliers.name
            );
        });
    });
});
