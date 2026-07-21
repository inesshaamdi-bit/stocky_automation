const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let endpoint
let response
let createdPostId
let createdPostName
let createdPostData
let createdPostPrice

Given(`i have the Api endpoint "{string}`, (url) => {

    endpoint = url;

});

When(`i send a post request`, () => {
    cy.log(' Sends a POST request .')

    const randomString = Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7);
    const randomName = `autoTest_${randomString}`
    const randomPrice = Math.floor(Math.random() * 5000);


    const body = {
        name: randomName,
        data: {
            year: 2026,
            price: randomPrice,
            "CPU model": randomString,
            "Hard disk size": "1 TB"
        }
    };

    cy.request({
        method: 'POST',
        url: endpoint,
        body: body,
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': '<your_api_key>'
        }
    }).then((res) => {

        response = res;

    });


});

Then(`the response status should be {int}`, (statusCode) => {
    cy.log(' Check the response .')
    expect(response.status).to.eq(statusCode);

    expect(response.body).to.have.property('id');
    expect(response.body).to.have.property('name');
    expect(response.body).to.have.property('data');
    expect(response.body.data).to.have.property('price');
    createdPostId = response.body.id;
    createdPostName = response.body.name;
    createdPostData = response.body.data;
    createdPostPrice = response.body.price;

    cy.log(`Created post with ID: ${createdPostId}`);
    cy.log(`Created post with Name: ${createdPostName}`);
    cy.log(`Created post with Data: ${createdPostData}`);
    cy.log(`Created post with Data: ${createdPostPrice}`);
});