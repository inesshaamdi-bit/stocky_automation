const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");
let endpoint
let response
let createdPutName
let createdPuttPrice
Given(`i have the Api endpoint "{string}`, (url) => {
endpoint = url$createdPostId;
    
});

When(`i send a put request`, () => {
  const randomString = Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7);
    const randomName = `PutTest_${randomString}`
    const randomPrice = Math.floor(Math.random() * 6000);

const body = {
        name: randomName,
        data: {
            year: 2026,
            price: randomPrice,
            "CPU model": 'Intel Core i9',
            "Hard disk size": "1 TB"
        }
    };

     cy.request({
        method: 'POST',
        url: endpoint,
        body: body,
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': '<your_api_key>'
        }
    }).then((res) => {

        response = res;

    });


});

Then(`the response status should be {int}`, (arg0) => {
    
});