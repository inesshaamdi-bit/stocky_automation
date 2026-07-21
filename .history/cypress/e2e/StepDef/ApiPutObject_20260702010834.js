const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");
let endpoint
let response
let createdPutName
let createdPuttPrice
Given(`i have the Api endpoint "{string}`, (arg0) => {
endpoint = url;
    
});

When(`i send a put request`, () => {
    // [When] Describes the action or event that triggers the scenario.
});

Then(`the response status should be {int}`, (arg0) => {
    
});