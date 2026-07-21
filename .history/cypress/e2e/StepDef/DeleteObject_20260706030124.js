const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let response;

When(`I send a DELETE request`, () => {

    const createdObject = Cypress.env("createdObject");

    cy.request({

        method: "DELETE",

        url: `/objects/${createdObject.id}`,

       

    }).then((res) => {

        response = res;

    });
});

Then(`the DELETE response should have status {int} and confirm the object deletion`, (statusCode) => {
   
 expect(response.status).to.eq(statusCode);

    expect(response.body).to.have.property("message");

    expect(response.body.message).to.eq(
        `Object with id = ${Cypress.env("createdObject").id} has been deleted.`
    );

});