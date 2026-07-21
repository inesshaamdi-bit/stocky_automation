var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

Given(`the object endpoint is {string}`, (arg0) => {
    // [Given] Sets up the initial state of the system.
});

When(`I send a POST request`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the POST response status should be {int}`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

When(`I send a GET request`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the GET response status should be {int}`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`the returned object should match the created object`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
});