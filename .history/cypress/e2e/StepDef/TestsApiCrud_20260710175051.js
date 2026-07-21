var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

Given(`the object endpoint is {string}`, (arg0) => {
    // [Given] Sets up the initial state of the system.
});

When(`I send a POST request`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the POST response status should be {int} and the object should be created`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

When(`I send a GET request`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the GET response should return status {int} and match the created object`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

When(`I send a PUT request`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the PUT response should have status {int} and return the updated object`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

When(`I send a PATCH request`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the PATCH response should have status {int} and return the patched object`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

When(`I send a DELETE request`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the DELETE response should have status {int} and confirm the object deletion`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});