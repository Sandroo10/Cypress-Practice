
class CatalogPage {

    get searchInput() {
        return cy.get('[data-test="search-query"]');
    }

    get searchButton() {
        return cy.get('[data-test="search-submit"]');
    }

    get sortDropdown() {
        return cy.get('[data-test="sort"]');
    }

    get productNames() {
        return cy.get('[data-test="product-name"]');
    }

    get categoryTitle() {
        return cy.get('[data-test="page-title"]');
    }

    get nextPageButton() {
        return cy.get('[data-test="pagination-next"]');
    }

    visit() {
        return cy.visit('/');
    }

    search(productName) {
        this.searchInput.clear();
        this.searchInput.type(productName);
        return this.searchButton.click();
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

    openProduct(productName) {
        return this.productByName(productName).click();
    }

    sortByNameAscending() {
        return this.sortDropdown.select('name,asc');
    }

    openNextPage() {
        return this.nextPageButton.click();
    }

}

module.exports = CatalogPage;
