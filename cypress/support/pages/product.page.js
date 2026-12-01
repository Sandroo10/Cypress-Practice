
class ProductPage {

    get productName() {
        return cy.get('[data-test="product-name"]');
    }

    get addToFavoritesButton() {
        return cy.get('[data-test="add-to-favorites"]');
    }

    get successMessage() {
        return cy.get('.toast-success');
    }

    addToFavorites() {
        return this.addToFavoritesButton.click();
    }

}

module.exports = ProductPage;
