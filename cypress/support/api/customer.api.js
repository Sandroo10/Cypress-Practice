
class CustomerApi {

    baseUrl = 'https://api.practicesoftwaretesting.com';

    login(customer) {

        return cy.request({
            method: 'POST',
            url: `${this.baseUrl}/users/login`,

            body: {
                email: customer.email,
                password: customer.password
            },

            log: false

        }).then((response) => {

            expect(response.status).to.eq(200);

            expect(response.body.access_token)
                .to.be.a('string')
                .and.not.be.empty;

            return response.body.access_token;
        });
    }

    getFavorites(token) {

        return cy.request({
            method: 'GET',
            url: `${this.baseUrl}/favorites`,

            headers: {
                Authorization: `Bearer ${token}`
            },

            log: false
        }).then((response) => {

            expect(response.status).to.eq(200);
            expect(response.body).to.be.an('array');

            return response.body;
        });
    }

    deleteFavorite(token, favoriteId) {

        return cy.request({
            method: 'DELETE',
            url: `${this.baseUrl}/favorites/${favoriteId}`,

            headers: {
                Authorization: `Bearer ${token}`
            },

            log: false
        }).then((response) => {

            expect(response.status).to.be.oneOf([200, 204]);
        });
    }

    removeFavoriteIfExists(customer, productName) {

        return this.login(customer).then((token) => {

            return this.getFavorites(token)
                .then((favorites) => {

                    const matchingFavorites = favorites.filter(
                        (favorite) =>
                            favorite.product.name === productName
                    );

                    return cy.wrap(matchingFavorites, {
                        log: false
                    }).each((favorite) => {

                        return this.deleteFavorite(
                            token,
                            favorite.id
                        );
                    });
                })
                .then(() => {

                    return this.getFavorites(token);

                }).then((favorites) => {

                    const productExists = favorites.some(
                        (favorite) =>
                            favorite.product.name === productName
                    );

                    expect(
                        productExists,
                        `${productName} must not be saved`
                    ).to.eq(false);
                });
        });
    }

}

module.exports = new CustomerApi();
