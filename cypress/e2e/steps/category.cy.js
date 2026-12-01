
const {
    Given,
    When,
    Then
} = require('@badeball/cypress-cucumber-preprocessor');

const {
    header,
    catalogPage
} = require('../../support/pages');


function findProductInCategory(productName) {

    return cy.wait('@categoryProducts')
        .then(({ response }) => {

            expect(response.statusCode).to.eq(200);

            const products = response.body.data;

            const currentPage = response.body.current_page;
            const lastPage = response.body.last_page;

            expect(products).to.be.an('array').and.not.be.empty;

            const expectedNames = products.map(
                (product) => product.name
            );

            catalogPage.productNames.should(($elements) => {

                const actualNames = [...$elements].map(
                    (element) => element.textContent.trim()
                );

                expect(actualNames).to.deep.eq(expectedNames);
            });

            const productExists = products.some(
                (product) => product.name === productName
            );

            if (productExists) {

                return catalogPage.productByName(productName)
                    .should('be.visible');
            }

            expect(
                currentPage,
                `${productName} must exist in the category`
            ).to.be.lessThan(lastPage);

            catalogPage.openNextPage();

            return findProductInCategory(productName);
        });
}


Given('the catalog includes a Hand Tools category', () => {

    catalogPage.visit();

    catalogPage.productNames
        .should('have.length.greaterThan', 0);

    header.categoriesMenu.click();

    header.handToolsLink.should('be.visible');

    header.categoriesMenu.click();
});


Given('{string} belongs to Hand Tools', (productName) => {

    cy.fixture('products').then((products) => {

        const product = products.combinationPliers;

        expect(product.name).to.eq(productName);
        expect(product.category).to.eq('Hand Tools');

        cy.wrap(product).as('categoryProduct');
    });
});



When('a shopper browses the Hand Tools category', () => {

    cy.get('@categoryProduct').then((product) => {

        cy.intercept({
            hostname: 'api.practicesoftwaretesting.com',
            pathname: '/products'
        }, (req) => {

            const categorySlug =
                req.body?.by_category_slug ??
                req.query?.by_category_slug;

            if (categorySlug === product.categorySlug) {
                req.alias = 'categoryProducts';
            }
        });

        header.openHandTools();
    });
});



Then('the shop identifies the current category as Hand Tools', () => {

    cy.location('pathname')
        .should('eq', '/category/hand-tools');

    catalogPage.categoryTitle
        .should('be.visible')
        .and('contain.text', 'Hand Tools');
});


Then('the catalog listing includes {string}', (productName) => {

    findProductInCategory(productName);
});
