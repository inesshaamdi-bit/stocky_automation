const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

Given(`i have the Api endpoint {string}`, (url) => {
endpoint = url;
   
});

When(`i send a GET request`, () => {
cy.request({
    method: 'GET',
url:endpoint,
headers:{
   'x-api-key': '<your_api_key>' 
},
parametres:{
    'collectionName':'',
     'id':'' ,

}


})

   
});

Then(`the reponse status should be {int}`, (arg0) => {

    
});