
const { defineConfig } = require('cypress');

const createBundler = require(
    '@bahmutov/cypress-esbuild-preprocessor'
);

const {
    addCucumberPreprocessorPlugin
} = require('@badeball/cypress-cucumber-preprocessor');

const {
    createEsbuildPlugin
} = require('@badeball/cypress-cucumber-preprocessor/esbuild');

module.exports = defineConfig({

    viewportWidth: 1440,
    viewportHeight: 900,

    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    requestTimeout: 15000,
    responseTimeout: 30000,

    retries: {
        runMode: 1,
        openMode: 0
    },

    video: true,
    screenshotOnRunFailure: true,

    reporter: 'cypress-mochawesome-reporter',

    reporterOptions: {
        consoleReporter: 'spec',
        reportDir: 'cypress/reports',
        reportFilename: 'index',
        reportPageTitle: 'Toolshop Cypress Automation Report',
        charts: true,
        embeddedScreenshots: true,
        inlineAssets: true
    },

    e2e: {

        baseUrl: 'https://practicesoftwaretesting.com',

        specPattern: 'cypress/e2e/**/*.feature',

        supportFile: 'cypress/support/e2e.js',

        testIsolation: true,

        async setupNodeEvents(on, config) {

            on = require('cypress-on-fix')(on);

            await addCucumberPreprocessorPlugin(on, config);

            on(
                'file:preprocessor',
                createBundler({
                    plugins: [
                        createEsbuildPlugin(config)
                    ]
                })
            );

            require('cypress-mochawesome-reporter/plugin')(on);

            return config;
        }
    }
});
