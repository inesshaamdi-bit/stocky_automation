const { defineConfig } = require("cypress");
const cucumber = require('cypress-cucumber-preprocessor').default;

module.exports = defineConfig({
  env: {
    USERNAME: 'EmployeeTestAuto',
    PASSWORD: '123'
  },


reporter: 'cypress-mochawesome-reporter',
video: true,
reporterOptions: {
    charts: true,
    reportPageTitle: 'test results',
    inlineAssets: true,
    saveAllAttempts: true,
    html: true,
    overwrite: true,
    timestamp: 'mmddyyyy_HHMMss',
    reportDir: 'cypress/Reports/Mochawesome-report'
},

















  e2e: {
    setupNodeEvents(on, config) {
      // Initialize cypress-mochawesome-reporter plugin
      require('cypress-mochawesome-reporter/plugin')(on);
      // Setup cucumber preprocessor
      on('file:preprocessor', cucumber());
      return config;
    },
    supportFile: false,
    baseUrl: "https://api.restful-api.dev",
    specPattern: "cypress/e2e/**/*.feature"
  }
});
