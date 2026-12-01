
const LoginPage = require('./login.page');
const CatalogPage = require('./catalog.page');
const ProductPage = require('./product.page');
const ProfilePage = require('./profile.page');
const FavoritesPage = require('./favorites.page');

const HeaderComponent = require(
    '../components/header.component'
);

module.exports = {
    loginPage: new LoginPage(),
    catalogPage: new CatalogPage(),
    productPage: new ProductPage(),
    profilePage: new ProfilePage(),
    favoritesPage: new FavoritesPage(),
    header: new HeaderComponent()
};
