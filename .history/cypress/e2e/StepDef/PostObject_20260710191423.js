const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");


let endpoint;
let response;
let requestBody;

Given(`the object endpoint is {string}`, (url) => {

    endpoint = url
});

When(`I send a POST request`, () => {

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

    cy.request({

        method: "POST",

        url: endpoint,

        body: requestBody,

        headers: {
            "Content-Type": "application/json"
        }

    }).then((response) => {

        response = res;

        Cypress.env("createdObject", res.body);

    });



});

Then(`the POST response status should be {int}`, (statusCode) => {

    expect(response.status).to.eq(statusCode);

    expect(response.body).to.have.property("id");

    expect(response.body).to.have.property("name");

    expect(response.body).to.have.property("data");
    
        expect(response.body).to.have.property('createdAt')

    // Vérifie que les données envoyées sont bien celles reçues
    
    expect(response.body.name).to.eq(requestBody.name);

    expect(response.body.data).to.deep.equal(requestBody.data);


});