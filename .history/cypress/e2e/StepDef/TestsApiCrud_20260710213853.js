const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");

let endpoint;
let requestBody;


Given(`the object endpoint is {string}`, (url) => {
     endpoint = url

    
});

When(`I send a post request it should return status code {int}`, (arg0) => {
     const randomString = Math.random().toString(36).substring(2, 8);

    const randomName = `autoTest_${randomString}`;

    const randomPrice = Math.floor(Math.random() * 5000);

    requestBody = {
        name: randomName,

        data: {
            year: 2026,
            price: randomPrice,
            "CPU model": randomString,
            "Hard disk size": "1 TB"
        }
    };

    cy.request({

        method: "POST",

        url: endpoint,

        body: requestBody,

        headers: {
            "Content-Type": "application/json"
        }

    }).then((res) => {

        response = res;
        });
        
   
});

When(`I send a get request it should return status code {int}`, (arg0) => {
    
});

When(`I send a put request it should return status code {int}`, (arg0) => {
   
});

When(`I send a patch request it should return status code {int}`, (arg0) => {
    
});

When(`I send a delete request it should return status code {int}`, (arg0) => {
   
});