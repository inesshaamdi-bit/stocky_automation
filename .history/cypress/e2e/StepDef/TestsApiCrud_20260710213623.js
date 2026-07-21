const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let endpoint;
let response;
let requestBody;


Given(`the object endpoint is {string}`, (url) => {
     endpoint = url


    
});

When(`I send a post request it should return status code {int}`, (arg0) => {
   
});

When(`I send a get request it should return status code {int}`, (arg0) => {
    
});

When(`I send a put request it should return status code {int}`, (arg0) => {
   
});

When(`I send a patch request it should return status code {int}`, (arg0) => {
    
});

When(`I send a delete request it should return status code {int}`, (arg0) => {
   
});