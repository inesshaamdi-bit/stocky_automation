const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let response;
let patchBody;


When(`I send a PATCH request`, () => {

    const createdObject = Cypress.env("createdObject");

    const randomString = Math.random().toString(36).replace(/[^a-z]+/g, "").substring(0, 7);

    patchBody = {
        name: `patched_${randomString}`
    };

    cy.request({
        method: "PATCH",
        url: `/objects/${createdObject.id}`,
        body: patchBody,
        headers: {
            "Content-Type": "application/json"
        }
    }).then((res) => {
        response = res;

        Cypress.env("createdObject", res.body);
    });

});

Then(`the PATCH response should have status {int} and return the patched object`, (statusCode) => {

    const originalObject = Cypress.env("createdObject");

    expect(response.status).to.eq(statusCode);

    expect(response.body.id).to.eq(originalObject.id);

    expect(response.body.name).to.eq(patchBody.name);

    expect(response.body.data).to.deep.equal(originalObject.data);

});