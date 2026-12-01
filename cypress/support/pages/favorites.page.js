
class FavoritesPage {

    get title() {
        return cy.get('[data-test="page-title"]');
    }

    get favoriteCards() {
        return cy.get('[data-test^="favorite-"]');
    }

    productByName(productName) {

        const escapedName = productName.replace(
            /[.*+?^${}()|[\]\\]/g,
            '\\$&'
        );

        return cy.contains(
            '[data-test="product-name"]',
            new RegExp(`^\\s*${escapedName}\\s*$`)
        );
    }

    removeButton(productName) {

        return this.productByName(productName)
            .closest('[data-test^="favorite-"]')
            .find('[data-test="delete"]');
    }

    removeProduct(productName) {
        return this.removeButton(productName).click();
    }

}

module.exports = FavoritesPage;
