const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");


let requestBody;
let createdPostId;
let updatedObjectId
let updatedBody;
let patchBody;
let patchObjectId

let randomString;
let randomName;
let randomPrice;


Given(`the object endpoint is {string}`, (arg0) => {
    cy.log('Given] Sets up the initial state of the system.')


});

When(`I send a post request it should return status code {int}`, (statusCode) => {
    randomString = Math.random().toString(36).substring(2, 8);

    randomName = `autoTest_${randomString}`;

    randomPrice = Math.floor(Math.random() * 5000);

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

When(`I send a put request it should return status code {int}`, (statusCode) => {

    const randomColor = `color_${randomString}`;

    updatedBody = {

        name: randomName,

        data: {

            year: 2026,
            price: randomPrice,
            "CPU model": randomString,
            "Hard disk size": "2 TB",
            "color": randomColor

        }

    };

    cy.request({

        method: "PUT",

        url: `https://api.restful-api.dev/objects/${createdPostId}`,

        body: updatedBody,

        headers: {

            "Content-Type": "application/json"

        }

    }).then((putResponse) => {

        updatedObjectId = putResponse.body.id
        cy.log(`updated put with ID: ${updatedObjectId}`)

        expect(putResponse.status).to.eq(statusCode);

        expect(putResponse.body.id).to.eq(updatedObjectId);

        expect(putResponse.body.name).to.eq(updatedBody.name);
        expect(putResponse.body.data.price).to.eq(updatedBody.data.price);

        expect(putResponse.body.data).to.deep.equal(updatedBody.data);



    });

});

When(`I send a patch request it should return status code {int}`, (statusCode) => {

    patchBody = {
        name: `patched_${randomString}`
    };

    cy.request({
        method: "PATCH",
        url: `https://api.restful-api.dev/objects/${createdPostId}`,
        body: patchBody,
        headers: {
            "Content-Type": "application/json"
        }
    }).then((patchRes) => {
        patchObjectId = patchRes.body.id
        cy.log(`patched patch with ID: ${patchObjectId}`)

        expect(patchRes.status).to.eq(statusCode);

        expect(patchRes.body.id).to.eq(patchObjectId);

        expect(patchRes.body.name).to.eq(patchBody.name);

        //expect(patchRes.body.data).to.deep.equal(originalObject.data);

    });
});

When(`I send a delete request it should return status code {int}`, (statusCode) => {

    cy.request({

        method: "DELETE",

        url: `https://api.restful-api.dev/objects/${createdPostId}`,



    }).then((deleteRes) => {

        expect(deleteRes.status).to.eq(statusCode);

        expect(deleteRes.body).to.have.property("message");

        expect(deleteRes.body.message).to.eq(
            `Object with id = ${createdPostId} has been deleted.`
        );

    });

});