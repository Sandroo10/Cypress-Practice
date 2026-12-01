
class LoginPage {

    get emailInput() {
        return cy.get('[data-test="email"]');
    }

    get passwordInput() {
        return cy.get('[data-test="password"]');
    }

    get loginButton() {
        return cy.get('[data-test="login-submit"]');
    }

    visit() {
        return cy.visit('/auth/login');
    }

    login(email, password) {

        this.emailInput.type(email);

        this.passwordInput.type(password, {
            log: false
        });

        return this.loginButton.click();
    }

}

module.exports = LoginPage;
