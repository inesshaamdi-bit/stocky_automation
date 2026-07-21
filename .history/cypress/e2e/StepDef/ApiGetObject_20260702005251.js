const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");
let endpoint;
let response;
Given(`i have the Api endpoint {string}`, (url) => {
    endpoint = url;
    console.log(endpoint);
    cy.log(`Endpoint : ${endpoint}`);

});

When(`i send a GET request`, () => {
    cy.request({
        method: 'GET',
        url: endpoint,

    }).then((res) => {

        response = res;


    });
});

Then(`the response status should be {int}`, (statusCode) => {

    cy.log('Checking the response')
    expect(response.status).to.eq(statusCode);

    expect(response.body).to.have.property('id');
    expect(response.body.id).to.eq('ff8081819d82fab6019f1fcdd58207aa');
    expect(response.body).to.have.property('name');
    expect(response.body).to.have.property('data');

    expect(response.body.data).to.have.property('year');
    expect(response.body.data).to.have.property('price');
    expect(response.body.data).to.have.property('CPU model');

    cy.log(`ID: ${response.body.id}`);
    cy.log(`Name: ${response.body.name}`);
    cy.log(`Price: ${response.body.data.price}`);
cy.log(`Price: ${response.body.data.year}`);
cy.log(`Price: ${response.body.data.CPU model}`);
})


