const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

Given(`i have the Api endpoint {string}`, (url) => {
    endpoint = url;

});

When(`i send a GET request`, () => {
    cy.request({
        method: 'GET',
        url: `${endpoint}/${createdPostId}`,

    }).then((res) => {

        response = res;


});

Then(`the reponse status should be {int}`, (arg0) => {

 cy.log(' Check the response .')
    expect(response.status).to.eq(statusCode);

    

     cy.log(`ID: ${response.body.id}`);
    cy.log(`Name: ${response.body.name}`);
    cy.log(`Price: ${response.body.data.price}`);

})
});