const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");


let response;
let updatedBody;

When(`I send a PUT request`, () => {

    const createdObject = Cypress.env("createdObject");

    const randomString = Math.random().toString(36).replace(/[^a-z]+/g, "").substring(0, 7);

    const randomName = `updated_${randomString}`;

    const randomPrice = Math.floor(Math.random() * 5000);
    const randomColor = `color_${randomString}`;

    updatedBody = {

        name: randomName,

        data: {

            year: 2027,

            price: randomPrice,

            "CPU model": randomString,

            "Hard disk size": "2 TB",
            "color": randomColor

        }

    };

    cy.request({

        method: "PUT",

        url: `/objects/${createdObject.id}`,

        body: updatedBody,

        headers: {

            "Content-Type": "application/json"

        }

    }).then((res) => {

        response = res;

        // On sauvegarde la nouvelle version de l'objet
        Cypress.env("createdObject", res.body);

    });


});

Then(`the PUT response should have status {int} and return the updated object`, (statusCode) => {

    const updatedObject = Cypress.env("createdObject");

    expect(response.status).to.eq(statusCode);

    expect(response.body.id).to.eq(updatedObject.id);

    expect(response.body.name).to.eq(updatedBody.name);

    expect(response.body.data).to.deep.equal(updatedBody.data);


});