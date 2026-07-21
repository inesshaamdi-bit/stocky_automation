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
Then(`the GET response should return status {int} and match the created object`, (statusCode) => 
Then(`the GET response status should be {int}`, (statusCode) => {
    
 expect(response.status).to.eq(statusCode);




 const createdObject = Cypress.env("createdObject");

    expect(response.body.id).to.eq(createdObject.id);

    expect(response.body.name).to.eq(createdObject.name);

    expect(response.body.data).to.deep.equal(createdObject.data);

   
});