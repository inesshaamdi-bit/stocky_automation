const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let response;

When(`I send a DELETE request`, () => {

    const createdObject = Cypress.env("createdObject");

    cy.request({

        method: "DELETE",

        url: `/objects/${createdObject.id}`,

        headers: {
            "Content-Type": "application/json"
        }

    }).then((res) => {

        response = res;

    });
});

Then(`the DELETE response should have status {int} and confirm the object deletion`, (arg0) => {
   


});