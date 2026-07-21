const { defineConfig } = require("cypress");
const cucumber= require('cypress-cucumber-preprocessor').default
module.exports = defineConfig({
  env:{
    USERNAME : 'EmployeeTestAuto',
    PASSWORD : '123'
    
  },
  

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
      on('file:preprocessor', cucumber());
    },
    supportFile:false,
     baseUrl: "https://api.restful-api.dev",
    specPattern:"cypress/e2e/**/*.feature",
  },
});
