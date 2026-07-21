const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");


let endpoint;
let requestBody;
let createdPostId;



Given(`the object endpoint is {string}`, (url) => {

    endpoint= url
     cy.log(endpoint);
     console.log(endpoint);
});

When(`I send a POST request the POST response status should be {int} and the object should be created`, (statusCode) => {

    const randomString = Math.random().toString(36).substring(2, 8);

    const randomName = `autoTest_${randomString}`;

    const randomPrice = Math.floor(Math.random() * 5000);

    requestBody = {
        name: randomName,

        data: {
            year: 2026,
            price: randomPrice,
            "CPU model": randomString,
            "Hard disk size": "1 TB"
        }
    };

    
cy.log(`Endpoint = ${endpoint}`);
console.log("Endpoint =", endpoint);
console.log("BaseUrl =", Cypress.config("baseUrl"));

    cy.request({

        method: "POST",

        url: endpoint,

        body: requestBody,

        headers: {
            "Content-Type": "application/json"
        }

    }).then((response) => {

        expect(response.status).to.eq(statusCode);

    expect(response.body).to.have.property("id");

    expect(response.body).to.have.property("name");

    expect(response.body).to.have.property("data");

    // Vérifie que les données envoyées sont bien celles reçues

    expect(response.body.name).to.eq(requestBody.name);

    expect(response.body.data).to.deep.equal(requestBody.data);

    createdPostId = response.body.id
    cy.log(`Created post with ID: ${createdPostId}`)


    });


});

/*Then(`the POST response status should be {int} and the object should be created`, (statusCode) => {

    


});*/

When(`I send a GET request`, () => {
   
});

Then(`the GET response should return status {int} and match the created object`, (arg0) => {
   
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