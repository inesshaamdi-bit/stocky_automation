const {
    Given,
    When,
    Then
} = require("cypress-cucumber-preprocessor/steps");

let dogsEndpoint;
let dogsResponse;
let dogsTable;

Given("the dogs endpoint is {string}", (endpoint) => {

    dogsEndpoint = endpoint;

    cy.log(`Dogs endpoint: ${dogsEndpoint}`);

});

When("I send a GET request to the dogs endpoint", () => {

    cy.request({

        method: "GET",

        url: dogsEndpoint

    }).then((response) => {

        dogsResponse = response;

        cy.log(`Dogs API status: ${response.status}`);

    });

});

Then("the response status code should be {int}", (statusCode) => {

    expect(dogsResponse).to.exist;

    expect(dogsResponse.status).to.eq(statusCode);

    expect(dogsResponse.body).to.have.property("data");

    expect(dogsResponse.body.data).to.be.an("array");

    expect(dogsResponse.body.data).to.not.be.empty;

});

Then(
    "I extract the dog breed name maximum weight and average lifespan",
    () => {

        dogsTable = dogsResponse.body.data.map((dog) => {

            const attributes = dog.attributes;

            const maleMaxWeight = Number(attributes.male_weight?.max ?? 0);

            const femaleMaxWeight = Number(attributes.female_weight?.max ?? 0);

            const maximumWeight = Math.max(
                maleMaxWeight,
                femaleMaxWeight
            );

            const minimumLife = Number(attributes.life?.min ?? 0);

            const maximumLife = Number(attributes.life?.max ?? 0);

            const averageLife =
                (minimumLife + maximumLife) / 2;

            return {

                "Breed Name": attributes.name,

                "Max Weight (kg)": maximumWeight,

                "Avg Lifespan (Years)": averageLife

            };

        });

        expect(dogsTable).to.be.an("array");

        expect(dogsTable).to.not.be.empty;

        cy.log(`${dogsTable.length} dog breeds extracted`);

    }
);

Then(
    "I sort the dogs by maximum weight from highest to lowest",
    () => {

        dogsTable.sort((firstDog, secondDog) => {

            return secondDog["Max Weight (kg)"] - firstDog["Max Weight (kg)"];

        });

        expect(dogsTable).to.not.be.empty;

        cy.log("Dogs sorted from highest weight to lowest weight");

    }
);

Then("I display the dogs table", () => {

    expect(dogsTable).to.be.an("array");

    expect(dogsTable).to.not.be.empty;

    console.table(dogsTable);

});