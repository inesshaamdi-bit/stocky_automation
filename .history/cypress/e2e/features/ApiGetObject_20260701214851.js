const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

Given(`i have the Api endpoint {string}`, (url) => {
endpoint = url;
   
});

When(`i send a GET request`, () => {
cy.request({
    method: 'GET',
 url: `${endpoint}/collections/products/objects/7`,
headers:{
   'x-api-key': '<your_api_key>' 
}



})

   
});

Then(`the reponse status should be {int}`, (arg0) => {

    
});