
const {
    Given,
    When,
    Then
} = require('@badeball/cypress-cucumber-preprocessor');

const {
    catalogPage
} = require('../../support/pages');


Given('the catalog contains products with different names', () => {

    catalogPage.visit();

    catalogPage.productNames.should(($products) => {

        const names = [...$products].map(
            (product) => product.textContent.trim()
        );

        expect(new Set(names).size)
            .to.be.greaterThan(1);
    });
});


Given('the shopper is viewing the catalog with no active sorting', () => {

    catalogPage.sortDropdown
        .should('have.value', '');
});



When('a shopper sorts by name from A to Z', () => {

    cy.intercept({
        hostname: 'api.practicesoftwaretesting.com',
        pathname: '/products'
    }, (req) => {

        const sorting = req.body?.sort ?? req.query?.sort;

        if (sorting === 'name,asc') {
            req.alias = 'sortedProducts';
        }
    });

    catalogPage.sortByNameAscending();

    cy.wait('@sortedProducts').then(({ response }) => {

        expect(response.statusCode).to.eq(200);

        const expectedNames = response.body.data.map(
            (product) => product.name
        );

        catalogPage.productNames.should(($products) => {

            const actualNames = [...$products].map(
                (product) => product.textContent.trim()
            );

            expect(actualNames).to.deep.eq(expectedNames);
        });
    });
});



Then('the visible products are ordered alphabetically by name', () => {

    catalogPage.sortDropdown
        .should('have.value', 'name,asc');

    catalogPage.productNames.should(($products) => {

        const actualNames = [...$products].map(
            (product) => product.textContent.trim()
        );

        expect(actualNames.length)
            .to.be.greaterThan(1);

        const expectedNames = [...actualNames].sort(
            (first, second) => first.localeCompare(
                second,
                'en',
                { sensitivity: 'base' }
            )
        );

        expect(actualNames).to.deep.eq(expectedNames);
    });
});
