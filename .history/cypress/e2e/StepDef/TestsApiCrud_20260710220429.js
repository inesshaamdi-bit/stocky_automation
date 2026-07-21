const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");


let requestBody;
let createdPostId;
let updatedBody;
const randomString = Math.random().toString(36).substring(2, 8);

    const randomName = `autoTest_${randomString}`;

    const randomPrice = Math.floor(Math.random() * 5000);

Given(`the object endpoint is {string}`, (arg0) => {
    cy.log('Given] Sets up the initial state of the system.')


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

    cy.request({

        method: "POST",

        url: "https://api.restful-api.dev/objects",

        body: requestBody,

        headers: {
            "Content-Type": "application/json"
        }

    }).then((response) => {


        expect(response.status).to.eq(statusCode);

        expect(response.body).to.have.property("id");

        expect(response.body).to.have.property("name");

        expect(response.body).to.have.property("data");

        expect(response.body).to.have.property('createdAt')

        // Vérifie que les données envoyées sont bien celles reçues

        expect(response.body.name).to.eq(requestBody.name);

        expect(response.body.data).to.deep.equal(requestBody.data)

        createdPostId = response.body.id
        cy.log(`Created post with ID: ${createdPostId}`)
    });

});

When(`I send a get request it should return status code {int}`, (statusCode) => {

    cy.request({

        method: "GET",

        url: `https://api.restful-api.dev/objects/${createdPostId}`

    }).then((getResponse) => {


        expect(getResponse.status).to.eq(statusCode);

        expect(getResponse.body.id).to.eq(createdPostId);

        expect(getResponse.body.name).to.eq(requestBody.name);
        expect(getResponse.body.data.price).to.eq(requestBody.data.price);

        expect(getResponse.body.data).to.deep.equal(requestBody.data);

    });


});

When(`I send a put request it should return status code {int}`, (arg0) => {








});

When(`I send a patch request it should return status code {int}`, (arg0) => {

});

When(`I send a delete request it should return status code {int}`, (arg0) => {

});