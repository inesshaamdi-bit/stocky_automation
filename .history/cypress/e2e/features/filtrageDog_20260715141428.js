var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

Given(`the dogs endpoint is {string}`, (arg0) => {
    // [Given] Sets up the initial state of the system.
});

When(`I send a GET request to the dogs endpoint`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the response status code should be {int}`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I extract the dog breed name maximum weight and average lifespan`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I sort the dogs by maximum weight from highest to lowest`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I save the dogs table into {string}`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`the Excel file should be created successfully`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
});