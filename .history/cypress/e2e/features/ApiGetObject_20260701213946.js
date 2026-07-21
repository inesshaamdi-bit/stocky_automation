const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

Given(`i have the Api endpoint {string}`, (url) => {
endpoint = url;
   
});

When(`i send a GET request`, () => {
cy.request({
    methode: 'GET',
url:endpoint,
header:{
   'x-api-key': '<your_api_key>' 
},
parametres:{
    'collectionName':'',
     'id':'' ,

}
method: 'POST',
        url: endpoint,
        body: body,
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': '<your_api_key>'

})

   
});

Then(`the reponse status should be {int}`, (arg0) => {

    
});