var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');
let createdPostId

Given(`I have the api endpoint {string}`, (arg0) => {
     cy.log('Given] Sets up the initial state of the system.')
    
});

When(`I send a post request it should return a status code of {int}`, (arg0) => {
    cy.log('When] Sends a POST request and checks the response.')
    // [When] Describes the action or event that triggers the scenario.
    cy.request({
        method: 'POST',
        url: "https://api.restful-api.dev/objects",
        body: {
            "name": "Automation Test Object",
            data: {
                "year": 2026,
                "price": 2026.99,
                "CPU model": "auto test model",
                "Hard disk size": "1 TB"
            }
        },
        headers: {
            'Content-Type': 'application/json'
        }
    }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('id')
        createdPostId = response.body.id
        cy.log(`Created post with ID: ${createdPostId}`)
    })
});