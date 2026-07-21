const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");




let endpoint;
let requestBody;
let createdPostId;

Given(`the object endpoint is {string}`, (arg0) => {
     endpoint= url
     cy.log(endpoint);
     console.log(endpoint);
});

When(`I send a post request it should return status code {int}`, (statusCode) => {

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

When(`I send a get request it should return status code {int}`, (arg0) => {
  
});

When(`I send a put request it should return status code {int}`, (arg0) => {
    
});

When(`I send a patch request it should return status code {int}`, (arg0) => {
   
});

When(`I send a delete request it should return status code {int}`, (arg0) => {
  
});