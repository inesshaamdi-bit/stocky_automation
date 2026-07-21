const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");
let endpoint
let response
let createdPutName
let createdPutPrice
Given(`i have the Api endpoint {string}`, (url) => {
endpoint = `${url}/${createdPostId}`;
    
});

When(`i send a put request`, () => {
  const randomString = Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7);
 randomName = `PutTest_${randomString}`
   randomPrice = Math.floor(Math.random() * 6000);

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
        method: 'PUT',
        url: endpoint,
        body: body,
        headers: {
            'Content-Type': 'application/json',
            
        }
    }).then((res) => {

        response = res;

    });


});

Then(`the response status should be {int}`, (arg0) => {
 cy.log(' Checking the response .')
     expect(response.status).to.eq(statusCode);

    expect(response.body.name).to.eq(createdPutName);

    expect(response.body.data.price).to.eq(createdPutPrice);
    cy.log(`Updated object with Name: ${createdPutName}`);
cy.log(`Updated object with Price: ${createdPutPrice}`);
    
});