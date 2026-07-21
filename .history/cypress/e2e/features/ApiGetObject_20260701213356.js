const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

Given(`i have the Api endpoint {string}`, (url) => {
endpoint = url;
   
});

When(`i send a GET request`, () => {
cy.request({
    methode: getComputedStyle


})

   
});

Then(`the reponse status should be {int}`, (arg0) => {

    
});