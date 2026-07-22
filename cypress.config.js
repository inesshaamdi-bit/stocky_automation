const { defineConfig } = require("cypress");
const cucumber = require('cypress-cucumber-preprocessor').default;

module.exports = defineConfig({
  // Desactivation du warning de securite Cypress v13+
  allowCypressEnv: true,

  // Déclaration des variables d'environnement
  env: {
    USERNAME: 'EmployeeTestAuto',
    PASSWORD: '123'
  },

  // Configuration de la vidéo
  video: true,

  // Configuration unique du Reporter Mochawesome
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports/html', // Harmonisé en minuscules
    charts: true,
    reportPageTitle: 'Test Results',
    inlineAssets: true,
    saveAllAttempts: true,
    html: true,
    json: true,
    overwrite: true,
    timestamp: 'mmddyyyy_HHMMss'
  },

  e2e: {
    setupNodeEvents(on, config) {
      // Configuration des plugins (Mochawesome + Cucumber)
      require('cypress-mochawesome-reporter/plugin')(on);
      on('file:preprocessor', cucumber());
    },
    supportFile: false,
    specPattern: 'cypress/e2e/**/*.feature',
  },
});
