
class ProfilePage {

    get title() {
        return cy.get('[data-test="page-title"]');
    }

    get firstNameInput() {
        return cy.get('[data-test="first-name"]');
    }

    get lastNameInput() {
        return cy.get('[data-test="last-name"]');
    }

}

module.exports = ProfilePage;
