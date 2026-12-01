
class HeaderComponent {

    get homeLink() {
        return cy.get('[data-test="nav-home"]');
    }

    get signInLink() {
        return cy.get('[data-test="nav-sign-in"]');
    }

    get categoriesMenu() {
        return cy.get('[data-test="nav-categories"]');
    }

    get handToolsLink() {
        return cy.get('[data-test="nav-hand-tools"]');
    }

    get accountMenu() {
        return cy.get('[data-test="nav-menu"]');
    }

    get profileLink() {
        return cy.get('[data-test="nav-my-profile"]');
    }

    get favoritesLink() {
        return cy.get('[data-test="nav-my-favorites"]');
    }

    openHome() {
        return this.homeLink.click();
    }

    openSignIn() {
        return this.signInLink.click();
    }

    openHandTools() {
        this.categoriesMenu.click();
        return this.handToolsLink.click();
    }

    openProfile() {
        this.accountMenu.click();
        return this.profileLink.click();
    }

    openFavorites() {
        this.accountMenu.click();
        return this.favoritesLink.click();
    }

}

module.exports = HeaderComponent;
