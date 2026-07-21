const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");


let endpoint;
let response;
let requestBody;

Given(`the object endpoint is {string}`, (url) => {

     endpoint=url
});

When(`I send a POST request`, () => {

    

  
});

Then(`the POST response status should be {int}`, (arg0) => {

    
});