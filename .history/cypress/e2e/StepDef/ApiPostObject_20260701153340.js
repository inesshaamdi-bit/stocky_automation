const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let endpoint

Given(`i have the Api endpoint "{string}`, (url) => {

   endpoint = url; 
    
});

When(`i send a post request`, () => {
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

Then(`the response status should be {int}`, (arg0) => {
    
    
});