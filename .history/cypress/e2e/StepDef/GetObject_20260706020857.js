const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let response;

When(`I send a GET request`, () => {

const createdObject = Cypress.env("createdObject");

    cy.request({

        method: "GET",

        url: `/objects/${createdObject.id}`

    }).then((res) => {

        response = res;

    });


  
});

Then(`the GET response status should be {int}`, (arg0) => {
    
statusCode

});

Then(`the returned object should match the created object`, () => {


   
});