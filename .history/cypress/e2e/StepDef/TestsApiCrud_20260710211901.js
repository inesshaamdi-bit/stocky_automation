const { Given, When } = require("cypress-cucumber-preprocessor/steps");

let endpoint;
let requestBody;
let createdObjectId;

Given("the object endpoint is {string}", (url) => {
    endpoint = url;
});

When("I send a post request it should return status code {int}", (statusCode) => {

    const randomString = Math.random().toString(36).substring(2, 8);

    requestBody = {
        name: `autoTest_${randomString}`,
        data: {
            year: 2026,
            price: Math.floor(Math.random() * 5000),
            "CPU model": randomString,
            "Hard disk size": "1 TB"
        }
    };

    return cy.request({
        method: "POST",
        url: endpoint,
        body: requestBody,
        headers: {
            "Content-Type": "application/json"
        }
    }).then((response) => {

        expect(response.status).to.eq(statusCode);

        expect(response.body).to.have.property("id");
        expect(response.body.name).to.eq(requestBody.name);
        expect(response.body.data).to.deep.equal(requestBody.data);

        createdObjectId = response.body.id;

        cy.log(`Created object : ${createdObjectId}`);
    });

});

When("I send a get request it should return status code {int}", (statusCode) => {

    return cy.request({
        method: "GET",
        url: `${endpoint}/${createdObjectId}`
    }).then((response) => {

        expect(response.status).to.eq(statusCode);

        expect(response.body.id).to.eq(createdObjectId);

        expect(response.body.name).to.eq(requestBody.name);

    });

});

When("I send a put request it should return status code {int}", (statusCode) => {

    requestBody.name = "Updated Object";

    return cy.request({
        method: "PUT",
        url: `${endpoint}/${createdObjectId}`,
        body: requestBody
    }).then((response) => {

        expect(response.status).to.eq(statusCode);

        expect(response.body.name).to.eq("Updated Object");

    });

});

When("I send a patch request it should return status code {int}", (statusCode) => {

    return cy.request({
        method: "PATCH",
        url: `${endpoint}/${createdObjectId}`,
        body: {
            name: "Patched Object"
        }
    }).then((response) => {

        expect(response.status).to.eq(statusCode);

        expect(response.body.name).to.eq("Patched Object");

    });

});

When("I send a delete request it should return status code {int}", (statusCode) => {

    return cy.request({
        method: "DELETE",
        url: `${endpoint}/${createdObjectId}`
    }).then((response) => {

        expect(response.status).to.eq(statusCode);

    });

});