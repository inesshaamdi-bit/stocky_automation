const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let endpoint

Given(`i have the Api endpoint "{string}`, (url) => {

   endpoint = url; 
    
});

When(`i send a post request`, () => {
    
   
    
});

Then(`the response status should be {int}`, (arg0) => {
    
    
});