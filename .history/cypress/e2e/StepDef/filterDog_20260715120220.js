var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

Given(`the Dog API endpoint is available`, () => {
    // [Given] Sets up the initial state of the system.
});

When(`I retrieve all dog breeds with page size {int}`, (arg0) => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`I filter breeds where maxWeight is greater than {int}`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I export the filtered breeds to {string} sorted by {string}`, (arg0, arg1) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I filter breeds where avgLifespan is greater than {int}`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I filter breeds where avgLifespan is less than {int}`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I filter breeds where name contains {string}`, (arg0) => {
    // [Then] Describes the expected outcome or result of the scenario.
});

Then(`I export all breeds to {string} sorted by {string}`, (arg0, arg1) => {
    // [Then] Describes the expected outcome or result of the scenario.
});