var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

Given(`I am on the login page`, () => {
    // [Given] Sets up the initial state of the system.
});

When(`I enter valid credentials`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`I should be redirected to the dashboard page`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
});

When(`I enter {string} in the username fieled`, (arg0) => {
    // [When] Describes the action or event that triggers the scenario.
});

When(`I enter {string} in the password fieled`, (arg0) => {
    // [When] Describes the action or event that triggers the scenario.
});

When(`i click the login button`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`I should see an error message {string}"`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});